"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TopStocks() {
    const stocks = [
        { name: "Apple Inc", symbol: "AAPL", price: 233.16, change: 1.54, mktCap: "3.56T", pe: 35.5 },
        { name: "Microsoft Corp", symbol: "MSFT", price: 520.42, change: -0.24, mktCap: "3.75T", pe: 32.6 },
        { name: "Alphabet Inc", symbol: "GOOGL", price: 201.56, change: 2.65, mktCap: "2.52T", pe: 21.5 },
        { name: "Amazon.com Inc", symbol: "AMZN", price: 244.16, change: -1.53, mktCap: "1.45T", pe: 33.5 },
        { name: "Tesla Inc", symbol: "TSLA", price: 339.62, change: 1.72, mktCap: "1.56T", pe: 161.2 },
    ];

    return (
        <Card className="col-span-4 h-full glass-card border-none text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-bold">Today&apos;s Top Stocks</CardTitle>
                <button className="text-sm text-primary hover:underline">View all</button>
            </CardHeader>
            <CardContent className="pt-4">
                <div className="space-y-4">
                    <div className="grid grid-cols-5 text-xs font-medium text-gray-400 px-2">
                        <div className="col-span-2">Company</div>
                        <div className="text-right">Price</div>
                        <div className="text-right">Change</div>
                        <div className="text-right hidden sm:block">Mkt Cap</div>
                    </div>
                    {stocks.map((stock) => (
                        <div key={stock.symbol} className="grid grid-cols-5 items-center text-sm px-2 py-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                            <div className="col-span-2 flex flex-col">
                                <span className="font-bold text-white">{stock.name}</span>
                                <span className="text-xs text-gray-400">{stock.symbol}</span>
                            </div>
                            <div className="text-right font-medium text-gray-200">${stock.price.toFixed(2)}</div>
                            <div className={`text-right font-medium ${stock.change >= 0 ? "text-chart-1" : "text-chart-3"}`}>
                                {stock.change >= 0 ? "+" : ""}{stock.change}%
                            </div>
                            <div className="text-right text-gray-400 hidden sm:block">{stock.mktCap}</div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
