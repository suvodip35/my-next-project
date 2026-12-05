import { NextResponse } from "next/server";
import clientPromise from "../../../lib/mongodb";
import { ObjectId } from "mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const users = await db.collection("users").find({}).toArray();
    return NextResponse.json(users);
  } catch (err) {
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = body.name;
    if (!name || typeof name !== "string") {
      return NextResponse.json({ error: "name is required" }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const result = await db.collection("users").insertOne({ name, createdAt: new Date() });
    const created = await db.collection("users").findOne({ _id: result.insertedId });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();
    const id = body.id;
    if (!id) {
      return NextResponse.json({ error: "id required" }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    await db.collection("users").deleteOne({ _id: new ObjectId(id) });
    return new Response(null, { status: 204 });
  } catch (err) {
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
}