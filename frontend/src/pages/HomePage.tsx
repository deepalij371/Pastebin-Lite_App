import { useNavigate } from 'react-router-dom';

export default function HomePage() {
    const navigate = useNavigate();

    const features = [
        {
            title: 'Ephemeral Sharing',
            description: 'Set custom expiration times for your snippets. They vanish when you say so.',
            icon: '⏱️',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            title: 'View Limits',
            description: 'Restrict access by setting a maximum view count. Perfect for single-use secrets.',
            icon: '👁️',
            color: 'from-purple-500 to-pink-500'
        },
        {
            title: 'Syntax Highlighting',
            description: 'Beautifully formatted code snippets for dozens of popular programming languages.',
            icon: '✨',
            color: 'from-amber-500 to-orange-500'
        },
        {
            title: 'Secure & Fast',
            description: 'Lightweight architecture ensuring your data is handled with speed and privacy.',
            icon: '🛡️',
            color: 'from-emerald-500 to-teal-500'
        }
    ];

    return (
        <div className="pt-24 min-h-screen">
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-600/10 blur-[120px] rounded-full z-0"></div>

                <div className="relative z-10">
                    <h1 className="text-7xl md:text-8xl font-black mb-8 leading-tight">
                        The Most <br />
                        <span className="gradient-text">Elegant Way</span> <br />
                        to Share Snippets
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                        Experience a premium pastebin designed for the modern web. Fast, secure, and visually stunning.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button
                            onClick={() => navigate('/create')}
                            className="btn-primary flex items-center gap-3 text-xl px-12 py-5"
                        >
                            <span>✨</span>
                            Create New Paste
                        </button>
                    </div>
                </div>

                {/* Animated Preview Elements */}
                <div className="mt-24 relative max-w-5xl mx-auto">
                    <div className="glass-card aspect-video p-1 flex items-center justify-center">
                        <div className="w-full h-full bg-slate-900/50 rounded-2xl overflow-hidden flex flex-col">
                            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                                </div>
                                <div className="ml-4 text-xs text-gray-500 font-mono">paste_snippet.js</div>
                            </div>
                            <div className="p-6 text-left font-mono text-sm space-y-2 opacity-50">
                                <div className="text-purple-400 italic">// This is how your snippets look</div>
                                <div><span className="text-pink-500">const</span> <span className="text-blue-400">pastebin</span> = {`{`}</div>
                                <div className="pl-6">aesthetic: <span className="text-amber-300">'Professional'</span>,</div>
                                <div className="pl-6">speed: <span className="text-emerald-300">'Ultra-Fast'</span>,</div>
                                <div className="pl-6">security: <span className="text-blue-300">'Encrypted'</span></div>
                                <div>{`}`};</div>
                            </div>
                        </div>
                    </div>

                    {/* Floating accents */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-500/20 blur-3xl animate-pulse"></div>
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 blur-3xl animate-pulse"></div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-4 py-32 border-t border-white/5">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black mb-6">Powerful Features</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to share text and code securely across the web.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="glass-card p-8 group hover:scale-[1.02] transition-all duration-300">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-6 shadow-lg transform group-hover:rotate-12 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 py-32">
                <div className="glass-card p-12 md:p-20 text-center relative overflow-hidden bg-gradient-to-br from-purple-900/20 to-slate-900/20 backdrop-blur-3xl">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pink-500/10 blur-[100px] -mr-40 -mt-40"></div>

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to Share?</h2>
                        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
                            Join thousands of developers sharing snippets with the most beautiful interface on the web.
                        </p>
                        <button
                            onClick={() => navigate('/create')}
                            className="btn-primary px-16 py-6 text-2xl font-black"
                        >
                            Get Started Now
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
