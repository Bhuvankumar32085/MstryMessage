import connectDB from "@/lib/connectDB";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST() {
  await connectDB();
  try {
    const prompt =
      "Create a list of Three open-ended and engaging questions formetted as a single string> Each question should be separated by '||'. These questions are for an anunymous social messaging platfrom, like Qooh.me, and should be suitable for a diverse audiencem Avoid personal or sensitive topices, focusing instead on universal thems that encourage friendly interaction. For example , your output should be structure like this: 'What is hobby you have recently started? || if you could have dinner with any historical figure , who would it be ?|| what's a simple thing that make you happy?' Ensure the question are intriguing , foster curiosoty ,and contribute to a positive and welcoming conversational enviroment ";

    // Single Groq call (prompt-based)
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20B",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8, // optional - for variety
    });

    // Extract AI’s answer
    const assistantMessage = completion.choices[0]?.message?.content || "";

    // ✂️ Split by "||" to get 3 separate questions
    const questionList = assistantMessage
      .split("||")
      .map((q) => q.trim())
      .filter((q) => q.length > 0);

    // Format each question for frontend
    const formattedMessages = questionList.map((q) => ({
      role: "assistant",
      content: q,
      createdAt: new Date().toISOString(),
    }));

    // Return all 3 question messages
    return Response.json({
      messages: formattedMessages,
      success: true,
      message: "Get Message Successfully",
    });
  } catch (error) {
    console.error("Groq API Error:", error);
    return Response.json(
      { message: "Groq API error", success: false },
      { status: 500 }
    );
  }
}
