import { NextResponse } from "next/server";
import Post from "../../../../models/Comment";
import connectionToDatabase from "../../../../lib/mongoose";

export async function POST (request)
{
    try {
    console.log( request)
    await connectionToDatabase();
    const { desc , useremail, postslug, date} = await request.json();

    const newComment = new Post({desc , useremail, postslug, date });
    await newComment.save();

    return NextResponse.json({ success: true, data: newComment }, { status: 201 });
    
  } 
  catch (err) {
    console.error("Post save error:", err); // log error
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
