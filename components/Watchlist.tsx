"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Stock {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
}

const watchlistData: Stock[] = [
    { symbol: "AMZN", name: "Amazon.com", price: 224.42, change: 3.12, changePercent: 1.4 },
    { symbol: "NFLX", name: "Netflix, Inc", price: 1220.48, change: 17.08, changePercent: 1.4 },
    { symbol: "TSLA", name: "Tesla Inc", price: 339.62, change: 5.76, changePercent: 1.72 },
    { symbol: "NVDA", name: "NVIDIA Corp", price: 181.46, change: 4.01, changePercent: 2.21 },
];

export function Watchlist() {
    return (
        <Card className="col-span-3 h-full glass-card border-none text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-bold">Your Watchlist</CardTitle>
                <button className="text-sm text-primary hover:underline">View all</button>
            </CardHeader>
            <CardContent className="grid gap-4 pt-4">
                {watchlistData.map((stock) => (
                    <div
                        key={stock.symbol}
                        className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 p-4 hover:bg-white/10 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-md bg-orange-500/10 flex items-center justify-center">
                                {/* Placeholder Logo */}
                                <span className="font-bold text-orange-500">{stock.symbol[0]}</span>
                            </div>
                            <div>
                                <p className="font-bold text-white">{stock.symbol}</p>
                                <p className="text-xs text-gray-400">{stock.name}</p>
                            </div>
                        </div>

                        <div className="text-right">
                            <p className="font-bold text-white">${stock.price.toFixed(2)}</p>
                            <p className={`text-xs font-medium ${stock.change >= 0 ? "text-chart-1" : "text-chart-3"}`}>
                                {stock.change >= 0 ? "+" : ""}{stock.change.toFixed(2)} ({stock.changePercent}%)
                            </p>
                        </div>
                        {/* <Star className="h-4 w-4 text-primary fill-primary" /> */}
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
