"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { KeyRound, ArrowRight, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { createPassword } from "@/store/slices/userSlice";
import { useAppDispatch } from "@/store/store";

export default function CreatePassword({
  resetPassword,
}: {
  resetPassword: boolean;
}) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password == "") {
      setError("Enter Password");
    } else if (password.length < 8) {
      setError("Password must be at least 8 characters");
    } else if (confirmPassword == "") {
      setError("Please enter confirm password");
    } else if (password !== confirmPassword) {
      setError("Passwords do not match");
    } else {
      dispatch(createPassword({ password }));
      return router.push("/login");
    }
  };

  return (
    <motion.div>
      <CardHeader className="space-y-2 login">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
            <KeyRound className="h-8 w-8 text-indigo-600" />
          </div>
        </div>
        <CardTitle className="text-center text-2xl font-bold">
          {resetPassword ? "Reset Password" : "Create Password"}
        </CardTitle>
        <CardDescription className="text-center">
          Set a strong password to secure your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form autoComplete="off" onSubmit={handleSubmit} className="space-y-8">
          <motion.div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block  text-sm font-medium">
                  Enter Password
                </label>
                <div className={`relative`}>
                  <Input
                  autoComplete="nope"
                    type={showPassword ? "text" : "password"}
                    className={`rounded-[8px]`}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={`Enter your password`}
                  />
                  <div onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <Eye
                        className={`absolute top-0 right-[10px] translate-y-1/2 cursor-pointer`}
                        color="#6366f1"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <EyeOff
                        className={`absolute top-0 right-[10px] translate-y-1/2 cursor-pointer`}
                        color="#6366f1"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">
                  Confirm Password
                </label>
                <div className={`relative`}>
                  <Input
                  autoComplete="nope"
                    type={showConfirmPassword ? "text" : "password"}
                    className={`rounded-[8px]`}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={`Enter your password`}
                  />
                  <div
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <Eye
                        className={`absolute top-0 right-[10px] translate-y-1/2 cursor-pointer `}
                        color="#6366f1"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <EyeOff
                        className={`absolute top-0 right-[10px] translate-y-1/2 cursor-pointer  `}
                        color="#6366f1"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <motion.p className="text-center text-sm text-red-600">
                {error}
              </motion.p>
            )}
          </motion.div>

          <Button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-4 py-2 font-medium text-white transition-all duration-200 group hover:from-indigo-500 hover:to-indigo-400"
          >
            Create Password
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 " />
          </Button>
          <div className="space-y-4">
            <div className="rounded-xl bg-indigo-50 p-4">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-800">
                <ShieldCheck className="h-4 w-4" />
                Password Requirements
              </h3>
              <ul className="text-sm text-indigo-700 space-y-1">
                <li>• Must be at least 8 characters</li>
                <li>• Use a mix of letters, numbers, and symbols</li>
                <li>• Avoid common words and sequences</li>
              </ul>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center">
        <p className="text-sm text-gray-500">
          Keep your password safe and don't share it with anyone
        </p>
      </CardFooter>
    </motion.div>
  );
}
