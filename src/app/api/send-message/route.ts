import connectDB from "@/lib/connectDB";
import { UserModel } from "@/model/user";
import { Message } from "@/model/user";

export async function POST(req: Request) {
  await connectDB();
  const { username, content } = await req.json();
  console.log(username,content)
  try {
    if (!username || !content) {
      return Response.json(
        { message: "Username and content are required.", success: false },
        { status: 400 }
      );
    }
    const user = await UserModel.findOne({ username });
    if (!user) {
      return Response.json(
        { message: "User not found.", success: false },
        { status: 404 }
      );
    }
    //is user accepting messages
    if (!user.isAcceptingMessages) {
      return Response.json(
        { message: "User is not accepting messages.", success: false },
        { status: 403 }
      );
    }

    const newMessage: Message = {
      content,
      createdAt: new Date(),
    } as Message;

    user.messages.push(newMessage);
    await user.save();

    return Response.json(
      { message: "Message sent successfully.", success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending message:", error);
    return Response.json(
      { message: "Internal server error sending message", success: false },
      { status: 500 }
    ); 
  }
}
