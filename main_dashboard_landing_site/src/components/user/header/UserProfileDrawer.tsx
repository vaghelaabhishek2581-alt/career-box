import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogOut,
  Settings,
  UserCircle,
  ChevronRight,
  Globe,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { signOut } from "@/lib/auth/session";
import React, { useEffect, useRef } from "react";
import { useAppSelector } from "@/store/store";
import { selectUser } from "@/store/slices/profileSlice";

type BusinessOption = {
  id: string;
  name: string;
  type: "institute" | "company" | "profession";
  slug: string;
  icon?: React.ReactNode;
};

interface UserProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UserProfileDrawer({
  isOpen,
  onClose,
}: UserProfileDrawerProps) {
  const router = useRouter();
  const drawerRef = useRef<HTMLDivElement>(null);
  const { profile, otherOrganizations } = useAppSelector(selectUser);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleMenuItemClick = (path: string) => {
    router.push(path);
    onClose();
  };

  const handleBusinessOptionClick = (option: any) => {
    handleMenuItemClick(
      `/organization/${option.profileInfo.publicUrl || option._id}`
    );
  };

  const handleAddNewBusiness = () => {
    onClose();
    router.push("/business/create");
  };

  const handleLogout = async () => {
    try {
      signOut();
      onClose();
      toast.success("Logged out successfully", {
        description: "You have been signed out of your account.",
      });
      router.push("/login");
    } catch (error) {
      toast.error("Logout failed", {
        description: "An error occurred while logging out. Please try again.",
      });
      // console.error("Logout error:", error)
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />
          <motion.div
            ref={drawerRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            className="absolute right-0 mt-2 mr-5 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
          >
            <div className="p-4 border-b border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden">
                  {profile?.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Profile"
                      className="contain"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                      <UserCircle className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {profile?.profileInformation?.basicProfile?.firstName}{" "}
                    {profile?.profileInformation?.basicProfile?.lastName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {profile?.userId?.email}
                  </p>
                </div>
              </div>
            </div>
            <div className="p-2">
              <button
                onClick={() => handleMenuItemClick("/user/profile")}
                className="w-full flex items-center space-x-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                <UserCircle className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <span className="flex-grow text-left text-sm text-gray-700 dark:text-gray-300">
                  View Profile
                </span>
                <ChevronRight className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </button>

              <button
                onClick={() => handleMenuItemClick("/user/settings")}
                className="w-full flex items-center space-x-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <span className="flex-grow text-left text-sm text-gray-700 dark:text-gray-300">
                  Settings
                </span>
                <ChevronRight className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </button>

              <div className="border-t border-gray-100 dark:border-gray-700 my-2" />
              {otherOrganizations ? (
                <div className="p-2">
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <span>Your Businesses</span>
                    <button
                      onClick={handleAddNewBusiness}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700 p-1 rounded-full transition-colors"
                    >
                      <Plus className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </button>
                  </div>

                  {otherOrganizations.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleBusinessOptionClick(option)}
                      className="w-full flex items-center space-x-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <div className="relative flex items-center justify-center w-8 h-8 rounded-[6px] overflow-hidden bg-gray-100">
                        {option.profileImage ? (
                          <div className="w-full h-full flex items-center justify-center">
                            <img
                              src={option.profileImage}
                              alt="Profile"
                              className="contain"
                            />
                          </div>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Globe className="w-4 h-4 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <span className="flex-grow text-left text-sm text-gray-700 dark:text-gray-300">
                        {option.profileInfo.organizationName}
                      </span>
                      <ChevronRight className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                    </button>
                  ))}
                </div>
              ) : (
                <></>
              )}

              <div className="border-t border-gray-100 dark:border-gray-700 my-2" />

              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span className="flex-grow text-left text-sm">Logout</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
