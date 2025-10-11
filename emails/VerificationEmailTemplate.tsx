import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Hr,
} from "@react-email/components";
import * as React from "react";

interface VerificationEmailProps {
  firstName: string;
  otp: string;
}

export const VerificationEmailTemplate = ({ firstName, otp }: VerificationEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Your MstryMessage verification code</Preview>

      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Welcome, {firstName} 👋</Heading>

          <Text style={text}>
            Thank you for signing up! Use the following OTP to verify your email address:
          </Text>

          <Section style={otpContainer}>
            <Text style={otpStyle}>{otp}</Text>
          </Section>

          <Text style={footerText}>
            This OTP will expire in 10 minutes. If you didn’t create an account, please ignore this email.
          </Text>

          <Hr style={hr} />

          <Text style={copyright}>
            © {new Date().getFullYear()} MstryMessage All rights reserved.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

// 🎨 Inline Styles
const main = {
  backgroundColor: "#f9f9f9",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
};

const container = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: "10px",
  padding: "30px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};

const heading = {
  color: "#333",
  fontSize: "24px",
  textAlign: "center" as const,
};

const text = {
  color: "#555",
  fontSize: "15px",
  lineHeight: "1.6",
  marginTop: "20px",
  textAlign: "center" as const,
};

const otpContainer = {
  textAlign: "center" as const,
  marginTop: "30px",
  marginBottom: "20px",
};

const otpStyle = {
  display: "inline-block",
  backgroundColor: "#f3f4f6",
  padding: "12px 24px",
  fontSize: "24px",
  letterSpacing: "5px",
  borderRadius: "8px",
  color: "#111827",
  fontWeight: "bold" as const,
  border: "1px solid #e5e7eb",
};

const footerText = {
  color: "#888",
  fontSize: "12px",
  textAlign: "center" as const,
  marginTop: "30px",
};

const hr = {
  borderColor: "#eee",
  marginTop: "20px",
};

const copyright = {
  fontSize: "12px",
  color: "#aaa",
  textAlign: "center" as const,
  marginTop: "10px",
};

