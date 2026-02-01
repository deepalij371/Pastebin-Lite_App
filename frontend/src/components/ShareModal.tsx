import { useState } from 'react';

interface ShareModalProps {
    url: string;
    title: string;
    isOpen: boolean;
    onClose: () => void;
    onCopy: () => void;
}

export default function ShareModal({ url, title, isOpen, onClose, onCopy }: ShareModalProps) {
    const [copied, setCopied] = useState(false);

    if (!isOpen) return null;

    const handleCopy = () => {
        navigator.clipboard.writeText(url);
        setCopied(true);
        onCopy();
        setTimeout(() => setCopied(false), 2000);
    };

    const shareOptions = [
        {
            name: 'Twitter',
            icon: '🐦',
            color: 'bg-[#1DA1F2]',
            link: `https://twitter.com/intent/tweet?text=Check out this paste: ${title}&url=${encodeURIComponent(url)}`
        },
        {
            name: 'WhatsApp',
            icon: '💬',
            color: 'bg-[#25D366]',
            link: `https://wa.me/?text=Check out this paste: ${title} ${encodeURIComponent(url)}`
        },
        {
            name: 'LinkedIn',
            icon: '🔗',
            color: 'bg-[#0077b5]',
            link: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        }
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="glass-card w-full max-w-md p-8 animate-fadeIn relative z-10 overflow-visible">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black gradient-text">Share Paste</h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="space-y-8">
                    {/* Link Section */}
                    <div>
                        <label className="label-text mb-2">Direct Link</label>
                        <div className="relative group">
                            <input
                                type="text"
                                readOnly
                                value={url}
                                className="input-field pr-24 font-mono text-sm"
                            />
                            <button
                                onClick={handleCopy}
                                className={`absolute right-2 top-2 bottom-2 px-4 rounded-lg font-bold text-xs transition-all ${copied
                                        ? 'bg-emerald-500 text-white'
                                        : 'bg-purple-500 text-white hover:bg-purple-600'
                                    }`}
                            >
                                {copied ? 'COPIED!' : 'COPY'}
                            </button>
                        </div>
                    </div>

                    {/* Social Section */}
                    <div>
                        <label className="label-text mb-4">Share via Social Media</label>
                        <div className="grid grid-cols-3 gap-4">
                            {shareOptions.map((option) => (
                                <a
                                    key={option.name}
                                    href={option.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col items-center gap-2 group"
                                >
                                    <div className={`${option.color} w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg transform group-hover:-translate-y-1 transition-all`}>
                                        {option.icon}
                                    </div>
                                    <span className="text-xs font-bold text-gray-400 group-hover:text-white transition-colors">
                                        {option.name}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Tip */}
                <div className="mt-8 pt-6 border-t border-white/10 text-center">
                    <p className="text-gray-500 text-xs italic">
                        Tip: You can also use the QR code button on the main page for mobile sharing.
                    </p>
                </div>
            </div>
        </div>
    );
}
