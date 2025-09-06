"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { PhoneInput } from "@/components/ui/phone-input";
import { Phone, Mail, Eye, EyeOff } from "lucide-react";
import { useAppDispatch } from "@/store/store";
import { userSignin } from "@/store/slices/userSlice";
import ForgotPassword from "@/components/Authmodels/ForgotPassword";
import VerifyOTP from "@/components/Authmodels/VerifyOTP";
import CreatePassword from "@/components/Authmodels/CreatePassword";
import BusinessDropdown from "@/components/BusinessDropdown/BusinessDropdown";
import { getOrganizationList } from "@/store/slices/organizationSlice";
import Cookies from "js-cookie";

export default function Login() {
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("email");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const params = useSearchParams();
  const [showBusinessDropDown, setShowBusinessDropDown] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(
      userSignin({
        identifier: loginMethod === "phone" ? phoneNumber : email,
        password,
      })
    );
    if (result.meta.requestStatus === "fulfilled") {
      if (Cookies.get("organizationId")) {
        router.push("/");
      } else {
        dispatch(getOrganizationList());
        setShowBusinessDropDown(true);
      }
    } else {
      // Handle sign-in failure (e.g., show an error message)
      // console.error("Sign-in failed");
    }
  };

  return (
    <>
      {params.get("state") === "forgot-pin" ? (
        <ForgotPassword />
      ) : params.get("state") === "verify-otp" ? (
        <VerifyOTP
          email={params.get("email") || ""}
          phoneNumber={params.get("phoneNumber") || ""}
          method={loginMethod}
          isForgot={true}
        />
      ) : params.get("state") === "reset-password" ? (
        <CreatePassword resetPassword={true} />
      ) : showBusinessDropDown ? (
        <BusinessDropdown />
      ) : (
        <div>
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
            <CardDescription>Sign in to your CareerBox account</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              autoComplete="off"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="space-y-6">
                <div className="flex gap-2 rounded-full bg-gray-100 p-1">
                  <button
                    type="button"
                    onClick={() => setLoginMethod("phone")}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                      loginMethod === "phone"
                        ? "bg-white text-indigo-600"
                        : "text-gray-600"
                    }`}
                  >
                    <Phone className="h-4 w-4" />
                    Phone
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod("email")}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                      loginMethod === "email"
                        ? "bg-white text-indigo-600"
                        : "text-gray-600"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor={loginMethod}>
                      {loginMethod === "phone"
                        ? "Phone Number"
                        : "Email Address"}
                    </Label>
                    {loginMethod === "phone" ? (
                      <PhoneInput
                        id={loginMethod}
                        value={phoneNumber}
                        onChange={setPhoneNumber}
                        className="w-full rounded-[16px]"
                      />
                    ) : (
                      <Input
                        autoComplete="nope"
                        type="email"
                        id={loginMethod}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full rounded-[8px]"
                      />
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input
                          autoComplete="nope"
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="rounded-[8px]"
                          placeholder="Enter your password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-2 top-1/2 -translate-y-1/2"
                        >
                          {showPassword ? (
                            <Eye className="h-4 w-4" color="#6366f1" />
                          ) : (
                            <EyeOff className="h-4 w-4" color="#6366f1" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-end text-sm me-1">
                      <Link
                        href="/login?state=forgot-pin"
                        className="font-medium text-indigo-600 transition-colors hover:text-indigo-700"
                      >
                        Forgot password?
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full rounded-[16px] bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500"
              >
                Continue
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-medium text-indigo-600 hover:text-indigo-700"
              >
                Sign up
              </Link>
            </p>
          </CardFooter>
        </div>
      )}
    </>
  );
}
