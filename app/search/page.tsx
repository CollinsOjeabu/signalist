import { Header } from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SearchPage() {
    return (
        <div className="min-h-screen bg-transparent flex flex-col">
            <Header />
            <main className="flex-1 container max-w-2xl py-12 flex flex-col gap-8">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Search Symbols</h1>
                    <p className="text-gray-300">Find stocks, ETFs, and crypto to add to your watchlist.</p>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                        className="pl-10 h-12 text-lg bg-white/10 border-white/10 text-white placeholder:text-gray-400 focus:bg-white/20 transition-colors backdrop-blur-md rounded-xl"
                        placeholder="Search..."
                        autoFocus
                    />
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-medium text-gray-300">Trending</h3>
                    <div className="grid gap-2">
                        {/* Mock Trending Results */}
                        {['NVDA', 'TSLA', 'AAPL', 'MSFT', 'AMD'].map(symbol => (
                            <div key={symbol} className="p-4 rounded-lg glass-card hover:bg-white/10 cursor-pointer transition-colors flex justify-between items-center group">
                                <span className="font-bold text-white group-hover:text-primary transition-colors">{symbol}</span>
                                <span className="text-sm text-chart-1">+1.2%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
