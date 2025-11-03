"use client";

import { useState } from "react";
import AdminShell from "@/components/layout/AdminShell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

export default function RedeemPage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!code.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim().toUpperCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || data?.error || "Failed to redeem");
      toast("Success", { description: data.message || "Redeemed" });
      setCode("");
    } catch (e: any) {
      toast("Failed", { description: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminShell>
      <Toaster />
      <div className="w-full max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl">Redeem a Code</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div>
              <Label>Code</Label>
              <Input className="mt-1" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="ENTER-YOUR-CODE" />
            </div>
            <div>
              <Button onClick={onSubmit} disabled={loading || !code.trim()}>{loading ? "Submitting..." : "Redeem"}</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}


