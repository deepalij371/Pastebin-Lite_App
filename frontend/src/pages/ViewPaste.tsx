import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pasteApi } from '../api/client';
import type { PasteResponse } from '../api/client';
import { useToast } from '../hooks/useToast';
import Toast from '../components/Toast';
import ShareModal from '../components/ShareModal';
import Prism from 'prismjs';
import { QRCodeSVG } from 'qrcode.react';

// Import Prism themes and languages
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-markdown';

export default function ViewPaste() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const codeRef = useRef<HTMLElement>(null);

    const [paste, setPaste] = useState<PasteResponse | null>(null);
    const [displayContent, setDisplayContent] = useState('');
    const [title, setTitle] = useState('');
    const [language, setLanguage] = useState('javascript');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string>('');
    const [lineNumbers, setLineNumbers] = useState<number[]>([]);
    const [showQR, setShowQR] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [rawView, setRawView] = useState(false);

    useEffect(() => {
        const fetchPaste = async () => {
            if (!id) {
                console.log('🔍 DEBUG: No paste ID provided');
                return;
            }

            console.log('🔍 DEBUG: Fetching paste with ID:', id);
            try {
                const data = await pasteApi.getPaste(id);
                console.log('🔍 DEBUG: Paste fetched successfully:', data);
                setPaste(data);

                // Parse metadata from content
                const lines = data.content.split('\n');
                let foundLanguage = 'javascript';
                let foundTitle = '';
                let contentStartIndex = 0;

                // Simple check for metadata comments
                if (lines[0]?.startsWith('// language:')) {
                    foundLanguage = lines[0].replace('// language:', '').trim();
                    contentStartIndex = 1;
                }
                if (lines[1]?.startsWith('// title:') && contentStartIndex === 1) {
                    foundTitle = lines[1].replace('// title:', '').trim();
                    contentStartIndex = 2;
                } else if (lines[0]?.startsWith('// title:')) {
                    foundTitle = lines[0].replace('// title:', '').trim();
                    contentStartIndex = 1;
                    if (lines[1]?.startsWith('// language:')) {
                        foundLanguage = lines[1].replace('// language:', '').trim();
                        contentStartIndex = 2;
                    }
                }

                const actualContent = lines.slice(contentStartIndex).join('\n');
                setDisplayContent(actualContent);
                setLanguage(foundLanguage);
                setTitle(foundTitle || `Paste ${id}`);

                // Generate line numbers
                const finalLinesCount = actualContent.split('\n').length;
                setLineNumbers(Array.from({ length: finalLinesCount }, (_, i) => i + 1));
            } catch (err: any) {
                console.error('🔍 DEBUG: Error fetching paste:', err);
                console.error('🔍 DEBUG: Error response:', err.response);
                console.error('🔍 DEBUG: Error status:', err.response?.status);
                console.error('🔍 DEBUG: Error data:', err.response?.data);

                if (err.response?.status === 404) {
                    setError('This paste is unavailable. It may have expired or reached its view limit.');
                } else if (err.request && !err.response) {
                    setError('Cannot connect to server. Please ensure the backend is running at http://localhost:8080');
                } else if (err.response?.status === 500) {
                    setError('Server error occurred. Please try again later.');
                } else {
                    setError(err.message || 'Failed to load paste. Please try again.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchPaste();
    }, [id]);

    useEffect(() => {
        if (!loading && displayContent && codeRef.current) {
            Prism.highlightElement(codeRef.current);
        }
    }, [loading, displayContent, language]);

    const handleCopyContent = async () => {
        if (displayContent) {
            await navigator.clipboard.writeText(displayContent);
            showToast('Copied to clipboard!', 'success');
        }
    };

    const handleDownload = () => {
        if (!displayContent) return;
        const blob = new Blob([displayContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `paste-${id}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Download started', 'info');
    };

    const formatExpiryDate = (dateString: string | null) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getTimeRemaining = (expiresAt: string | null) => {
        if (!expiresAt) return null;
        const now = new Date();
        const expiry = new Date(expiresAt);
        const diff = expiry.getTime() - now.getTime();

        if (diff <= 0) return 'Expired';

        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days}d ${hours % 24}h`;
        if (hours > 0) return `${hours}h ${minutes % 60}m`;
        return `${minutes}m`;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="glass-card p-16 text-center">
                    <div className="spinner mx-auto mb-6 w-16 h-16 border-8"></div>
                    <p className="text-gray-300 font-semibold text-xl">Loading your paste...</p>
                    <p className="text-gray-500 text-sm mt-2">Decrypting content</p>
                </div>
            </div>
        );
    }

    if (error || !paste) {
        return (
            <div className="min-h-screen pt-28 flex items-center justify-center p-4 relative z-10">
                <div className="glass-card max-w-2xl w-full p-12 text-center fade-in relative z-10">
                    <div className="text-8xl mb-6 animate-bounce">🔍</div>
                    <h1 className="text-4xl font-black text-white mb-4">404 - Not Found</h1>
                    <p className="text-xl text-gray-300 mb-8">
                        {error || 'This paste is unavailable.'}
                    </p>
                    <button onClick={() => navigate('/create')} className="btn-primary text-lg">
                        <span className="flex items-center justify-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Create a New Paste
                        </span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-20 min-h-screen flex items-center justify-center p-4 relative z-10">
            {toast && <Toast {...toast} onClose={hideToast} />}

            <div className="glass-card w-full max-w-6xl p-8 md:p-12 fade-in relative z-10">
                <ShareModal
                    isOpen={showShareModal}
                    onClose={() => setShowShareModal(false)}
                    url={window.location.href}
                    title={title}
                    onCopy={() => showToast('Link copied to clipboard!', 'success')}
                />

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-3 text-sm font-bold text-purple-400 uppercase tracking-widest">
                            <span className="px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
                                {language}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black gradient-text mb-2 break-all">
                            {title}
                        </h1>
                        <p className="text-gray-500 text-sm font-mono">ID: {id}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button onClick={() => setShowShareModal(true)} className="btn-primary group !px-6">
                            <span className="flex items-center gap-2">
                                <span className="group-hover:scale-110 transition-transform">🔗</span>
                                Share Link
                            </span>
                        </button>
                        <button onClick={handleDownload} className="btn-secondary group">
                            <span className="flex items-center gap-2">
                                <span className="group-hover:translate-y-0.5 transition-transform">📥</span>
                                Download
                            </span>
                        </button>
                        <button onClick={() => setShowQR(!showQR)} className={`btn-secondary transition-all ${showQR ? 'bg-purple-500/20 border-purple-500/50' : ''}`}>
                            <span className="flex items-center gap-2">
                                <span>📱</span>
                                QR Code
                            </span>
                        </button>
                        <button onClick={() => setRawView(!rawView)} className={`btn-secondary transition-all ${rawView ? 'bg-amber-500/20 border-amber-500/50' : ''}`}>
                            <span className="flex items-center gap-2">
                                <span>📄</span>
                                {rawView ? 'Design View' : 'Raw View'}
                            </span>
                        </button>
                    </div>
                </div>

                {/* QR Code Global Overlay (if open) */}
                {showQR && (
                    <div className="mb-8 p-8 bg-white rounded-3xl flex flex-col items-center justify-center animate-fadeIn relative overflow-hidden">
                        <div className="absolute top-2 right-2">
                            <button onClick={() => setShowQR(false)} className="p-2 text-gray-400 hover:text-black transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <h3 className="text-slate-900 font-bold mb-4">Scan to view on mobile</h3>
                        <div className="p-4 bg-white shadow-xl rounded-2xl border border-gray-100">
                            <QRCodeSVG value={window.location.href} size={200} />
                        </div>
                        <p className="text-gray-500 text-xs mt-4 font-mono break-all max-w-xs text-center">{window.location.href}</p>
                    </div>
                )}

                {/* Metadata Bar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {paste.remaining_views !== null && (
                        <div className="metadata-badge">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl">
                                👁️
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Remaining Views</p>
                                <p className="text-2xl font-black text-white">{paste.remaining_views}</p>
                            </div>
                        </div>
                    )}

                    {paste.expires_at && (
                        <div className="metadata-badge">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                                ⏰
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Expires In</p>
                                <p className="text-2xl font-black text-white">{getTimeRemaining(paste.expires_at)}</p>
                                <p className="text-xs text-gray-500 font-mono">{formatExpiryDate(paste.expires_at)}</p>
                            </div>
                        </div>
                    )}

                    {!paste.remaining_views && !paste.expires_at && (
                        <div className="metadata-badge col-span-full">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-2xl">
                                ♾️
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Status</p>
                                <p className="text-xl font-black text-white">No Expiration</p>
                                <p className="text-xs text-gray-500">This paste has no constraints</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Content Box with Line Numbers */}
                <div className="relative group rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                    <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-b border-white/10">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
                            <div className="w-3 h-3 rounded-full bg-amber-500/30"></div>
                            <div className="w-3 h-3 rounded-full bg-emerald-500/30"></div>
                        </div>
                        <button
                            onClick={handleCopyContent}
                            className="text-xs font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                        >
                            <span>📋</span>
                            COPY CONTENT
                        </button>
                    </div>

                    <div className="content-box max-h-[700px] overflow-y-auto p-0 rounded-none border-0">
                        <div className="flex">
                            {/* Line Numbers */}
                            {!rawView && (
                                <div className="select-none py-6 px-4 border-r border-white/5 text-gray-700 text-right min-w-[3.5rem] bg-black/20 font-mono text-sm leading-relaxed">
                                    {lineNumbers.map((num) => (
                                        <div key={num}>{num}</div>
                                    ))}
                                </div>
                            )}
                            {/* Content */}
                            <div className="flex-1 relative">
                                <pre className={`margin-0 p-6 overflow-visible font-mono text-sm leading-relaxed !bg-transparent ${rawView ? 'whitespace-pre' : ''}`}>
                                    {rawView ? (
                                        <code className="text-gray-300">{displayContent}</code>
                                    ) : (
                                        <code ref={codeRef} className={`language-${language}`}>
                                            {displayContent}
                                        </code>
                                    )}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Warning Info */}
                {(paste.remaining_views !== null || paste.expires_at) && (
                    <div className="alert-warning mt-8">
                        <div className="flex items-start gap-4">
                            <span className="text-3xl">⚠️</span>
                            <div>
                                <p className="text-amber-300 font-bold text-lg mb-2">Expiration Notice</p>
                                <p className="text-amber-200 text-sm">
                                    {paste.remaining_views !== null && `This paste has ${paste.remaining_views} view(s) remaining. `}
                                    {paste.expires_at && `It will expire at ${formatExpiryDate(paste.expires_at)}. `}
                                    Make sure to save any important content before it becomes unavailable.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Stats Footer */}
                <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></span>
                            Encrypted Storage
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <span>{displayContent.length.toLocaleString()} characters</span>
                        <span className="hidden sm:inline">•</span>
                        <span>{displayContent.split('\n').length} lines</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
