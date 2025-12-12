import AuthLayout from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";

export default function SignUpPage() {
    return (
        <AuthLayout
            quote="Signalist turned my watchlist into a winning list. The alerts are spot-on, and I feel more confident making moves in the market"
            author="— Ethan R., Retail Investor"
        >
            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Sign Up & Personalize
                </h1>
            </div>
            <div className="grid gap-6">
                <form>
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="fullname">Full Name</Label>
                            <Input
                                id="fullname"
                                placeholder="Your Full Name"
                                type="text"
                                className="bg-muted/50 border-input"
                            />
                        </div>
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
                        <div className="grid gap-2">
                            <Label>Investment Goals</Label>
                            <Select>
                                <SelectTrigger className="bg-muted/50 border-input">
                                    <SelectValue placeholder="Select your goal" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="growth">Growth</SelectItem>
                                    <SelectItem value="value">Value</SelectItem>
                                    <SelectItem value="income">Income</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <Button className="w-full text-black bg-primary hover:bg-primary/90 font-bold">
                            Start Your Investing Journey
                        </Button>
                    </div>
                </form>
                <div className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link href="/login" className="underline underline-offset-4 hover:text-primary font-bold text-white">
                        Log In
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}
