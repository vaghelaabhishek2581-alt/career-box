/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { PhoneInput } from "@/components/ui/phone-input";
import { motion } from "framer-motion";
import { Key, ArrowRight, Phone, Mail } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useAppDispatch } from "@/store/store";
import { sendOtp } from "@/store/slices/userSlice";
export default function ForgotPassword() {
  const [formData, setFormData] = useState<any>({
    email: "",
    phoneNumber: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const [signInMethod, setSignInMethod] = useState<"phone" | "email">("phone");
  const dispatch = useAppDispatch();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      if (
        !/^[0-9]{10}$/.test(formData.phoneNumber) &&
        signInMethod === "phone"
      ) {
        setError("Please enter a valid phone number");
        return;
      } else if (
        signInMethod === "email" &&
        !/[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/.test(
          formData.email
        )
      ) {
        setError("Please enter a valid email address");
        return;
      }
      // console.log(
      //   `/login?state=verify-otp&${signInMethod}=${formData[signInMethod]}`
      // );
      // Add API call here to send reset PIN OTP
      let result;
      if (signInMethod === "phone") {
        result = await dispatch(sendOtp({ phoneNumber: formData.phoneNumber }));
      } else {
        result = await dispatch(sendOtp({ email: formData.email }));
      }
      if (result.meta.requestStatus === "fulfilled") {
        router.push(
          `/login?state=verify-otp&${signInMethod}=${formData[signInMethod]}`
        );
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <motion.div>
        <CardHeader className="space-y-2">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
              <Key className="h-8 w-8 text-indigo-600" />
            </div>
          </div>
          <CardTitle className="text-center text-2xl font-bold">
            Reset Password
          </CardTitle>
          <CardDescription className="text-center">
            Enter your phone number to reset your password
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            autoComplete="off"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <motion.div className="space-y-4">
              <div className="flex gap-2 rounded-full bg-gray-100 p-1">
                <button
                  type="button"
                  onClick={() => setSignInMethod("phone")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    signInMethod === "phone"
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Phone className="h-4 w-4" />
                  Phone
                </button>
                <button
                  type="button"
                  onClick={() => setSignInMethod("email")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    signInMethod === "email"
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  Email
                </button>
              </div>
              <div className="space-y-2">
                <Label htmlFor={signInMethod}>
                  {" "}
                  {signInMethod === "phone" ? "Phone Number" : "Email Address"}
                </Label>
                <div className="relative">
                  {signInMethod === "phone" ? (
                    <>
                      {" "}
                      <PhoneInput
                        value={formData.phoneNumber}
                        onChange={(value) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            phoneNumber: value,
                          }))
                        }
                        className="rounded-xl"
                      />
                    </>
                  ) : (
                    <>
                      <Input
                        autoComplete="nope"
                        id={signInMethod}
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="Enter your email"
                        className="w-full rounded-[8px]"
                      />
                    </>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-sm text-blue-700">
                  We&#39;ll send a verification code to your {signInMethod} to
                  help you reset your PIN.
                </p>
              </div>
            </motion.div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-4 py-2 font-medium text-white transition-all duration-200 group hover:from-indigo-500 hover:to-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : (
                <>
                  Send Reset Code
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-gray-500">
            Remember your PIN?{" "}
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="font-medium text-indigo-600 transition-colors hover:text-indigo-700"
            >
              Back to Login
            </button>
          </p>
        </CardFooter>
      </motion.div>
    </>
  );
}
