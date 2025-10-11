"use client";
import MessageCard from "@/components/MessageCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Message } from "@/model/user";
import { acceptMessageSchemaValidation } from "@/schemas/acceptMessageSchema";
import { ApiResponse } from "@/types/apiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { Loader2, RefreshCcw } from "lucide-react";
import { useSession } from "next-auth/react";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const Dashboard = () => {
  const [messages, setMessage] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [switchLoading, setSwitchLoading] = useState(false);

  const handelDeleteMessage = (messageId: string) => {
    setMessage(messages.filter((m) => m._id != messageId));
  };

  // console.log(messages)

  const { data: session } = useSession();
  const form = useForm({
    resolver: zodResolver(acceptMessageSchemaValidation),
  });

  const { register, watch, setValue } = form;
  const acceptMessages = watch("acceptMessages");
  const fetchAcceptMessage = useCallback(async () => {
    setSwitchLoading(true);
    try {
      const res = await axios.get("/api/accept-messages");
      setValue("acceptMessages", res.data?.isAcceptingMessages);
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast.error(
        axiosError?.response?.data?.message ||
          "Failed to featch Accept message settings"
      );
    } finally {
      setSwitchLoading(false);
    }
  }, [setValue]);

  const fetchMessage = useCallback(
    async (refresh: boolean = false) => {
      setLoading(true);
      setSwitchLoading(false);
      try {
        const res = await axios.get("/api/get-messages");
        if (res?.data?.success) {
          setMessage(res.data.messages || []);
        }
        if (refresh) toast.success("Showing Latest Messages");
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponse>;
        toast.error(
          axiosError?.response?.data?.message ||
            "Failed to featch message settings"
        );
      } finally {
        setLoading(false);
        setSwitchLoading(false);
      }
    },
    [setLoading, setMessage]
  );

  useEffect(() => {
    if (!session || !session.user) return;
    fetchMessage();
    fetchAcceptMessage();
  }, [session, setValue, fetchAcceptMessage, fetchMessage]);

  //handel switch change
  const handleSwitchChange = async () => {
    try {
      const res = await axios.post<ApiResponse>("/api/accept-messages", {
        acceptMessages: !acceptMessages,
      });
      if (res?.data?.success) {
        setValue("acceptMessages", !acceptMessages);
        toast.success(res?.data?.message);
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast.error(
        axiosError?.response?.data?.message ||
          "Failed to featch message settings"
      );
    }
  };

  const [profileURL, setProfileURL] = useState("");

  useEffect(() => {
    if (!session?.user) return;
    const url = `${window.location.protocol}//${window.location.host}/u/${session.user.username}`;
    setProfileURL(url);
  }, [session]);

  // console.log('aaaaaaaa',profileURL);

  const copyToClickBoard = () => {
    navigator.clipboard.writeText(profileURL);
    toast.success("Profile URL has been copied to clicpboard");
  };

  if (!session || !session.user) return <>Pelese Login</>;
  return (
    <div className="mt-10 md:px-8 lg:mx-auto bg-white rounded w-full max-w-6xl">
      <h1 className=" text-4xl font-bold mb-4">User Dashbosrd</h1>

      <div className="mb-4 my-8 mx-4  p-6">
        <h2 className=" text-lg font-semibold mb-2">Copy Your Uniqe Link</h2>
        <div className="flex items-center">
          <input
            type="text"
            disabled
            value={profileURL}
            className=" w-full p-2 mr-2 border rounded-2xl shadow-md"
          />
          <Button onClick={copyToClickBoard}>Copy</Button>
        </div>
      </div>
      <div className="mb-4 my-8 mx-4  p-6">
        <Switch
          {...register("acceptMessages")}
          checked={acceptMessages}
          onCheckedChange={handleSwitchChange}
          disabled={switchLoading}
        />
        <span className="ml-2 ">
          Accept Message:{acceptMessages ? "On" : "Off"}
        </span>
        <Separator />
        <Button
          className="mt-4"
          onClick={(e) => {
            e.preventDefault();
            fetchMessage(true);
          }}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCcw className="h-4 w-4" />
          )}
        </Button>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {messages?.length > 0 ? (
            messages.map((m, i) => (
              <MessageCard
                key={i}
                message={m}
                onMessageDelete={handelDeleteMessage}
              />
            ))
          ) : (
            <p>No Message To Display</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
