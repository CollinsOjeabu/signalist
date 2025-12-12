import AuthLayout from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function LoginPage() {
    return (
        <AuthLayout
            quote="Signalist turned my watchlist into a winning list. The alerts are spot-on, and I feel more confident making moves in the market"
            author="— Ethan R., Retail Investor"
        >
            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Log In Your Account
                </h1>
            </div>
            <div className="grid gap-6">
                <form>
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                placeholder="Enter your email"
                                type="email"
                                autoCapitalize="none"
                                autoComplete="email"
                                autoCorrect="off"
                                className="bg-muted/50 border-input"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                placeholder="Enter a strong password"
                                type="password"
                                className="bg-muted/50 border-input"
                            />
                        </div>
                        <Button className="w-full text-black bg-primary hover:bg-primary/90 font-bold">
                            Log In
                        </Button>
                    </div>
                </form>
                <div className="text-center text-sm text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link href="/signup" className="underline underline-offset-4 hover:text-primary font-bold text-white">
                        Sign Up
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}
