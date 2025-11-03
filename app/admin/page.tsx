"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import AdminShell from "@/components/layout/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

type Code = {
  _id: string;
  code: string;
  type: "common" | "unique";
  redemptionLimit: number;
  redeemedCount: number;
  expiresAt?: string | null;
  active: boolean;
  campaign?: string | null;
  createdAt: string;
};

export default function AdminPage() {
  const router = useRouter();

  // Client-side guard: redirect non-admin users back to home
  useEffect(() => {
    try {
      const role = localStorage.getItem("role");
      if (role !== "admin") {
        router.replace("/");
      }
    } catch (e) {
      router.replace("/");
    }
  }, [router]);

  const [type, setType] = useState<"common" | "unique">("common");
  const [code, setCode] = useState("");
  const [count, setCount] = useState(1);
  const [redemptionLimit, setRedemptionLimit] = useState(1);
  const [expiresAt, setExpiresAt] = useState<string>("");
  const [campaign, setCampaign] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const [codes, setCodes] = useState<Code[]>([]);
  const [total, setTotal] = useState(0);

  const commonVisible = type === "common";

  const loadCodes = async () => {
    const res = await fetch("/api/codes", { cache: "no-store" });
    const data = await res.json();
    setCodes(data.items);
    setTotal(data.total);
  };

  useEffect(() => {
    loadCodes();
  }, []);

  const stats = useMemo(() => {
    const totalCodes = total;
    const totalRedemptions = codes.reduce((sum, c) => sum + c.redeemedCount, 0);
    const activeCodes = codes.filter((c) => c.active).length;
    return { totalCodes, totalRedemptions, activeCodes };
  }, [codes, total]);

  const onCreate = async () => {
    setLoading(true);
    try {
      const payload: any = { type, campaign: campaign || null };
      if (commonVisible) {
        payload.code = code || undefined;
        payload.redemptionLimit = redemptionLimit;
      } else {
        payload.count = count;
      }
      payload.expiresAt = expiresAt ? new Date(expiresAt).toISOString() : null;
      const res = await fetch("/api/codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to create");
      toast("Codes created", { description: `Created ${data.createdCount} code(s).` });
      setCode("");
      setCampaign("");
      setCount(1);
      setRedemptionLimit(1);
      setExpiresAt("");
      await loadCodes();
    } catch (e: any) {
      toast("Error", { description: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminShell>
      <Toaster />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Generate Codes</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label>Type</Label>
                <Select value={type} onValueChange={(v) => setType(v as any)}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="common">Common</SelectItem>
                    <SelectItem value="unique">Unique</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Campaign (optional)</Label>
                <Input className="mt-1" value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="e.g. BlackFriday2025" />
              </div>
              {commonVisible ? (
                <>
                  <div>
                    <Label>Code (leave empty to auto-generate)</Label>
                    <Input className="mt-1" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} />
                  </div>
                  <div>
                    <Label>Redemption Limit</Label>
                    <Input className="mt-1" type="number" min={1} value={redemptionLimit} onChange={(e) => setRedemptionLimit(parseInt(e.target.value || "1", 10))} />
                  </div>
                </>
              ) : (
                <div>
                  <Label>Quantity</Label>
                  <Input className="mt-1" type="number" min={1} max={10000} value={count} onChange={(e) => setCount(parseInt(e.target.value || "1", 10))} />
                </div>
              )}
              <div>
                <Label>Expiry (optional)</Label>
                <Input className="mt-1" type="datetime-local" value={expiresAt} onChange={(e) => setExpiresAt(e.target.value)} />
              </div>
            </div>
            <div>
              <Button onClick={onCreate} disabled={loading}>{loading ? "Creating..." : "Create"}</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stats</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm">
            <div className="flex justify-between"><span>Total Codes</span><span>{stats.totalCodes}</span></div>
            <div className="flex justify-between"><span>Active Codes</span><span>{stats.activeCodes}</span></div>
            <div className="flex justify-between"><span>Total Redemptions</span><span>{stats.totalRedemptions}</span></div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Codes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Used</TableHead>
                    <TableHead>Limit</TableHead>
                    <TableHead>Expiry</TableHead>
                    <TableHead>Active</TableHead>
                    <TableHead>Campaign</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {codes.map((c) => (
                    <TableRow key={c._id}>
                      <TableCell className="font-mono text-xs">{c.code}</TableCell>
                      <TableCell className="capitalize">{c.type}</TableCell>
                      <TableCell>{c.redeemedCount}</TableCell>
                      <TableCell>{c.redemptionLimit}</TableCell>
                      <TableCell>{c.expiresAt ? new Date(c.expiresAt).toLocaleString() : "—"}</TableCell>
                      <TableCell>{c.active ? "Yes" : "No"}</TableCell>
                      <TableCell>{c.campaign || "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}


