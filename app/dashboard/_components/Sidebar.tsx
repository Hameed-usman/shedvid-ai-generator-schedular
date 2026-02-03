import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
    LayoutDashboard,
    Clapperboard,
    BookOpen,
    CreditCard,
    Settings,
    Plus,
    Zap,
} from 'lucide-react';

export default function Sidebar() {
    const menuItems = [
        { name: 'Series', icon: LayoutDashboard, href: '/dashboard/series' },
        { name: 'Videos', icon: Clapperboard, href: '/dashboard/videos' },
        { name: 'Guides', icon: BookOpen, href: '/dashboard/guides' },
        { name: 'Billing', icon: CreditCard, href: '/dashboard/billing' },
        { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
    ];

    return (
        <div className="h-screen w-64 bg-slate-950 border-r border-slate-800 flex flex-col fixed left-0 top-0 text-white shadow-2xl">
            {/* Sidebar Header */}
            <div className="p-6 flex flex-col items-center border-b border-slate-800/50 relative">
                <div className="size-16 rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(56,189,248,0.3)] border border-slate-700/50 mb-3 relative group">
                    <Image
                        src="/sidebar-hero.png"
                        alt="VidMaxx Logo"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent tracking-tight">
                    VidMaxx
                </h1>
            </div>

            {/* Create New Series Button */}
            <div className="px-4 py-6">
                <Link href="/dashboard/create">
                    <Button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-500/20 border-0 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                        <Plus className="mr-2 h-4 w-4" /> Create New Series
                    </Button>
                </Link>
            </div>

            {/* Sidebar Options */}
            <nav className="flex-1 overflow-y-auto px-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900/50 transition-all duration-200 group"
                    >
                        <item.icon className="h-5 w-5 mr-3 group-hover:text-indigo-400 transition-colors" />
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-slate-800/50 space-y-2 bg-slate-950/50">
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 mb-2">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-amber-500/10 rounded-lg">
                            <Zap className="h-4 w-4 text-amber-500" />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-white">Free Plan</p>
                            <p className="text-[10px] text-slate-400">Upgrade to unlock more</p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full text-xs h-7 border-slate-600 hover:bg-slate-700 hover:text-white bg-transparent text-slate-300">
                        Upgrade
                    </Button>
                </div>
            </div>
        </div>
    );
}
