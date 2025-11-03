import mongoose from "mongoose";

declare global {
	// eslint-disable-next-line no-var
	var mongooseConn: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}

let cachedUri: string | null = null;

export async function connectToDatabase(): Promise<typeof mongoose> {
	if (!global.mongooseConn) {
		global.mongooseConn = { conn: null, promise: null };
	}

	if (global.mongooseConn.conn) {
		return global.mongooseConn.conn;
	}

	if (!global.mongooseConn.promise) {
		const uri = cachedUri || process.env.MONGODB_URI;
		if (!uri) {
			throw new Error("MONGODB_URI is not set. Please add it to your environment variables.");
		}
		cachedUri = uri;
		global.mongooseConn.promise = mongoose
			.connect(uri, {
				bufferCommands: false,
			})
			.then((m) => m);
	}

	global.mongooseConn.conn = await global.mongooseConn.promise;
	return global.mongooseConn.conn;
}


