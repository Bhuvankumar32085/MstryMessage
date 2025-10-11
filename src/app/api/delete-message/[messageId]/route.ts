import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { UserModel } from "@/model/user";

export async function DELETE(
  req: Request,
  { params }: { params: { messageId: string } }
) {
  try {
    // ✅ FIX: remove "await"
    const { messageId } = params;

    const session = await getServerSession(authOptions);
    const userSession = session?.user;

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

    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      {
        $pull: { messages: { _id: messageId } },
      },
      { new: true }
    );

    if (!updatedUser) {
      return Response.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    return Response.json(
      { message: "Message deleted successfully", success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete message error:", error);
    return Response.json(
      { message: "Internal server error while deleting message", success: false },
      { status: 500 }
    );
  }
}
