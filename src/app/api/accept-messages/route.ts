import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import connectDB from "@/lib/connectDB";
import { UserModel } from "@/model/user";
import { User } from "next-auth";

export async function POST(req: Request) {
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
    const { acceptMessages } = await req.json();
    const user = await UserModel.findByIdAndUpdate(
      userId,
      { isAcceptingMessages: acceptMessages },
      { new: true }
    );
    if (!user) {
      return Response.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    return Response.json(
      {
        message: `User is now ${
          acceptMessages ? "accepting" : "not accepting"
        } messages.`,
        success: true,
        user,
        isAcceptingMessages: user.isAcceptingMessages,
      },
      { status: 200 }
    );
  } catch {
    return Response.json(
      { message: "Internal server error accepting messages", success: false },
      { status: 500 }
    );
  }
}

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
    const user = await UserModel.findById(userId);
    if (!user) {
      return Response.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }
    return Response.json(
      {
        message: "User fetched successfully.",
        success: true,
        isAcceptingMessages: user.isAcceptingMessages,
      },
      { status: 200 }
    );
  } catch {
    return Response.json(
      { message: "Internal server error fetching user Acceptance Status", success: false },
      { status: 500 }
    );
  }
}
