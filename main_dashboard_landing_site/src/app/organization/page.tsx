"use client";
import { useRouter } from "next/navigation";
import React, { useLayoutEffect } from "react";

const page = () => {
  const router = useRouter();
  useLayoutEffect(() => {
    router.push("/user/explore");
  }, []);
  return <div></div>;
};

export default page;
