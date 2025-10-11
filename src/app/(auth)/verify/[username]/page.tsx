"use client";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifySchemaValidation } from "@/schemas/verifySchema";
import { z } from "zod";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { ApiResponse } from "@/types/apiResponse";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export default function Verify() {
  const params = useParams();
  const username = params.username;
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof verifySchemaValidation>>({
    resolver: zodResolver(verifySchemaValidation),
    defaultValues: {
      code: "", 
    },
  });

  const onSubmit = async (data: z.infer<typeof verifySchemaValidation>) => {
    setIsSubmitting(true);
    try {
      const res = await axios.post("/api/verify-code", {
        username,
        code: data.code,
      });

      if (res?.data?.success) {
        toast.success(res.data?.message);
        router.replace("/sign-in");
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      console.error(error);
      toast.error(axiosError?.response?.data?.message || "verify code error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
          <div className="text-center">
            <h1 className=" text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
              Verify Your Account
            </h1>
            <p className="mb-4">
              Enter the verification code send to your email
            </p>
          </div>
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>OTP</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter Your OTP"
                          {...field}
                          className="mb-2"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button className="mt-3" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className=" animate-spin mx-auto" />
                  ) : (
                    <> Verify</>
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
