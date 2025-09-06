"use client";
import { motion } from "framer-motion";
import {
  CreditCard,
  Wallet,
  DollarSign,
  Clock,
  Shield,
  RefreshCw,
  Star,
  CheckCircle,
  Trophy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageHeading } from "@/components/settings/page-heading";
import settings from "@/scss/settings.module.scss";

export default function PaymentsPage() {
  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={false}
            req={true}
            path=""
            title="Payment Settings"
            icon={DollarSign}
            description="Manage your billing, subscriptions, and payment methods"
            iconColor={settings.iconColorBlue}
            mainTitleStyle={`text-blue-700 ${settings.mainTitleStyle}`}
            backIconStyle={settings.iconColorBlue}
        ></PageHeading>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Payment Methods */}
        <Card className="rounded-[16px] bg-white shadow-lg dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="mr-3 text-blue-600" />
              Payment Methods
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Wallet className="mr-3 text-purple-600" />
                  <span>Visa ****1234</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">Edit</Button>
                  <Button variant="destructive" size="sm">Remove</Button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CreditCard className="mr-3 text-indigo-600" />
                  <span>Mastercard ****5678</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">Edit</Button>
                  <Button variant="destructive" size="sm">Remove</Button>
                </div>
              </div>
              <div className="mt-4">
                <Button className="w-full" variant="secondary">
                  + Add Payment Method
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Billing & Subscriptions */}
        <Card className="rounded-[16px] bg-white shadow-lg dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="mr-3 text-orange-600" />
              Billing & Subscriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <RefreshCw className="mr-3 text-green-600" />
                  <span>Premium Subscription</span>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Active until Feb 2025
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Auto-Renewal</span>
                <Switch />
              </div>
              <div className="mt-4">
                <Button className="w-full" variant="secondary">
                  Manage Subscription
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      {/* Upgrade to Premium Section */}
      <motion.div className="relative mt-8 overflow-hidden rounded-[16px] bg-gradient-to-r from-purple-100 to-blue-100 p-6 shadow-lg dark:from-purple-900 dark:to-blue-900">
        <div className="absolute top-0 right-0 opacity-20">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="200"
            height="200"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-purple-500 dark:text-blue-300"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </div>
        <div className="relative z-10">
          <div className="mb-4 flex items-center">
            <Star className="mr-3 text-yellow-500" size={28} />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Upgrade to Premium
            </h2>
          </div>
          <div className="grid items-center gap-4 md:grid-cols-2">
            <div>
              <p className="mb-4 text-gray-700 dark:text-gray-300">
                Unlock exclusive features, advanced networking tools, and priority support
                to supercharge your professional journey.
              </p>
              <ul className="mb-4 text-sm text-gray-600 space-y-2 dark:text-gray-400">
                <li className="flex items-center">
                  <CheckCircle className="mr-2 text-green-500" size={16} />
                  Unlimited profile views
                </li>
                <li className="flex items-center">
                  <CheckCircle className="mr-2 text-green-500" size={16} />
                  Advanced analytics
                </li>
                <li className="flex items-center">
                  <CheckCircle className="mr-2 text-green-500" size={16} />
                  Priority job recommendations
                </li>
              </ul>
              <Button
                variant="default"
                size="lg"
                className="
                  bg-gradient-to-r 
                  from-purple-600 
                  to-blue-600 
                  hover:from-purple-700 
                  hover:to-blue-700 
                  text-white 
                  shadow-lg 
                  hover:shadow-xl 
                  transition-all
                "
              >
                Go Premium
              </Button>
            </div>
            <div className="hidden justify-center md:flex">
              <motion.div

              >
                <Trophy
                  size={200}
                  className="text-purple-300 opacity-50 dark:text-blue-300"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Privacy & Security */}
      <motion.div
        className="mt-8 rounded-[16px] bg-gradient-to-r from-blue-50 to-purple-50 p-6 shadow-lg dark:from-gray-900 dark:to-gray-800"
      >
        <div className="mb-4 flex items-center">
          <Shield className="mr-3 text-red-600" />
          <h2 className="text-2xl font-medium text-gray-800 dark:text-white">
            Privacy & Security
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300">
              Save Payment Information
            </span>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300">
              Two-Factor Authentication for Payments
            </span>
            <Switch />
          </div>
          <div className="mt-4">
            <Button variant="outline" className="w-full">
              View Payment History
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
