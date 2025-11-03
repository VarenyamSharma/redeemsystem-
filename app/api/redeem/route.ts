import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { RedeemCode } from "@/models/RedeemCode";
import { Redemption } from "@/models/Redemption";

export async function POST(req: NextRequest) {
	await connectToDatabase();
	const body = await req.json();
	const { code, userIdentifier } = body as { code: string; userIdentifier?: string };

	if (!code || typeof code !== "string") {
		return NextResponse.json({ error: "Code is required" }, { status: 400 });
	}

	// Atomic redeem: ensure we don't exceed limits
	const now = new Date();
	const filter = {
		code: code.trim().toUpperCase(),
		active: true,
		$or: [{ expiresAt: null }, { expiresAt: { $gt: now } }],
		$expr: { $lt: ["$redeemedCount", "$redemptionLimit"] },
	};

	const updated = await RedeemCode.findOneAndUpdate(
		filter,
		{ $inc: { redeemedCount: 1 } },
		{ new: true }
	);

	if (!updated) {
		await Redemption.create({
			code: code.trim().toUpperCase(),
			codeRef: null,
			userIdentifier: userIdentifier || null,
			status: "failed",
			message: "Invalid, expired, inactive, or fully redeemed code.",
		});
		return NextResponse.json(
			{ success: false, message: "Invalid, expired, inactive, or fully redeemed code." },
			{ status: 400 }
		);
	}

	await Redemption.create({
		code: updated.code,
		codeRef: updated._id,
		userIdentifier: userIdentifier || null,
		status: "success",
		message: "Code redeemed successfully.",
	});

	return NextResponse.json({ success: true, message: "Code redeemed successfully." });
}


