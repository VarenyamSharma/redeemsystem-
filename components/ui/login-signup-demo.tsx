"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoginForm() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		// fake delay for demo
		await new Promise((r) => setTimeout(r, 300));

			// demo credential checks
			if (email === "admin@demo.com" && password === "Admin@123") {
				// persist demo role for client-side protection
				try {
					localStorage.setItem("role", "admin");
						localStorage.setItem("roleTs", Date.now().toString());
						localStorage.setItem("roleEmail", email);
				} catch (e) {
					// noop
				}
				toast.success("Signed in as Admin");
				router.push("/admin");
				return;
			}

			if (email === "user@demo.com" && password === "User@123") {
				try {
					localStorage.setItem("role", "user");
						localStorage.setItem("roleTs", Date.now().toString());
						localStorage.setItem("roleEmail", email);
				} catch (e) {
					// noop
				}
				toast.success("Signed in as User");
				router.push("/redeem");
				return;
			}

		toast.error("Invalid credentials");
		setLoading(false);
	};

	return (
		<div className="flex items-center justify-center min-h-screen">
			<Toaster />
			<div className="w-full max-w-md px-4">
				<form onSubmit={onSubmit}>
					<Card className="bg-card">
						<CardHeader className="px-6 pt-6 pb-0">
							<h2 className="text-2xl font-semibold">Login</h2>
							<p className="text-sm text-muted-foreground mt-1">Enter your credentials to access the system</p>
						</CardHeader>

						<CardContent className="px-6 pt-4 pb-6 space-y-4">
							<div>
								<Label htmlFor="email">Email</Label>
								<Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2" />
							</div>

							<div>
								<Label htmlFor="password">Password</Label>
								<Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2" />
							</div>

							<Button type="submit" className="w-full" disabled={loading}>{loading ? "Login" : "Login"}</Button>
						</CardContent>

						<CardFooter className="px-6 pb-6">
							<div className="w-full text-center">
								<p className="text-sm text-muted-foreground">New here? <Link href="#" className="text-primary hover:underline">Sign up</Link></p>
							</div>
						</CardFooter>
					</Card>
				</form>

				<div className="mt-4 rounded-md bg-muted p-3 text-sm text-muted-foreground">
					<strong className="block mb-1">Demo Credentials:</strong>
					<div>Admin: <span className="font-medium">admin@demo.com</span> / <span className="font-medium">Admin@123</span></div>
					<div>User: <span className="font-medium">user@demo.com</span> / <span className="font-medium">User@123</span></div>
				</div>
			</div>
		</div>
	);
}
