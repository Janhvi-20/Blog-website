import connectionToDatbase from "../../../../lib/mongoose";
import User from "../../../../models/Users";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST (request)
{
    console.log("function");
    try{
        
        await connectionToDatbase()
        const {name, email, phoneno, complain} = await request.json()
        const newUser = new User ({name, email, phoneno, complain})
        await newUser.save()
        const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
         user: process.env.EMAIL_USER,
         pass: process.env.EMAIL_PASS,
        },
        tls: {
            rejectUnauthorized:false
        }
       });

       await transporter.sendMail({
        from : `"IdeaJam Helpdesk" <${process.env.EMAIL_USER}>`,
        to: email,
        subject : "We received your complaint",
        html : `
        <h3> Hello ${name},</h3>
        <p> Thank you for reaching out to us. We received your complaint:</p>
        <b> ${complain} </b>
        <br/>
        <p> We are currently looking onto it and aplogize for the inconvinence. Till then continue IdeaJamming!!</p>
        <p> Regards, <br/> IdeaJam Support Team</p>`,
       });
       return NextResponse.json({success: true, message: " Saved and email sent"},{status : 201})
        
    }
    catch(err)
    {
        console.log(err);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}