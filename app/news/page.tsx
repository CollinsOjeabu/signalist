import { Header } from "@/components/Header";
import { FinancialNews } from "@/components/FinancialNews";

export default function NewsPage() {
    return (
        <div className="min-h-screen bg-transparent flex flex-col">
            <Header />
            <main className="flex-1 container py-8 grid gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Financial News</h1>
                    <p className="text-gray-300">Latest market insights and breaking news.</p>
                </div>
                <div className="max-w-4xl">
                    <FinancialNews />
                </div>
            </main>
        </div>
    );
}
