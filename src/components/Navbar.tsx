import Link from 'next/link';
import Image from 'next/image';
import { List } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 p-4">
            <div className="max-w-md mx-auto flex justify-between items-center">
                <Link href="/" className="hover:opacity-80 transition-opacity">
                    <Image src="/logo.png" alt="Movie Matchmaker Logo" width={32} height={32} className="w-8 h-8 rounded-lg" />
                </Link>

                <h1 className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Movie Matchmaker
                </h1>

                <Link href="/watchlist" className="text-white hover:text-indigo-400 transition-colors">
                    <List className="w-8 h-8" />
                </Link>
            </div>
        </nav>
    );
}
