"use client";
import { motion } from "framer-motion";
import {
  MapPin,
  Home,
  Briefcase,
  Plus,
  Edit,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageHeading } from "@/components/settings/page-heading";
import settings from "@/scss/settings.module.scss";

export default function AddressesPage() {
  return (
      <motion.div className={settings.accountSettings}>
        <div className={settings.pageHeading}>
          <PageHeading
              required={true}
              req={true}
              path=""
              title="Address Management"
              icon={MapPin}
              description="Manage your personal and professional addresses"
              iconColor={settings.iconColorBlue}
              mainTitleStyle={`text-blue-700 ${settings.mainTitleStyle}`}
              backIconStyle={settings.iconColorBlue}
          ></PageHeading>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Personal Address */}
        <Card className="rounded-[16px] bg-white shadow-lg dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Home className="mr-3 text-blue-600" />
              Personal Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-medium">123 Main Street</span>
                  <span className="text-sm text-gray-600">
                    Apartment 4B, New York, NY 10001
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="mr-2 h-4 w-4" /> Remove
                  </Button>
                </div>
              </div>
              <div className="mt-4">
                <Button variant="secondary" className="w-full">
                  <Plus className="mr-2 h-4 w-4" /> Add Personal Address
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Professional Address */}
        <Card className="rounded-[16px] bg-white shadow-lg dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="mr-3 text-orange-600" />
              Professional Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-medium">Tech Innovations Inc.</span>
                  <span className="text-sm text-gray-600">
                    456 Business Park, Suite 200, San Francisco, CA 94105
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="mr-2 h-4 w-4" /> Remove
                  </Button>
                </div>
              </div>
              <div className="mt-4">
                <Button variant="secondary" className="w-full">
                  <Plus className="mr-2 h-4 w-4" /> Add Professional Address
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      {/* Address Preferences */}
      <motion.div
        className="mt-8 rounded-[16px] bg-gradient-to-r from-blue-50 to-purple-50 p-6 shadow-lg dark:from-gray-900 dark:to-gray-800"
      >
        <div className="mb-4 flex items-center">
          <MapPin className="mr-3 text-red-600" />
          <h2 className="text-2xl font-medium text-gray-800 dark:text-white">
            Address Preferences
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300">
              Show Address on Profile
            </span>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300">
              Use Professional Address for Correspondence
            </span>
            <Switch />
          </div>
          <div className="mt-4">
            <Button variant="outline" className="w-full">
              Manage Address Privacy
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
