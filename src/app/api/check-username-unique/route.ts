import connectDB from "@/lib/connectDB";
import { UserModel } from "@/model/user";
import { z } from "zod";
import { usernameValidation } from "@/schemas/signUpSchema";

const usernameQuerySchema = z.object({
  username: usernameValidation,
});

export async function GET(request: Request) {
  await connectDB();
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");
    const validationResult = usernameQuerySchema.safeParse({ username });
    // console.log("Validation result:", validationResult);
    if (!validationResult.success) {
      return Response.json(
        { success: false, message: "Invalid username" },
        { status: 400 }
      );
    }

    const user = await UserModel.findOne({ username, isVerified: true });
    // console.log("User found:", user);
    if (user) {
      return Response.json(
        { success: false, message: "Username already taken" },
        { status: 409 }
      );
    }

    return Response.json({ success: true, message: "Username is available" });
  } catch (error) {
    console.error("Error checking username uniqueness:", error);
    return Response.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
