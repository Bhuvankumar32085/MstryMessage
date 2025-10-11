import { resend } from "@/lib/resend";
import { VerificationEmailTemplate } from "../../emails/VerificationEmailTemplate";
import {ApiResponse} from '@/types/apiResponse';
import { EmailVerificationWelcomeTemplate } from "../../emails/EmailVerificationWelcomeTemplate";

export async function sendVerificationEmail(email: string, username: string, verifyCode: string): Promise<ApiResponse> {

    try {
        await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: email,
            subject: "Your MstryMessage Verification Code",
            react: VerificationEmailTemplate({ firstName: username, otp: verifyCode }),
        });

        return {
            success: true,
            message: "Verification email sent successfully.",
        };
    } catch  {
        return {
            success: false,
            message: "Failed to send verification email.",
        };
    }
}

export async function emailVerificationWelcome(email: string, username: string): Promise<ApiResponse> {
    try {
        await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: email,
            subject: "Welcome to MstryMessage!",
            react: EmailVerificationWelcomeTemplate({ email,username }),
        });

        return {
            success: true,
            message: "Welcome email sent successfully.",
        };
    } catch {
        return {
            success: false,
            message: "Failed to send welcome email.",
        };
    }
}