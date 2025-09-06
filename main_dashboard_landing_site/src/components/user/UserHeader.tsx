"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Logo from "./header/Logo";
import SearchBar from "./header/SearchBar";
import NavbarItems from "./header/NavbarItems";
import NavbarMenu from "./header/NavbarMenu";
import UserProfileAvatar from "./header/UserProfileAvatar";
import UserProfileDrawer from "./header/UserProfileDrawer";
import ClientOnly from "@/components/common/ClientOnly";

export default function UserHeader() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollTop = useRef(0);
  const [isVisible, setIsVisible] = useState(true);
  const [messageCount, setMessageCount] = useState(3);
  const [notificationCount, setNotificationCount] = useState(5);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const st = window.scrollY;
      setIsVisible(st < lastScrollTop.current || st < 10);
      setIsScrolled(st > 20);
      lastScrollTop.current = st;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ClientOnly>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-gray-100
          ${isVisible ? "translate-y-0" : "-translate-y-full"}
          ${
            isScrolled
              ? "bg-white backdrop-blur-lg shadow-sm"
              : "bg-white/80 backdrop-blur-lg shadow-sm"
          }
        `}
      >
        <div className="max-w-8xl mx-auto">
          <div className="flex items-center justify-between gap-8 px-6 py-4">
            <Logo />
            <div className="flex-1 hidden lg:block max-w-xl">
              <SearchBar />
            </div>
            <div className="hidden lg:flex items-center gap-6">
              <NavbarItems
                messageCount={messageCount}
                notificationCount={notificationCount}
              />
              <UserProfileAvatar
                onClick={() => setIsDrawerOpen(true)}
                isOpen={isDrawerOpen}
              />
            </div>
            <div className="lg:hidden">
              <NavbarMenu
                messageCount={messageCount}
                notificationCount={notificationCount}
              />
            </div>
          </div>
        </div>
        <UserProfileDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
        />
      </header>
    </ClientOnly>
  );
}
