import mongoose, { Schema, Model } from "mongoose";

export type RedeemCodeType = "common" | "unique";

export interface RedeemCodeDoc extends mongoose.Document {
	code: string;
	type: RedeemCodeType;
	campaign?: string | null;
	redemptionLimit: number;
	redeemedCount: number;
	expiresAt: Date | null;
	active: boolean;
	createdAt: Date;
	updatedAt: Date;
}

const RedeemCodeSchema = new Schema<RedeemCodeDoc>(
	{
		code: { type: String, required: true, unique: true, index: true },
		type: { type: String, enum: ["common", "unique"], required: true },
		campaign: { type: String, default: null },
		redemptionLimit: { type: Number, required: true, min: 1 },
		redeemedCount: { type: Number, required: true, default: 0, min: 0 },
		expiresAt: { type: Date, default: null },
		active: { type: Boolean, default: true },
	},
	{ timestamps: true }
);

export const RedeemCode: Model<RedeemCodeDoc> =
	mongoose.models.RedeemCode || mongoose.model<RedeemCodeDoc>("RedeemCode", RedeemCodeSchema);


