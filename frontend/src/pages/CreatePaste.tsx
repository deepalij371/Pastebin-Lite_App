import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { pasteApi } from '../api/client';
import type { CreatePasteRequest } from '../api/client';
import { useToast } from '../hooks/useToast';
import Toast from '../components/Toast';

export default function CreatePaste() {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');
    const [language, setLanguage] = useState('javascript');
    const [ttlSeconds, setTtlSeconds] = useState<string>('');
    const [maxViews, setMaxViews] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [charCount, setCharCount] = useState(0);

    useEffect(() => {
        setCharCount(content.length);
    }, [content]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!content.trim()) {
            showToast('Please enter some content', 'error');
            return;
        }

        setLoading(true);

        try {
            const request: CreatePasteRequest = {
                content,
                // We'll prepend the language to the content for now since the backend might not support it yet
                // Or we can add it as a comment at the top
            };

            // Enhanced content with metadata if needed
            const finalContent = `// language: ${language}\n${title ? `// title: ${title}\n` : ''}${content}`;
            request.content = finalContent;

            if (ttlSeconds && parseInt(ttlSeconds) >= 1) {
                request.ttl_seconds = parseInt(ttlSeconds);
            }

            if (maxViews && parseInt(maxViews) >= 1) {
                request.max_views = parseInt(maxViews);
            }

            const response = await pasteApi.createPaste(request);
            console.log('🔍 DEBUG: Paste created successfully:', response);
            console.log('🔍 DEBUG: Paste ID:', response.id);
            console.log('🔍 DEBUG: Paste URL:', response.url);

            // Copy URL to clipboard
            try {
                await navigator.clipboard.writeText(response.url);
                showToast('Paste created! URL copied to clipboard.', 'success');
            } catch (clipboardErr) {
                console.warn('Failed to copy to clipboard:', clipboardErr);
                showToast('Paste created successfully!', 'success');
            }

            // Navigate immediately to paste view (no delay to avoid race conditions)
            navigate(`/p/${response.id}`);
        } catch (err: any) {
            const message = err.response?.data?.message || 'Failed to create paste. Please try again.';
            showToast(message, 'error');
        } finally {
            setLoading(false);
        }
    };

    const languages = [
        { label: 'JavaScript', value: 'javascript' },
        { label: 'TypeScript', value: 'typescript' },
        { label: 'Python', value: 'python' },
        { label: 'Java', value: 'java' },
        { label: 'HTML', value: 'html' },
        { label: 'CSS', value: 'css' },
        { label: 'JSON', value: 'json' },
        { label: 'SQL', value: 'sql' },
        { label: 'Bash', value: 'bash' },
        { label: 'Markdown', value: 'markdown' },
    ];

    const quickTimePresets = [
        { label: '1 min', value: 60 },
        { label: '5 min', value: 300 },
        { label: '1 hour', value: 3600 },
        { label: '1 day', value: 86400 },
    ];

    const quickViewPresets = [
        { label: '1 view', value: 1 },
        { label: '5 views', value: 5 },
        { label: '10 views', value: 10 },
        { label: '50 views', value: 50 },
    ];

    return (
        <div className="pt-28 pb-20 min-h-screen flex items-center justify-center p-4 relative z-10">
            {toast && <Toast {...toast} onClose={hideToast} />}

            <div className="glass-card w-full max-w-5xl p-8 md:p-12 fade-in relative z-10">
                {/* Header */}
                <div className="mb-10">
                    <h2 className="text-4xl font-black gradient-text mb-3">Create New Paste</h2>
                    <p className="text-gray-400">Fill in the details below to share your snippet securely.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Top Row: Title and Language */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="label-text">📌 Paste Title (Optional)</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="input-field"
                                placeholder="Enter a descriptive title..."
                            />
                        </div>
                        <div>
                            <label className="label-text">💻 Syntax Highlighting</label>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="input-field appearance-none"
                            >
                                {languages.map(lang => (
                                    <option key={lang.value} value={lang.value} className="bg-slate-900 text-white">
                                        {lang.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Content Textarea */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <label htmlFor="content" className="label-text">📝 Content</label>
                            <span className="text-xs text-gray-500 font-mono">
                                {charCount.toLocaleString()} chars
                            </span>
                        </div>
                        <textarea
                            id="content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="input-field resize-none font-mono text-sm leading-relaxed min-h-[400px]"
                            placeholder="Paste your code or text here..."
                            required
                        />
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 bg-white/5 rounded-3xl border border-white/10">
                        {/* TTL Section */}
                        <div className="space-y-4">
                            <label className="label-text">⏱️ Expiration Time (Optional)</label>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {quickTimePresets.map((preset) => (
                                    <button
                                        key={preset.value}
                                        type="button"
                                        onClick={() => setTtlSeconds(preset.value.toString())}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${ttlSeconds === preset.value.toString()
                                            ? 'bg-purple-500 border-purple-400 text-white shadow-lg shadow-purple-500/30'
                                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        {preset.label}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => setTtlSeconds('')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${ttlSeconds === ''
                                        ? 'bg-purple-500 border-purple-400 text-white shadow-lg shadow-purple-500/30'
                                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    Never
                                </button>
                            </div>
                            <input
                                type="number"
                                value={ttlSeconds}
                                onChange={(e) => setTtlSeconds(e.target.value)}
                                className="input-field h-12"
                                min="1"
                                placeholder="Custom seconds (Leave empty for Never)..."
                            />
                        </div>

                        {/* Max Views Section */}
                        <div className="space-y-4">
                            <label className="label-text">👁️ Max Views (Optional)</label>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {quickViewPresets.map((preset) => (
                                    <button
                                        key={preset.value}
                                        type="button"
                                        onClick={() => setMaxViews(preset.value.toString())}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${maxViews === preset.value.toString()
                                            ? 'bg-pink-500 border-pink-400 text-white shadow-lg shadow-pink-500/30'
                                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        {preset.label}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => setMaxViews('')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${maxViews === ''
                                        ? 'bg-pink-500 border-pink-400 text-white shadow-lg shadow-pink-500/30'
                                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    Unlimited
                                </button>
                            </div>
                            <input
                                type="number"
                                value={maxViews}
                                onChange={(e) => setMaxViews(e.target.value)}
                                className="input-field h-12"
                                min="1"
                                placeholder="Custom views (Leave empty for Unlimited)..."
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-5 text-xl font-black group"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-3">
                                <div className="spinner h-5 w-5"></div>
                                SECURING PASTE...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-3">
                                <span className="text-2xl group-hover:rotate-12 transition-transform">🚀</span>
                                CREATE PASTE
                            </span>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
