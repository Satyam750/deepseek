import Chat from "@/models/Chat";
import { getAuth} from "@clerk/nextjs/server";
import { connect } from "mongoose";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const {userId} = getAuth(req)

        if(!userId){
            return NextResponse.json({success:false,message:"User not authenticared"})
        }

        const {chatId,name} = await req.json()
        // Connect to the database and upadte the chat name
        await connect()
        await Chat.findOneAndUpdate({_id:chatId,userId},{name});
        
        return NextResponse.json({success:true,message:"Chat Renamed"})
    } catch (error) {
        return NextResponse.json({success:false,error:error.message})
    }
}