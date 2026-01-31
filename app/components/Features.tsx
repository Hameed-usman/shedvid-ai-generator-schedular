import { Wand2, Clock, Share2, BarChart3, Layers, Globe } from 'lucide-react';

const features = [
    {
        icon: Wand2,
        title: "AI Video Generation",
        description: "Turn text prompts into engaging short-form videos with AI-generated visuals, voiceovers, and captions."
    },
    {
        icon: Clock,
        title: "Smart Scheduling",
        description: "Auto-post your content at peak times. Set up a week's worth of content in minutes."
    },
    {
        icon: Share2,
        title: "Multi-Platform",
        description: "One click to publish on YouTube Shorts, TikTok, and Instagram Reels simultaneously."
    },
    {
        icon: Globe,
        title: "Trend Analysis",
        description: "AI scans social media for trending topics to suggest high-viral potential video ideas."
    },
    {
        icon: Layers,
        title: "Brand Templates",
        description: "Maintain consistency with custom overlays, logos, and fonts for your brand identity."
    },
    {
        icon: BarChart3,
        title: "Analytics Hub",
        description: "Track performance across all platforms in one unified dashboard."
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Everything You Need to <br />
                        <span className="text-gradient-primary">Go Viral</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Stop spending hours editing and posting. Let ShedVid handle the heavy lifting while you focus on creativity.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="p-8 rounded-2xl glass hover:bg-white/5 transition-colors group">
                            <div className="w-12 h-12 rounded-lg bg-purple-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
