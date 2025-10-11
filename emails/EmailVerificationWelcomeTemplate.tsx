import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Text,
  Heading,
  Hr,
} from "@react-email/components";
import * as React from "react";

interface EmailVerificationWelcomeProps {
  email: string;
  username: string;
}

export const EmailVerificationWelcomeTemplate = ({
  email,
  username,
}: EmailVerificationWelcomeProps) => {
  return (
    <Html>
      <Head />
      <Preview>Welcome to MstryMessage — Your email has been verified!</Preview>

      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>🎉 Welcome to MstryMessage, {username}!</Heading>

          <Text style={text}>
            We’re excited to have you onboard. Your email <strong>{email}</strong> has been
            successfully verified. You can now explore all features and enjoy
            connecting securely through our platform.
          </Text>

          <Text style={footerText}>
            If you didn’t verify this account, please ignore this email or contact our support team.
          </Text>

          <Hr style={hr} />

          <Text style={copyright}>
            © {new Date().getFullYear()} MstryMessage. All rights reserved.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

// ✨ Inline Styles
const main = {
  backgroundColor: "#f9fafb",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
};

const container = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: "10px",
  padding: "30px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
};

const heading = {
  color: "#111827",
  fontSize: "24px",
  textAlign: "center" as const,
  marginBottom: "15px",
};

const text = {
  color: "#374151",
  fontSize: "15px",
  lineHeight: "1.6",
  textAlign: "center" as const,
};



const footerText = {
  color: "#6b7280",
  fontSize: "12px",
  textAlign: "center" as const,
  marginTop: "30px",
};

const hr = {
  borderColor: "#e5e7eb",
  marginTop: "20px",
};

const copyright = {
  fontSize: "12px",
  color: "#9ca3af",
  textAlign: "center" as const,
  marginTop: "10px",
};
