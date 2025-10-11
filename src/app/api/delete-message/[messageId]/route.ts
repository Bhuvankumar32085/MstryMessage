/* eslint-disable @typescript-eslint/no-explicit-any */

import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { UserModel } from "@/model/user";
import { NextRequest } from "next/server";

export async function DELETE(req: NextRequest, context: any) {
  try {
    // Use "any" for context to bypass TS errors
    const { messageId } = context.params as { messageId: string };

    const session = await getServerSession(authOptions);
    const userSession = session?.user;

    if (!session || !userSession) {
      return new Response(
        JSON.stringify({ message: "Unauthorized", success: false }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );
    }

    const userId = userSession._id;
    if (!userId) {
      return new Response(
        JSON.stringify({ message: "User ID not found in session", success: false }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { $pull: { messages: { _id: messageId } } },
      { new: true }
    );

    if (!updatedUser) {
      return new Response(
        JSON.stringify({ message: "User not found", success: false }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ message: "Message deleted successfully", success: true }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Delete message error:", error);
    return new Response(
      JSON.stringify({ message: "Internal server error while deleting message", success: false }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
