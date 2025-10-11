"use client";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { useDebounceCallback } from "usehooks-ts";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signUpSchemaValidation } from "@/schemas/signUpSchema";
import axios, { AxiosError } from "axios";
import { ApiResponse } from "@/types/apiResponse";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import Link from "next/link";

const Page = () => {
  const [username, setUsername] = useState("");
  const [usernameMessage, setUsernameMessage] = useState("");
  const [isChaeckingUserName, setIsCheckingUserName] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const debounced = useDebounceCallback(setUsername, 500);
  const router = useRouter();

  //zod implementaion
  const form = useForm({
    resolver: zodResolver(signUpSchemaValidation),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    const checkusername = async () => {
      if (username) {
        setIsCheckingUserName(true);
        setUsernameMessage("");
        try {
          const res = await axios.get(
            `/api/check-username-unique/?username=${username}`,
            { withCredentials: true }
          );

          if (res?.data?.success) {
            // toast.success(res?.data?.message);
            setUsernameMessage(res.data.message);
          }
        } catch (error) {
          const axiosError = error as AxiosError<ApiResponse>;
          console.error(error);
          setUsernameMessage(
            axiosError?.response?.data?.message || "check user name error"
          );
        } finally {
          setIsCheckingUserName(false);
        }
      }
    };

    checkusername();
  }, [username]);

  const onSubmit = async (data: z.infer<typeof signUpSchemaValidation>) => {
    setIsSubmitting(true);
    try {
      const res = await axios.post("/api/sign-up", data);
      if (res.data.success) {
        toast.success(res.data.message);
      }
      router.replace(`/verify/${username}`);
    } catch (error) {
      console.error(error);
      const axiosError = error as AxiosError<ApiResponse>;
      console.error(error);
      toast.error(axiosError?.response?.data?.message || "signup faield");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className=" text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Mystery Message
          </h1>
          <p className="mb-4">Sign Up to start your anonymous adventure</p>
        </div>
        <div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>UserName</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Enter Your Name"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          debounced(e.target.value);
                        }}
                        className="mb-2"
                      />
                    </FormControl>
                    {isChaeckingUserName && (
                      <Loader2 className=" animate-spin mx-auto" />
                    )}
                    <p
                      className={`text-sm ${usernameMessage === "Username is available" ? " text-green-500" : "text-red-500"}`}
                    >
                      {usernameMessage}
                    </p>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Enter Your email"
                        {...field}
                        className="mb-2"
                      />
                    </FormControl>
                    <FormMessage></FormMessage>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Enter Your password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage></FormMessage>
                  </FormItem>
                )}
              />
              <Button className="mt-3" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className=" animate-spin mx-auto" />
                ) : (
                  <> Signup</>
                )}
              </Button>
            </form>
          </Form>
          <div className=" text-center mt-4">
            <p>
              Already a member?{" "}
              <Link
                className=" text-blue-600 hover:text-blue-800"
                href={"/sign-in"}
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
