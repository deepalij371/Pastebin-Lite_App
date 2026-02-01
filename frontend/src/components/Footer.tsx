import { Link } from 'react-router-dom';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 mt-20">
            <div className="glass-card mx-4 mb-4 p-8">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        {/* Brand Section */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/50">
                                    📋
                                </div>
                                <h3 className="text-xl font-black gradient-text">Pastebin Lite</h3>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Share text snippets with style and security. Fast, encrypted, and reliable paste sharing for developers and teams.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                <span className="text-purple-400">🔗</span>
                                Quick Links
                            </h4>
                            <ul className="space-y-2">
                                <li>
                                    <Link to="/" className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center gap-2">
                                        <span>→</span> Home
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/create" className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center gap-2">
                                        <span>→</span> Create Paste
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Features */}
                        <div>
                            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                <span className="text-purple-400">✨</span>
                                Features
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                    End-to-end encryption
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                                    Expiring pastes
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                                    View-limited sharing
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                                    Syntax highlighting
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="pt-6 border-t border-white/10">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                            <p className="text-gray-500 text-sm">
                                © {currentYear} Pastebin Lite. All rights reserved.
                            </p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                <span className="flex items-center gap-1">
                                    Made with <span className="text-red-500 animate-pulse">❤️</span> for developers
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
