"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ApiResponse } from "@/types/apiResponse";
import axios, { AxiosError } from "axios";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const MessagePage = () => {
  const { username } = useParams();
  const [content, setContent] = useState("");
  const [suggestMessages, setSuggestMessages] = useState([]);

  const sendMessageHandler = async () => {
    try {
      const res = await axios.post(`/api/send-message`, {
        username,
        content,
      });
      if (res?.data?.success) {
        toast.success(res.data.message);
        setContent("");
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      console.error(error);
      toast.error(
        axiosError?.response?.data?.message || "Failed to send message"
      );
    }
  };

  const suggestMessageHandler = async () => {
    try {
      const res = await axios.post(`/api/suggest-messages`);
      if (res?.data?.success) {
        toast.success(res.data.message);
        setSuggestMessages(res.data.messages);
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      console.error(error);
      toast.error(
        axiosError?.response?.data?.message || "Failed to fetch suggested messages"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 md:px-10 py-8 flex flex-col items-center gap-8">
      {/* Chat Input Section */}
      <div className="w-full max-w-xl bg-white p-5 rounded-xl shadow-md flex items-center gap-3">
        <Input
          type="text"
          value={content}
          placeholder="Type your message..."
          onChange={(e) => setContent(e.target.value)}
          className="flex-1"
        />
        <Button onClick={sendMessageHandler} className="bg-blue-600 hover:bg-blue-700 text-white">
          Send
        </Button>
      </div>

      {/* Suggest Message Card */}
      <Card className="w-full max-w-md shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">Suggested Messages</CardTitle>
          <CardDescription className="text-sm text-gray-500">
            Click the button below to generate 3 random message suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {suggestMessages.length === 0 ? (
            <p className="text-gray-400 text-sm italic">No suggestions yet.</p>
          ) : (
            suggestMessages.map((sm:any, i) => (
              <li
                key={i}
                className="bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                {sm?.content}
              </li>
            ))
          )}
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            onClick={suggestMessageHandler}
            className="w-full text-white"
          >
            Suggest Messages
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default MessagePage;
