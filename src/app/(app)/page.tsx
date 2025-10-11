"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ApiResponse } from "@/types/apiResponse";
import axios, { AxiosError } from "axios";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const messages = [
  {
    title: "Appreciation Message",
    content: "You are awesome! Keep going 💪",
    received: "2025-10-10 13:45",
  },
  {
    title: "Motivation Message",
    content: "Believe in yourself and your dreams 🌟",
    received: "2025-10-09 22:30",
  },
  {
    title: "Kind Words",
    content: "You make a difference every single day 💖",
    received: "2025-10-08 18:00",
  },
];


export default function Home() {
  const [inputText, setInputText] = useState("");
  const [chat, setChat] = useState<any>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatbotMessageHandler = async () => {
    if (!inputText.trim()) return;
    const userMsg = { role: "user", content: inputText };
    setChat((prev:any) => [...prev, userMsg]);
    setInputText("");

    try {
      const res = await axios.post("/api/chatBot", {
        messages: [{ role: "user", content: inputText }],
      });

      if (res?.data?.success) {
        let botContent = "";

        // 🧠 Check if response is an array of messages
        if (Array.isArray(res.data.messages)) {
          botContent =
            res.data.messages[res.data.messages.length - 1]?.content ||
            "No reply";
        } else if (typeof res.data.messages === "object") {
          botContent = res.data.messages.content || "No reply";
        } else {
          botContent = res.data.messages || "No reply";
        }

        const botMsg = { role: "bot", content: botContent };
        // setChat((prev) => [...prev, botMsg]);
         setChat((prev:any) => [...prev, botMsg]);
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast.error(
        axiosError.response?.data?.message || "Failed to send message"
      );
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  return (
    <main className="flex-grow flex flex-col items-center justify-center px-4 md:px-24 py-12 space-y-10">
      {/* 🟣 Header */}
      <section className="text-center mb-8 md:mb-12">
        <h1 className="text-2xl font-bold">
          Dive into the world of anonymous conversations
        </h1>
        <p className="mt-3 md:mt-4 text-base text-muted-foreground">
          Explore Mystery Message — Where your identity remains a secret
        </p>
      </section>

      {/* 🟢 Carousel Section */}
      <Carousel
        plugins={[
          Autoplay({
            delay: 2000,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full max-w-xs"
      >
        <CarouselContent>
          {messages?.map((m, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="shadow-md border rounded-xl">
                  <CardHeader>{m?.title}</CardHeader>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-lg font-semibold">{m.content}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      {/* 💬 Chatbot UI Section */}
      <section className="w-full max-w-2xl border rounded-2xl shadow-md bg-background flex flex-col overflow-hidden min-h-[250px]">
        <div className="p-4 bg-muted/30 border-b text-center font-semibold">
          💬 Anonymous Chatbot
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chat.map((msg:any, i:any) => (
            <div
              key={i}
              className={cn(
                "flex items-start",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "rounded-2xl px-4 py-2 max-w-[75%] text-sm",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-muted rounded-bl-none"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input box */}
        <div className="border-t bg-muted/20 p-3 flex gap-2">
          <Input
            placeholder="Type your message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) chatbotMessageHandler();
            }}
            className="flex-1"
          />
          <Button onClick={chatbotMessageHandler}>Send</Button>
        </div>
      </section>
    </main>
  );
}
