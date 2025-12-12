import { Header } from "@/components/Header";
import { MarketSummary } from "@/components/MarketSummary";
import { TopStocks } from "@/components/TopStocks";
import { Watchlist } from "@/components/Watchlist";
import { FinancialNews } from "@/components/FinancialNews";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Header />
      <main className="flex-1 container py-6 grid gap-6 pb-12">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold tracking-tight text-white drop-shadow-md">Market Summary</h2>
            <div className="text-sm text-gray-300">Live updates</div>
          </div>
          <MarketSummary />
        </section>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <TopStocks />
          <Watchlist />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 min-h-[300px]">
          <FinancialNews />
          <div className="hidden lg:block lg:col-span-4" />
        </div>
      </main>
    </div>
  );
}
