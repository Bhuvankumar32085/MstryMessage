import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";
import connectDB from "@/lib/connectDB";

import { UserModel } from "@/model/user";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  await connectDB();
  try {
    const { email, username, password } = await req.json();

    const existingUserWithVerified = await UserModel.findOne({
      username,
      isVerified: true,
    });
    if (existingUserWithVerified) {
      // User already verified
      return Response.json(
        { message: "User already verified this username.", success: false },
        { status: 400 }
      );
    }

    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a 6-digit code
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      if (existingUser.isVerified) {
        return Response.json(
          { message: "Email already in use.", success: false },
          { status: 400 }
        );
      } else {
        // Update existing unverified user
        const hashedPassword = await bcrypt.hash(password, 10);
        const verifyCodeExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
        existingUser.username = username;
        existingUser.password = hashedPassword;
        existingUser.verifyCode = verifyCode;
        existingUser.verifyCodeExpiry = verifyCodeExpiry;
        await existingUser.save();
      }
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const verifyCodeExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
      await UserModel.create({
        username,
        email,
        password: hashedPassword,
        verifyCode,
        verifyCodeExpiry,
        isVerified: false,
        isAcceptingMessages: true,
        messages: [],
      });
    }
    const emailResponse = await sendVerificationEmail(
      email,
      username,
      verifyCode
    );
    if (!emailResponse.success) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Failed to send verification email.",
        }),
        { status: 500 }
      );
    }
    return new Response(
      JSON.stringify({
        success: true,
        message: "User created successfully. Please verify your email.",
      }),
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in user sign-up:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Failed to create user." }),
      {
        status: 500,
      }
    );
  }
}
