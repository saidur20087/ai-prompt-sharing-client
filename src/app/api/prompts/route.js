import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";
import { auth } from "@/lib/auth"; 
const client = new MongoClient(process.env.MONGODB_URI);

async function getDb() {
  if (!client.connect()) await client.connect();
  return client.db(process.env.AUTH_DB_NAME || "test");
}


export async function GET(request) {
  try {
    const db = await getDb();
    const { searchParams } = new URL(request.url);
    

    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "All";
    const tool = searchParams.get("tool") || "All";

    let query = {};


    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (category !== "All") {
      query.category = category;
    }

    if (tool !== "All") {
      query.aiTool = tool;
    }

  
    const prompts = await db.collection("prompts")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(prompts, { status: 200 });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Failed to fetch prompts" }, { status: 500 });
  }
}


export async function POST(request) {
  try {
  
    const session = await auth.api.getSession({ headers: request.headers });
    
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized! Please login first." }, { status: 401 });
    }

    const db = await getDb();
    const body = await request.json();
    
    const { title, description, promptText, category, aiTool, difficulty } = body;

   
    if (!title || !description || !promptText || !category || !aiTool) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    
    const newPrompt = {
      title,
      description,
      promptText,
      category,
      aiTool,
      difficulty,
      copyCount: 0,
      creator: session.user.name || "Anonymous",
      creatorEmail: session.user.email,
      createdAt: new Date(),
    };

    const result = await db.collection("prompts").insertOne(newPrompt);

    return NextResponse.json({ success: true, id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error("Insert Error:", error);
    return NextResponse.json({ error: "Failed to create prompt" }, { status: 500 });
  }
}