"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Search, Bell, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export function Header() {
    const pathname = usePathname();
    // TODO: Replace with real auth state
    const isLoggedIn = true;

    const navItems = [
        { name: "Dashboard", href: "/" },
        { name: "Watchlist", href: "/watchlist" },
        { name: "News", href: "/news" },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/20 backdrop-blur-xl supports-[backdrop-filter]:bg-black/20">
            <div className="container relative flex h-16 items-center justify-between px-4 md:px-6">
                <div className="flex items-center">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="relative h-8 w-40 cursor-pointer">
                            <Image
                                src="/images/logo.png"
                                alt="Signalist Logo"
                                fill
                                className="object-contain object-left"
                                sizes="width={140} height={32}" 
                                priority
                            />
                        </div>
                    </Link>
                </div>

                <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-8 text-sm font-medium">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`transition-colors hover:text-white ${pathname === item.href
                                ? "text-white font-bold"
                                : "text-gray-300"
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <div className="relative hidden md:block w-64">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                            type="search"
                            placeholder="Search by symbol..."
                            className="pl-9 h-9 bg-white/10 border-white/10 text-white placeholder:text-gray-400 focus:bg-white/20 transition-colors rounded-full"
                        />
                    </div>

                    {isLoggedIn ? (
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-white/10">
                                <Bell className="h-5 w-5" />
                            </Button>
                            <div className="flex items-center gap-2 pl-2">
                                {/* <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                    JS
                                </div> */}
                                <div className="relative h-8 w-8 rounded-full border border-white/20 overflow-hidden">
                                    <Image src="/images/adrian.jpg" alt="User" fill className="object-cover" />
                                </div>
                                <span className="text-sm font-medium hidden sm:inline-block text-white">Collins</span>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link href="/login">
                                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                                    Log In
                                </Button>
                            </Link>
                            <Link href="/signup">
                                <Button className="font-semibold text-black bg-primary hover:bg-primary/90">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>
                    )}
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </header>
    );
}
