import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import connectDB from "@/lib/connectDB";
import { UserModel } from "@/model/user";
import { User } from "next-auth";
import mongoose from "mongoose";

export async function GET() {
  await connectDB();
  try {
    const session = await getServerSession(authOptions);
    const userSession = session?.user as User;
    if (!session || !userSession) {
      return Response.json(
        { message: "Unauthorized", success: false },
        { status: 401 }
      );
    }
    const userId = userSession._id;
    if (!userId) {
      return Response.json(
        { message: "User ID not found in session", success: false },
        { status: 400 }
      );
    }

    const user = await UserModel.aggregate([
      { $match: { _id: new mongoose.Types.ObjectId(userSession._id) } },
      // { $unwind: "$messages" }, 
      { $unwind: { path: "$messages", preserveNullAndEmptyArrays: true } },
      { $sort: { "messages.createdAt": -1 } },
      { $group: { _id: "$_id", messages: { $push: "$messages" } } },
      
    ]);

    // console.log(user);//checking

    if (!user || user.length === 0) {
      return Response.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }
    return Response.json(
      {
        message: "Messages retrieved successfully",
        success: true,
        messages: user[0]?.messages,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching messages:", error);
    return Response.json(
      { message: "Internal server error getting messages", success: false },
      { status: 500 }
    );
  }
}
