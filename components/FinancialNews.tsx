"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";

interface NewsItem {
    id: number;
    source: string;
    time: string;
    title: string;
    image: string; // URL placeholder
    sentiment: "Positive" | "Negative" | "Neutral";
    sentimentValue: number;
    relatedSymbol: string;
}

const newsData: NewsItem[] = [
    {
        id: 1,
        source: "The Wall Street Journal",
        time: "37 minutes ago",
        title: "Exclusive | Walmart's New Employee Perk Takes a Bite Out of Workers' Grocery Bills",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop",
        sentiment: "Negative",
        sentimentValue: -1.74,
        relatedSymbol: "WMT",
    },
    {
        id: 2,
        source: "Yahoo Finance",
        time: "34 minutes ago",
        title: "Stock market today: Dow pops, S&P 500 and Nasdaq waver as Fed rate cut bets surge",
        image: "https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=2664&auto=format&fit=crop",
        sentiment: "Negative",
        sentimentValue: 0.93,
        relatedSymbol: "NDAQ",
    },
    {
        id: 3,
        source: "New York Post",
        time: "2 hours ago",
        title: "Ex-Kroger CEO must reveal 'embarrassing' details about his abrupt exit thanks to lawsuit involving Jewel",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2670&auto=format&fit=crop",
        sentiment: "Negative",
        sentimentValue: -5.14,
        relatedSymbol: "GE",
    }
];

export function FinancialNews() {
    return (
        <Card className="col-span-1 lg:col-span-3 h-full glass-card border-none text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-bold">Today&apos;s Financial News</CardTitle>
                <button className="text-sm text-primary hover:underline">View all</button>
            </CardHeader>
            <CardContent className="pt-4 grid gap-6">
                <div className="flex gap-2">
                    <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-black transition-colors bg-white/10 text-white hover:text-black border-none">Top stories</Badge>
                    <Badge variant="outline" className="text-gray-400 cursor-pointer hover:bg-white/10 transition-colors border-white/10">Local market</Badge>
                    <Badge variant="outline" className="text-gray-400 cursor-pointer hover:bg-white/10 transition-colors border-white/10">World markets</Badge>
                </div>

                <div className="space-y-6">
                    {newsData.map((item) => (
                        <Link key={item.id} href="#" className="flex gap-4 group">
                            <div className="flex-1 space-y-2">
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                    <span>{item.source}</span>
                                    <span>•</span>
                                    <span>{item.time}</span>
                                </div>
                                <h4 className="font-semibold leading-tight group-hover:text-primary transition-colors line-clamp-2 text-gray-200">
                                    {item.title}
                                </h4>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-gray-300">
                                        {item.relatedSymbol}
                                    </span>
                                    <span className={`text-[10px] font-bold flex items-center ${item.sentimentValue >= 0 ? 'text-chart-1' : 'text-chart-3'}`}>
                                        {item.sentimentValue >= 0 ? '↑' : '↓'} {Math.abs(item.sentimentValue)}%
                                    </span>
                                </div>
                            </div>
                            <div className="relative h-20 w-32 rounded-lg overflow-hidden shrink-0 border border-white/10">
                                {/* Using unoptimized images for external sources or placeholder */}
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    unoptimized
                                />
                            </div>
                        </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
