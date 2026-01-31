import { Play, Calendar, Zap } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium text-purple-300 border-purple-500/30">
                        <Zap className="w-3 h-3" />
                        <span>AI-Powered Virality</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                        Automate Your <br />
                        <span className="text-gradient-primary">Short Video</span> Empire
                    </h1>

                    <p className="text-lg text-gray-400 max-w-xl">
                        ShedVid generates viral-ready shorts from simple prompts and auto-schedules them to YouTube, TikTok, and Instagram. Sleep while you grow.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                            Start Creating <Zap className="w-4 h-4 fill-black" />
                        </button>
                        <button className="px-8 py-3 rounded-full glass hover:bg-white/10 transition-colors font-semibold flex items-center justify-center gap-2">
                            View Demo <Play className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="pt-8 flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className={`w-8 h-8 rounded-full border-2 border-black bg-gray-800`} />
                            ))}
                        </div>
                        <p>Trusted by 10,000+ creators</p>
                    </div>
                </div>

                {/* Visual / Mockup */}
                <div className="relative animate-float">
                    <div className="relative z-10 p-4 glass rounded-2xl border-white/10 shadow-2xl bg-black/40">
                        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/10">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <div className="ml-auto text-xs text-gray-500">ShedVid Dashboard</div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <div className="w-1/3 aspect-[9/16] bg-gradient-to-br from-purple-900/50 to-slate-900 rounded-lg flex items-center justify-center border border-white/5">
                                    <Play className="w-8 h-8 text-white/50" />
                                </div>
                                <div className="flex-1 space-y-3">
                                    <div className="h-4 w-3/4 bg-white/10 rounded animate-pulse" />
                                    <div className="h-3 w-1/2 bg-white/5 rounded" />
                                    <div className="flex gap-2 mt-4">
                                        <span className="px-2 py-1 rounded bg-red-500/20 text-red-400 text-xs">YouTube</span>
                                        <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-400 text-xs">TikTok</span>
                                    </div>
                                    <div className="mt-4 p-3 bg-purple-500/10 rounded border border-purple-500/20 flex items-center gap-2 text-xs text-purple-300">
                                        <Calendar className="w-3 h-3" /> Scheduled: Tomorrow, 10 AM
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Elements around floating card */}
                    <div className="absolute -top-10 -right-10 w-20 h-20 bg-cyan-500/30 rounded-full blur-xl" />
                    <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-purple-500/30 rounded-full blur-xl" />
                </div>
            </div>
        </section>
    );
}
