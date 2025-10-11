import { emailVerificationWelcome } from "@/helpers/sendVerificationEmail";
import connectDB from "@/lib/connectDB";
import { UserModel } from "@/model/user";

export async function POST(req: Request) {
  await connectDB();
  try {
    const { username, code } = await req.json();
    if (!username || !code) {
      return Response.json(
        { message: "Username and code are required.", success: false },
        { status: 400 }
      );
    }
    const user = await UserModel.findOne({ username });
    if (!user) {
      return Response.json(
        { message: "User not found please check username.", success: false },
        { status: 404 }
      );
    }
    if (user.isVerified) {
      return Response.json(
        { message: "User already verified.", success: false },
        { status: 400 }
      );
    }

    if (user.verifyCode !== code) {
      return Response.json(
        { message: "Invalid verification code.", success: false },
        { status: 400 }
      );
    }
    if (user.verifyCodeExpiry < new Date()) {
      return Response.json(
        { message: "Verification code has expired.", success: false },
        { status: 400 }
      );
    }

    user.isVerified = true;
    await user.save();
    const welcomeEmailResponse = await emailVerificationWelcome(
      user.email,
      user.username
    );
    console.log(welcomeEmailResponse);
    if (!welcomeEmailResponse.success) {
      console.error(
        "Failed to send welcome email:",
        welcomeEmailResponse.message
      );
    }

    return Response.json(
      { message: "User verified successfully.", success: true },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { message: "Internal server error.", success: false, error: error },
      { status: 500 }
    );
  }
}
