"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { PinInput } from "@/components/ui/pin-input";
import { motion } from "framer-motion";
import { ArrowRight, Shield } from "lucide-react";
import { useAppDispatch } from "@/store/store";
import { confirmOtp, sendOtp, userSignup } from "@/store/slices/userSlice";
export default function VerifyOTP({
  email,
  phoneNumber,
  method,
  isForgot,
}: {
  email: string;
  phoneNumber: string;
  method: string;
  isForgot: boolean;
}) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const params = useSearchParams();

  const router = useRouter();
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    if (method === "phone") {
      dispatch(confirmOtp({ identifier: phoneNumber, otp: otp }));
      if (isForgot) {
        router.push(`/login?state=reset-password&phoneNumber=${phoneNumber}`);
      } else {
        router.push(`/signup?state=create-password&phoneNumber=${phoneNumber}`);
      }
    } else {
      const result = await dispatch(
        confirmOtp({ identifier: email, otp: otp })
      );
      if (result.meta.requestStatus === "fulfilled") {
        if (isForgot) {
          router.push(`/login?state=reset-password&email=${email}`);
        } else {
          router.push(`/signup?state=create-password&email=${email}`);
        }
      }
    }
  };

  const handleResendOTP = async (e: React.FormEvent) => {
    setTimeLeft(30);
    e.preventDefault();
    setError("");
    if (!/^[0-9]{10}$/.test(phoneNumber) && method === "phone") {
      setError("Please enter a valid phone number");
      return;
    } else if (
      method === "email" &&
      !/[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/.test(
        email
      )
    ) {
      setError("Please enter a valid Email");
      return;
    }

    let result;
    if (isForgot) {
      result = await dispatch(sendOtp({ email: email }));
    } else {
      result = await dispatch(userSignup({ email: email }));
    }

    if (result.meta.requestStatus === "fulfilled") {
      if (method === "phone") {
        router.push(`/signup?state=verify-otp&phoneNumber=${phoneNumber}`);
      } else {
        router.push(`/signup?state=verify-otp&email=${email}`);
      }
    }
  };

  return (
    <>
      <motion.div>
        <CardHeader className="space-y-2">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
              <Shield className="h-8 w-8 text-indigo-600" />
            </div>
          </div>
          <CardTitle className="text-center text-2xl font-bold">
            Verify OTP
          </CardTitle>
          <CardDescription className="text-center">
            We&#39;ve sent a verification code to your phone number
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form autoComplete="off" onSubmit={handleSubmit} className="space-y-6">
            <motion.div className="space-y-4">
              <div className="flex justify-center">
                <PinInput
                  value={otp}
                  onChange={setOtp}
                  length={6}
                  className="gap-2"
                  inputClassName="rounded-xl"
                />
              </div>

              {error && (
                <motion.p className="text-center text-sm text-red-600">
                  {error}
                </motion.p>
              )}

              <div className="text-center">
                <p className="mb-2 text-sm text-gray-500">
                  Didn&apos;t receive the code?
                </p>
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={timeLeft > 0}
                  className={`text-sm font-medium ${
                    timeLeft > 0
                      ? "text-gray-400"
                      : "text-indigo-600 hover:text-indigo-700"
                  } transition-colors rounded-xl`}
                >
                  {timeLeft > 0 ? `Resend OTP in ${timeLeft}s` : "Resend OTP"}
                </button>
              </div>
            </motion.div>

            <Button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-4 py-2 font-medium text-white transition-all duration-200 group hover:from-indigo-500 hover:to-indigo-400"
            >
              Verify & Continue
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-gray-500">
            Having trouble? Please contact our support
          </p>
        </CardFooter>
      </motion.div>
    </>
  );
}
