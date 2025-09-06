"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  Globe,
  User,
  Database,
  FileText, ImageOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageHeading } from "@/components/settings/page-heading";
import settings from "@/scss/settings.module.scss";
import cards from "@/scss/cards.module.scss";

const privacyData = [
  {
    title:"Profile Visibility",
    icon:Eye,
    noImg: ImageOff,
    content:[
      {
        title:"Public Profile",
        icon:Globe,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"Show Connection Count",
        icon:User,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"Hide Online Status",
        icon:EyeOff,
        noImg: ImageOff,
        switch: true
      }
    ]
  },
  {
    title:"Data Management",
    icon:Database,
    noImg: ImageOff,
    content:[
      {
        title:"Data Encryption",
        icon:Lock,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"Activity Logging",
        icon:FileText,
        noImg: ImageOff,
        switch: true
      }
    ]
  },
]

const privacyPolicy = [
  {
    title:"Advanced Privacy Controls",
    icon:Shield,
    noImg: ImageOff,
    content:[
      {
        title:"Third-Party Data Sharing",
        switch: true
      },
      {
        title:"Personalized Ads Consent",
        switch: true
      }
    ]
  }
]


export default function PrivacyPage() {
  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={true}
            req={true}
            path=""
            title="Privacy & Data Controls"
            icon={Shield}
            description="Manage your data, visibility, and personal information"
            iconColor={settings.iconColorBlue}
            mainTitleStyle={`text-blue-700 ${settings.mainTitleStyle}`}
            backIconStyle={settings.iconColorBlue}
        ></PageHeading>
      </div>

      <div className={`${cards.cardContainer} md:grid-cols-2 xl:grid-cols-2 gap-[30px]`}>
        {
          privacyData.map((section, i) => (
              <Card className={cards.cardBlock} key={i}>
                <CardHeader>
                  <CardTitle className={cards.cardHeader}>
                    {section.icon ? <section.icon className={cards.icon} size={24}/> : <section.noImg className={cards.icon} size={24}/>}
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className={cards.cardContent}>
                  <div className={cards.in}>
                    {
                      section.content.map((link, i) => (
                          <div className={cards.inBlock} key={i}>
                            {link.switch &&
                                <div className={cards.btnBlock}>
                                  <div className={cards.btnOpt}>
                                    {link.icon ? <link.icon className={cards.iconBtn} size={20}/> : <link.noImg className={cards.iconBtn} size={20}/>}
                                    <span className={cards.btnText}>{link.title}</span>
                                  </div>
                                  <Switch size="3" variant="soft" color="indigo" radius="none" />
                                </div>
                            }
                          </div>
                      ))
                    }
                  </div>
                  { i === 1 &&
                    <div className={`mx-[20px]`}>
                      <Button variant="secondary" className="w-full">
                        Download Personal Data
                      </Button>
                    </div>
                  }

                </CardContent>
              </Card>
          ))
        }
      </div>

      {/* Advanced Privacy Controls */}

      <div className={cards.cardContainer}>
        <motion.div
            className={cards.lightGreenContainer}
        >
          {
            privacyPolicy.map((section, i) => (
                <div className={cards.blockContent} key={i}>
                  <div className={cards.blockHeader}>
                    <div className={cards.blockInner}>
                      {section.icon ? <section.icon className="mr-3 text-emerald-600"/> : <section.noImg className="mr-3 text-emerald-600"/>}
                      <h2>
                        {section.title}
                      </h2>
                    </div>
                  </div>
                  <div className={cards.blockContainer}>
                    {
                      section.content.map((item, i ) => (
                         item.switch && <div className="flex items-center justify-between" key={i}>
                            {item.title}
                            <Switch />
                          </div>
                      ))
                    }
                    <div className="mt-4">
                      <Button variant="success" className="w-full">
                        Manage Data Preferences
                      </Button>
                    </div>
                  </div>
                </div>
            ))
          }
        </motion.div>
      </div>



      {/* Privacy Policy & Terms */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          By using CareerBox, you agree to our{" "}
          <a href="/privacy" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="/terms" className="text-blue-600 hover:underline">
            Terms of Service
          </a>
        </p>
      </div>
    </motion.div>
  );
}
