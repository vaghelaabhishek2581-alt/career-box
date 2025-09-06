"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Logo from "./header/Logo";
import SearchBar from "./header/SearchBar";
import NavbarItems from "./header/NavbarItems";
import NavbarMenu from "./header/NavbarMenu";
import UserProfileAvatar from "./header/UserProfileAvatar";
import UserProfileDrawer from "./header/UserProfileDrawer";

export default function UserHeader() {
  const [searchDrawerOpen, setSearchDrawerOpen] = useState(false);
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const [messageCount, setMessageCount] = useState(3);
  const [notificationCount, setNotificationCount] = useState(5);
  const router = useRouter();

  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileDrawerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (query: string) => {
    router.push(`/user/search?q=${encodeURIComponent(query)}`);
  };

  const toggleProfileDrawer = () => {
    setProfileDrawerOpen(!profileDrawerOpen);
    setSearchDrawerOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white ">
      <div className="mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Mobile Navigation Menu */}
          <div className="lg:hidden">
            <NavbarMenu
              messageCount={messageCount}
              notificationCount={notificationCount}
            />
          </div>

          {/* Logo - Hidden on Mobile */}
          <div className="hidden lg:block">
            <Logo />
          </div>

          {/* Search Bar - Flexible width */}
          <div className="flex-1 max-w-2xl">
            <SearchBar />
          </div>

          {/* Desktop Navigation Items - Hidden on Mobile */}
          <div className="hidden lg:block">
            <NavbarItems
              messageCount={messageCount}
              notificationCount={notificationCount}
            />
          </div>

          {/* Profile Avatar and Drawer */}
          <div ref={profileRef} className="relative">
            <UserProfileAvatar
              onClick={toggleProfileDrawer}
              isOpen={profileDrawerOpen}
            />
            <UserProfileDrawer
              isOpen={profileDrawerOpen}
              onClose={() => setProfileDrawerOpen(false)}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
