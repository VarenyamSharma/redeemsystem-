"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import AuthStatus from "@/components/ui/auth-status";

export default function AdminShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const router = useRouter();

	const [role, setRole] = useState<string | null>(null);
	const [email, setEmail] = useState<string | null>(null);

	useEffect(() => {
		try {
			setRole(localStorage.getItem("role"));
			setEmail(localStorage.getItem("roleEmail"));
		} catch (e) {
			setRole(null);
			setEmail(null);
		}
	}, [router]);

	const navItems = [
		{ href: "/admin", label: "Dashboard", roles: ["admin"] },
		{ href: "/redeem", label: "Redeem", roles: ["admin", "user"] },
	];

	return (
		<div className="min-h-screen bg-background text-foreground">
			<header className="border-b border-border">
				<div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
					<div className="font-semibold text-lg">REDEEM SYSTEM</div>
					<nav className="flex items-center gap-6">
						{navItems
							.filter((i) => i.roles.includes(role ?? ""))
							.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									className={cn(
										"text-sm hover:underline",
										pathname === item.href ? "font-semibold" : "text-muted-foreground"
										)}
								>
									{item.label}
								</Link>
							))}
						<ThemeToggle className="ml-2" />
						<AuthStatus className="ml-2" />
					</nav>
				</div>
			</header>
			<main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
		</div>
	);
}


