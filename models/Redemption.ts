import mongoose, { Schema, Model, Types } from "mongoose";

export type RedemptionStatus = "success" | "failed";

export interface RedemptionDoc extends mongoose.Document {
	code: string;
	codeRef: Types.ObjectId | null;
	userIdentifier?: string | null;
	status: RedemptionStatus;
	message?: string | null;
	redeemedAt: Date;
	createdAt: Date;
	updatedAt: Date;
}

const RedemptionSchema = new Schema<RedemptionDoc>(
	{
		code: { type: String, required: true, index: true },
		codeRef: { type: Schema.Types.ObjectId, ref: "RedeemCode", default: null },
		userIdentifier: { type: String, default: null },
		status: { type: String, enum: ["success", "failed"], required: true },
		message: { type: String, default: null },
		redeemedAt: { type: Date, required: true, default: () => new Date() },
	},
	{ timestamps: true }
);

export const Redemption: Model<RedemptionDoc> =
	mongoose.models.Redemption || mongoose.model<RedemptionDoc>("Redemption", RedemptionSchema);


