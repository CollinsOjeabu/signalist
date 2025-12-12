"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from "recharts";

const dataSP500 = [
    { name: "9:30", value: 5580 },
    { name: "10:00", value: 5592 },
    { name: "10:30", value: 5585 },
    { name: "11:00", value: 5598 },
    { name: "11:30", value: 5603 },
    { name: "12:00", value: 5600 },
    { name: "12:30", value: 5603 },
];

const dataNasdaq = [
    { name: "9:30", value: 23400 },
    { name: "10:00", value: 23450 },
    { name: "10:30", value: 23420 },
    { name: "11:00", value: 23480 },
    { name: "11:30", value: 23500 },
    { name: "12:00", value: 23453 },
];

const dataDow = [
    { name: "9:30", value: 44300 },
    { name: "10:00", value: 44350 },
    { name: "10:30", value: 44320 },
    { name: "11:00", value: 44400 },
    { name: "11:30", value: 44425 },
    { name: "12:00", value: 44410 },
];

function MiniChart({ data, color }: { data: { name: string; value: number }[]; color: string }) {
    return (
        <div className="h-[60px] w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" hide />
                    <YAxis hide domain={['dataMin', 'dataMax']} />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={color}
                        strokeWidth={2}
                        fill={`url(#gradient-${color})`}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export function MarketSummary() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            <Card className="glass-card border-none text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-300">
                        S&P 500
                    </CardTitle>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-chart-5/20 text-chart-5">
                        +1.4%
                    </span>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">5,603.24</div>
                    <MiniChart data={dataSP500} color="var(--chart-5)" />
                </CardContent>
            </Card>
            <Card className="glass-card border-none text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-300">
                        Nasdaq 100
                    </CardTitle>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-chart-1/20 text-chart-1">
                        +1.5%
                    </span>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">23,453.86</div>
                    <MiniChart data={dataNasdaq} color="var(--chart-1)" />
                </CardContent>
            </Card>
            <Card className="glass-card border-none text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-300">
                        Dow 30
                    </CardTitle>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-chart-2/20 text-chart-2">
                        +1.4%
                    </span>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">44,425.52</div>
                    <MiniChart data={dataDow} color="var(--chart-2)" />
                </CardContent>
            </Card>
        </div>
    );
}
