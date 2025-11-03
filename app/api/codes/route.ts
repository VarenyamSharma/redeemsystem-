import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { RedeemCode } from "@/models/RedeemCode";
import { generateCode } from "@/lib/codes";

export async function GET(req: NextRequest) {
	await connectToDatabase();
	const { searchParams } = new URL(req.url);
	const page = Number(searchParams.get("page") || 1);
	const pageSize = Number(searchParams.get("pageSize") || 20);
	const skip = (page - 1) * pageSize;

	const [items, total] = await Promise.all([
		RedeemCode.find({}).sort({ createdAt: -1 }).skip(skip).limit(pageSize).lean(),
		RedeemCode.countDocuments({}),
	]);

	return NextResponse.json({ items, total, page, pageSize });
}

export async function POST(req: NextRequest) {
	await connectToDatabase();
	const body = await req.json();
	const {
		type,
		code,
		count = 1,
		redemptionLimit,
		expiresAt,
		active = true,
		campaign,
	} = body as {
		type: "common" | "unique";
		code?: string;
		count?: number;
		redemptionLimit?: number;
		expiresAt?: string | null;
		active?: boolean;
		campaign?: string | null;
	};

	if (!type || (type !== "common" && type !== "unique")) {
		return NextResponse.json({ error: "Invalid type" }, { status: 400 });
	}

	let created = [] as any[];

	if (type === "common") {
		const limit = typeof redemptionLimit === "number" && redemptionLimit > 0 ? redemptionLimit : 1;
		const value = code?.trim() || generateCode(10);
		const expires = expiresAt ? new Date(expiresAt) : null;
		const doc = await RedeemCode.create({
			code: value,
			type,
			campaign: campaign || null,
			redemptionLimit: limit,
			redeemedCount: 0,
			expiresAt: expires,
			active,
		});
		created = [doc];
	} else {
		const n = Math.max(1, Math.min(Number(count) || 1, 10_000));
		const expires = expiresAt ? new Date(expiresAt) : null;
		const bulk = [] as any[];
		for (let i = 0; i < n; i++) {
			bulk.push({
				code: generateCode(12),
				type,
				campaign: campaign || null,
				redemptionLimit: 1,
				redeemedCount: 0,
				expiresAt: expires,
				active,
			});
		}
		created = await RedeemCode.insertMany(bulk, { ordered: false });
	}

	return NextResponse.json({ createdCount: created.length, items: created });
}


