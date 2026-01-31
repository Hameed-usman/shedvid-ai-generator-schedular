import Link from 'next/link';
import { Sparkles, Menu } from 'lucide-react';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 glass-nav">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <Sparkles className="w-6 h-6 text-purple-500 group-hover:animate-spin" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-cyan-500">
                        ShedVid
                    </span>
                </Link>

                <nav className="hidden md:flex gap-8">
                    <Link href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</Link>
                    <Link href="#platforms" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Platforms</Link>
                    <Link href="#pricing" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Pricing</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <SignedIn>
                        <UserButton
                            appearance={{
                                elements: {
                                    avatarBox: "w-10 h-10"
                                }
                            }}
                        />
                    </SignedIn>
                    <SignedOut>
                        <Link href="/sign-in" className="hidden md:block text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            Login
                        </Link>
                        <Link href="/sign-up" className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition-all shadow-[0_0_20px_-5px_#7042f8] hover:shadow-[0_0_25px_-5px_#7042f8]">
                            Get Started
                        </Link>
                    </SignedOut>
                    <button className="md:hidden text-white">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </header>
    );
}
