"use client";
import React from "react";
import { Provider } from "react-redux";
import store from "@/store/store";
import { Toaster } from "react-hot-toast";

const Initializer = () => {
  return null;
};
const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <Initializer />
      <Toaster />
      {children}
    </Provider>
  );
};

export default StoreProvider;
