import { NextResponse } from "next/server";
import Post from "../../../../models/Post";
import connectionToDatabase from "../../../../lib/mongoose";



export async function POST(request) {
  try {
    console.log( request)
    await connectionToDatabase();
    const { slug, id, title, desc, userEmail, catSlug } = await request.json();

    const newPost = new Post({ slug, id, title, desc, userEmail, catSlug });
    await newPost.save();

    return NextResponse.json({ success: true, data: newPost }, { status: 201 });
    
  } 
  catch (err) {
    console.error("Post save error:", err); // log error
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}