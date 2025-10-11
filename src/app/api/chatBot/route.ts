import connectDB from "@/lib/connectDB";
import { Chatbot, UserModel } from "@/model/user";
import Groq from "groq-sdk";

import { getServerSession, User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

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
    const user = await UserModel.findById(userId);

    if (!user) {
      return Response.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    const { messages } = await req.json(); //--

    const { role, content } = messages[0];
    const createdAt = new Date();
    // console.log("Received messages:", role, content, createdAt);

    const createUserMessage = {
      role,
      content,
      createdAt,
    } as Chatbot;

    user.chatbot.push(createUserMessage);

    await user.save();

    // console.log("Messages to send to Groq:", user?.messages);
    if (!Array.isArray(messages)) {
      return Response.json(
        { message: "Invalid input format", success: false },
        { status: 400 }
      );
    }

    const chatCompletion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20B",
      messages: [
        {
          role: "assistant",
          content:
            "You are a friendly chatbot. Give short, conversational, human-like replies in Hinglish (English + Hindi mix). Keep answers concise (1–3 sentences max).",
        },
        ...user.chatbot.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
      ],
    });

    const assistantMessage = chatCompletion.choices[0]?.message;

    // Convert to UIMessage[] format
    const responseMessages = [
      ...(messages || []), // previous history
      {
        id: Date.now().toString(),
        role: assistantMessage?.role || "assistant",
        content: assistantMessage?.content || "",
        createdAt: new Date().toISOString(),
      },
    ];

    const assistantMsg: Chatbot = {
      role: assistantMessage?.role || "assistant",
      content: assistantMessage?.content || "",
      createdAt: new Date(),
    } as Chatbot;
    user.chatbot.push(assistantMsg);

    await user.save();
    await user.populate("chatbot");

    return Response.json({
      message: responseMessages,
      messages: user.chatbot,
      success: true,
    });
  } catch (error) {
    console.error("Groq API Error:", error);
    return Response.json(
      { success: false, message: "Groq API error" },
      { status: 500 }
    );
  }
}
