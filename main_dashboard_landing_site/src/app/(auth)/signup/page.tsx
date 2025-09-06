"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PhoneInput } from "@/components/ui/phone-input";
import {
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAppDispatch } from "@/store/store";
import { userSignup } from "@/store/slices/userSlice";
import VerifyOTP from "../../../components/Authmodels/VerifyOTP";
import CreatePassword from "../../../components/Authmodels/CreatePassword";

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });
  const [error, setError] = useState("");
  const params = useSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.firstName || !formData.lastName) {
      setError("First name and last name are required");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phoneNumber)) {
      setError("Please enter a valid phone number");
      return;
    }

    if (
      !/[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/.test(
        formData.email
      )
    ) {
      setError("Please enter a valid Email");
      return;
    }

    const result = await dispatch(
      userSignup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        // phoneNumber: formData.phoneNumber,
      })
    );

    if (result.meta.requestStatus === "fulfilled") {
      router.push(
        `/signup?state=verify-otp&email=${formData.email}&phoneNumber=${formData.phoneNumber}`
      );
    }
  };

  return (
    <>
      {params.get("state") === "verify-otp" ? (
        <VerifyOTP
          email={params.get("email") || formData.email}
          phoneNumber={params.get("phoneNumber") || formData.phoneNumber}
          method="email" // or "phone" if needed
          isForgot={false}
        />
      ) : params.get("state") === "create-password" ? (
        <CreatePassword resetPassword={false} />
      ) : (
        <motion.div>
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl font-bold">
              Create an account
            </CardTitle>
            <CardDescription>
              Join CareerBox to start your professional journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              autoComplete="off"
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        firstName: e.target.value,
                      }))
                    }
                    placeholder="Enter your first name"
                    className="w-full rounded-[8px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        lastName: e.target.value,
                      }))
                    }
                    placeholder="Enter your last name"
                    className="w-full rounded-[8px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="Enter your email"
                    autoComplete="nope"
                    className="w-full rounded-[8px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <PhoneInput
                    value={formData.phoneNumber}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, phoneNumber: value }))
                    }
                    className="rounded-xl"
                  />
                </div>
              </div>

              {error && (
                <motion.p className="text-sm text-red-600">{error}</motion.p>
              )}

              <Button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-4 py-2 font-medium text-white transition-all duration-200 group hover:from-indigo-500 hover:to-indigo-400"
              >
                Create Account
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-indigo-600 transition-colors hover:text-indigo-700"
              >
                Sign in
              </Link>
            </p>
          </CardFooter>
        </motion.div>
      )}
    </>
  );
}
