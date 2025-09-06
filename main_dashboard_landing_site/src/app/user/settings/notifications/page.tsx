"use client";
import { motion } from "framer-motion";
import {
  Bell,
  Mail,
  Smartphone,
  MessageCircle,
  Globe,
  Shield, Lock, ImageOff
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeading } from "@/components/settings/page-heading";
import settings from "@/scss/settings.module.scss";
import cards from "@/scss/cards.module.scss";
import { LibraryBig } from 'lucide-react';
import { Megaphone } from 'lucide-react';
import { BellDot } from 'lucide-react';

const privacyPolicy = [
  {
    title:"Privacy Controls",
    icon:Shield,
    noImg: ImageOff,
    content:[
      {
        title:"Limit Notification Frequency",
        switch: true
      },
      {
        title:"Hide Sensitive Notification Details",
        switch: true
      }
    ]
  }
]
const privacyData = [
  {
    title:"Communication Channels",
    icon:Globe,
    noImg: ImageOff,
    content:[
      {
        title:"Email Notifications",
        icon:Mail,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"Push Notifications",
        icon:Smartphone,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"In-App Notifications",
        icon:MessageCircle,
        noImg: ImageOff,
        switch: true
      }
    ]
  },
  {
    title:"Alert Settings",
    icon:Shield,
    noImg: ImageOff,
    content:[
      {
        title:"New Connection Requests",
        icon:Lock,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"Job Recommendations",
        icon:LibraryBig,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"Profile View Alerts",
        icon:Megaphone,
        noImg: ImageOff,
        switch: true
      },
      {
        title:"Message Notifications",
        icon:BellDot,
        noImg: ImageOff,
        switch: true
      }
    ]
  },
]
export default function NotificationsPage() {
  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={false}
            req={true}
            path=""
            title="Notification Preferences"
            icon={Bell}
            description="Customize how and when you receive updates from CareerBox"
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
                    { section.icon ?  <section.icon className={cards.icon} size={24}/> : <section.noImg className={cards.icon} size={24}/>}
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
                </CardContent>
              </Card>
          ))
        }
      </div>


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
                  </div>
                </div>
            ))
          }
        </motion.div>
      </div>
      {/* Privacy Controls */}
    </motion.div>
  );
}
