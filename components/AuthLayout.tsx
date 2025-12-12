import { BarChart3 } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
    children,
    quote,
    author,
}: {
    children: React.ReactNode;
    quote: string;
    author: string;
}) {
    return (
        <div className="container relative min-h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
                <div className="absolute inset-0 bg-zinc-900" />
                <Link href="/" className="relative z-20 flex items-center gap-2 text-lg font-medium">
                    <div className="flex bg-gradient-to-br from-primary to-chart-1 p-1 rounded-md">
                        <BarChart3 className="h-6 w-6 text-black" />
                    </div>
                    Signalist
                </Link>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            &ldquo;{quote}&rdquo;
                        </p>
                        <footer className="text-sm">{author}</footer>
                        <div className="flex gap-1 pt-2">
                            {[1, 2, 3, 4, 5].map(i => (
                                <span key={i} className="text-primary text-lg">★</span>
                            ))}
                        </div>
                    </blockquote>
                </div>
            </div>
            <div className="lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    {children}
                </div>
            </div>
        </div>
    );
}
