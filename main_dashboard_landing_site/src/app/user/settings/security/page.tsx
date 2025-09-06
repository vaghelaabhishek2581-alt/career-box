"use client";

import { motion } from "framer-motion";
import {
  Lock,
  KeyRound,
  ShieldCheck,
  Smartphone,
  Key,
  UserCheck,
  Activity, ImageOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageHeading } from "@/components/settings/page-heading";
import settings from "@/scss/settings.module.scss";
import cards from "@/scss/cards.module.scss";
import Link from "next/link";
import { TriangleAlert } from 'lucide-react';

const security = [
  {
    title: "Authentication",
    icon: Lock,
    noImg: ImageOff,
    description: "Manage your profile and personal details",
    links: [
      { name: "Two-Factor Authentication",  noImg: ImageOff, link: false, btnName: "", switch: true, href: "/user/settings/account/languages", icon: KeyRound },
      { name: "Authenticator App", noImg: ImageOff, link: false, btnName: "Configure", switch: false, href: "", icon: Smartphone },
    ]
  },
  {
    title: "Access Management",
    icon: UserCheck,
    noImg: ImageOff,
    description: "Manage your profile and personal details",
    links: [
      { name: "Active Sessions",noImg: ImageOff, link: false, btnName: "View All", switch: false, href: "/user/settings/account/deactivate", icon: Activity },
      { name: "Authorized Applications",noImg: ImageOff, link: false, btnName: "Manage", switch: false, href: "/user/settings/account/delete", icon: Key },
    ]
  }
]

const privacyPolicy = [
  {
    title:"Advanced Security",
    icon:TriangleAlert,
    noImg: ImageOff,
    content:[
      {
        title:"Login Alerts",
        switch: true
      },
      {
        title:"Suspicious Activity Monitoring",
        switch: true
      }
    ]
  }
]
export default function SecurityPage() {
  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={false}
            req={true}
            title="Account Security"
            icon={ShieldCheck}
            description="Protect your account and manage access"
            iconColor={settings.iconColorBlue}
            mainTitleStyle={`text-blue-700 ${settings.mainTitleStyle}`}
            backIconStyle={settings.iconColorBlue}
        ></PageHeading>
      </div>
      <div className="grid gap-[30px]">
        <div className={`${cards.cardContainer} md:grid-cols-2 xl:grid-cols-2 gap-[30px]`}>
          {
            security.map((section, i) => (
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
                        section.links.map((link, i) => (
                            <div className={cards.inBlock} key={i}>
                              {link.link &&
                                  <div className={cards.linkBlock}>
                                    <Link href={link.href} key={i}>
                                      <div className={cards.linkOpt}>
                                        {link.icon ? <link.icon className={cards.iconName} size={20}/> : <link.noImg className={cards.iconName} size={20}/>}
                                        <span className={cards.textItem}>{link.name}</span>
                                      </div>
                                    </Link>
                                  </div>
                              }
                              {link.btnName &&
                                  <div className={cards.btnBlock}>
                                    <div className={cards.btnOpt}>
                                      {link.icon ? <link.icon className={cards.iconBtn} size={20}/> : <link.noImg className={cards.iconBtn} size={20}/>}
                                      <span className={cards.btnText}>{link.name}</span>
                                    </div>
                                    <Link href={link.href} key={i}>
                                      <Button variant="outline" size="sm" rounded="full" className={cards.btnStyle}>
                                        {link.btnName}
                                      </Button>
                                    </Link>
                                  </div>
                              }
                              {link.switch &&
                                  <div className={cards.btnBlock}>
                                    <div className={cards.btnOpt}>
                                      {link.icon ? <link.icon className={cards.iconBtn} size={20}/> : <link.noImg className={cards.iconBtn} size={20}/>}
                                      <span className={cards.btnText}>{link.name}</span>
                                    </div>
                                    <Switch size="3" variant="soft" color="indigo" radius="none" />
                                  </div>
                              }
                            </div>
                        ))
                      }
                    </div>
                    {i == 0 &&
                       <CardFooter className={`m-0 py-0`}>
                         <Button variant="outline" size="lg" rounded="full" className={`w-full ${cards.btnStyle}`}>
                          Change Password
                         </Button>
                       </CardFooter>
                    }
                  </CardContent>
                </Card>
            ))
          }
        </div>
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
                      { section.icon ? <section.icon className="mr-3 text-emerald-600"/> :  <section.noImg className="mr-3 text-emerald-600"/>}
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
                        Manage Security Policy
                      </Button>
                    </div>
                  </div>
                </div>
            ))
          }
        </motion.div>
      </div>
      {/* Security Recommendations */}
      <div className="mt-8 rounded-2xl bg-yellow-50 p-4 dark:bg-yellow-900/20">
        <div className="mb-2 flex items-center">
          <ShieldCheck className="mr-3 text-yellow-600" />
          <h3 className="text-lg font-medium text-gray-800 dark:text-white">
            Security Tips
          </h3>
        </div>
        <ul className="list-inside list-disc text-sm text-gray-700 space-y-2 dark:text-gray-300">
          <li>Use a strong, unique password</li>
          <li>Enable two-factor authentication</li>
          <li>Regularly review active sessions</li>
          <li>Be cautious of suspicious links</li>
        </ul>
      </div>
    </motion.div>
  );
}
