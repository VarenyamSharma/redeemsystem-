"use client"

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AuthStatus({ className }: { className?: string }) {
  const [role, setRole] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [ts, setTs] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const r = localStorage.getItem("role");
      const e = localStorage.getItem("roleEmail");
      const t = localStorage.getItem("roleTs");
      setRole(r);
      setEmail(e);
      setTs(t ? parseInt(t, 10) : null);
    } catch (err) {
      // ignore
    }
  }, []);

  const onLogout = () => {
    try {
      localStorage.removeItem("role");
      localStorage.removeItem("roleTs");
      localStorage.removeItem("roleEmail");
    } catch (e) {
      // noop
    }
    router.replace("/");
  };

  if (!role) {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <Link href="/signin" className="rounded-md border border-input px-3 py-1 text-sm hover:bg-accent">
          Login
        </Link>
      </div>
    );
  }

  const when = ts ? new Date(ts).toLocaleString() : "unknown";

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="text-sm text-muted-foreground">
        <div className="font-medium text-foreground">{email ?? role}</div>
        <div className="text-xs">Signed in: {when}</div>
      </div>
      <Button variant="ghost" onClick={onLogout}>
        Logout
      </Button>
    </div>
  );
}
