import { Header } from "@/components/Header";
import { Watchlist } from "@/components/Watchlist";

export default function WatchlistPage() {
    return (
        <div className="min-h-screen bg-transparent flex flex-col">
            <Header />
            <main className="flex-1 container py-8 grid gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Your Watchlist</h1>
                    <p className="text-gray-300">Track your favorite assets in real-time.</p>
                </div>
                <div className="grid lg:grid-cols-2 gap-6">
                    <Watchlist />
                    {/* Extended view or charts could go here */}
                </div>
            </main>
        </div>
    );
}
