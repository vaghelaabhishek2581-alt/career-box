"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Eye,
  Globe,
  Link2,
  RefreshCw,
  GitCompare,
  Linkedin,
  ImageOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageHeading } from "@/components/settings/page-heading";
import settings from "@/scss/settings.module.scss";
import cards from "@/scss/cards.module.scss";

const privacyData = [
  {
    title:"Recent Activity",
    icon:Eye,
    noImg: ImageOff,
    content:[
      {
        title:"Profile Views",
        icon:Globe,
        noImg: ImageOff,
        caption: '12 this week'
      },
      {
        title:"Connection Requests",
        icon:Link2,
        noImg: ImageOff,
        caption: '3 new'
      }
    ]
  },
  {
    title:"Connected Apps",
    icon:RefreshCw,
    noImg: ImageOff,
    content:[
      {
        title:"LinkedIn",
        icon:Linkedin,
        noImg: ImageOff,
        caption: '12 this week'
      },
      {
        title:"GitHub",
        icon:GitCompare,
        noImg: ImageOff,
        caption: '12 this week'
      }
    ]
  },
]

const privacyPolicy = [
  {
    title:"Data Management",
    icon:Activity,
    noImg: ImageOff,
    content:[
      {
        title:"Activity Tracking",
        switch: true
      },
      {
        title:"Share Activity Insights",
        switch: true
      }
    ]
  }
]

export default function ActivityPage() {
  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={false}
            req={true}
            path=""
            title="Activity Log"
            icon={Activity}
            description="Track and manage your CareerBox activities"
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
                    {section.icon ?  <section.icon className={cards.icon} size={24}/> : <section.noImg className={cards.icon} size={24}/> }
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className={cards.cardContent}>
                  <div className={cards.in}>
                    {
                      section.content.map((link, i) => (
                          <div className={cards.inBlock} key={i}>
                            {link.caption &&
                                <div className={cards.btnBlock}>
                                  <div className={cards.btnOpt}>
                                    {link.icon ?  <link.icon className={cards.iconBtn} size={20}/> : <link.noImg className={cards.iconBtn} size={20}/> }
                                    <span className={cards.btnText}>{link.title}</span>
                                  </div>
                                  {link.caption}
                                </div>
                            }
                          </div>
                      ))
                    }
                  </div>
                  { i === 0 &&
                      <div className={`mx-[20px]`}>
                        <Button variant="secondary" className="w-full">
                          View Full Activity Log
                        </Button>
                      </div>
                  }

                  { i === 1 &&
                      <div className={`mx-[20px]`}>
                        <Button variant="secondary" className="w-full">
                          Connect New App
                        </Button>
                      </div>
                  }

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
                      {section.icon ? <section.icon className="mr-3 text-emerald-600" /> : <section.noImg className='mr-3 text-emerald-600' /> }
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
                        Export Activity Data
                      </Button>
                    </div>
                  </div>
                </div>
            ))
          }
        </motion.div>
      </div>
    </motion.div>
  );
}
