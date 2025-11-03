import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Redemption } from "@/models/Redemption";

export async function GET(req: NextRequest) {
	await connectToDatabase();
	const { searchParams } = new URL(req.url);
	const page = Number(searchParams.get("page") || 1);
	const pageSize = Number(searchParams.get("pageSize") || 20);
	const skip = (page - 1) * pageSize;

	const [items, total] = await Promise.all([
		Redemption.find({}).sort({ createdAt: -1 }).skip(skip).limit(pageSize).lean(),
		Redemption.countDocuments({}),
	]);

	return NextResponse.json({ items, total, page, pageSize });
}


