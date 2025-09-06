"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  User,
  Palette,
  Globe, Briefcase,
  Book,
  Award,
  MapPin,
  Settings,
  Lock,
  Trash2,
  Pause,
  Power,
  ImageOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageHeading } from "@/components/settings/page-heading";
const accountSections = [
  {
    title: "Appearance",
    icon: Palette,
    noImg: ImageOff,
    description: "Manage your profile and personal details",
    links: [
      { name: "Language", link: false, btnName: "Manage Languages", switch: false, href: "/user/settings/account/languages", icon: Globe },
      { name: "Theme Preferences", link: false, btnName: "", switch: true, href: "", icon: Palette },
    ]
  },
  {
    title: "Account Status",
    icon: User,
    noImg: ImageOff,
    description: "Manage your profile and personal details",
    links: [
      { name: "Account Status", link: false, btnName: "Deactivate", switch: false, href: "/user/settings/account/deactivate", icon: Power },
      { name: "Permanent Deletion", link: false, btnName: "Delete Account", switch: false, href: "/user/settings/account/delete", icon: Trash2 },
    ]
  },
  {
    title: "Profile Information",
    icon: User,
    noImg: ImageOff,
    description: "Manage your profile and personal details",
    links: [
      { name: "Basic Profile", link: true, btnName: "", switch: false, href: "/user/settings/account/basic", icon: User },
      { name: "Contact Details", link: true, btnName: "", switch: false, href: "/user/settings/account/contact", icon: MapPin },
      { name: "Industry Position", link: true, btnName: "", switch: false, href: "/user/settings/account/industry", icon: Briefcase },
    ]
  },
  {
    title: "Professional Details",
    icon: Book,
    noImg: ImageOff,
    description: "Manage your professional background",
    links: [
      { name: "Education Details", link: true, btnName: "", switch: false, href: "/user/settings/account/education", icon: Book },
      { name: "Work Experiences", link: true, btnName: "", switch: false, href: "/user/settings/account/experience", icon: Briefcase },
      { name: "Professional Skills", link: true, btnName: "", switch: false, href: "/user/settings/account/skills", icon: Award }
    ]
  },
  {
    title: "Preferences",
    icon: Globe,
    noImg: ImageOff,
    description: "Customize your career journey",
    links: [
      { name: "Admission Preferences", link: true, btnName: "", switch: false, href: "/user/settings/account/admission", icon: Globe },
      { name: "Job Preferences", link: true, btnName: "", switch: false, href: "/user/settings/account/job", icon: Briefcase }
    ]
  },
  {
    title: "Account Management",
    icon: Lock,
    noImg: ImageOff,
    description: "Control your account status",
    links: [
      { name: "Pause Account", link: true, btnName: "", switch: false, href: "/user/settings/account/pause", icon: Pause },
      { name: "Deactivate Account", link: true, btnName: "", switch: false, href: "/user/settings/account/deactivate", icon: Power },
      { name: "Delete Account", link: true, btnName: "", switch: false, href: "/user/settings/account/delete", icon: Trash2 }
    ]
  }
];
import settings from '@/scss/settings.module.scss';
import cards from '@/scss/cards.module.scss';
export default function AccountPreferencesPage() {
  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={false}
            req={true}
            title="Account Preferences"
            icon={Settings}
            description="Customize and manage your CareerBox profile and account settings"
            iconColor={settings.iconColorBlue}
            mainTitleStyle={`text-blue-700  ${settings.mainTitleStyle}`}
            backIconStyle={settings.iconColorBlue}
        ></PageHeading>
      </div>
      <div className={`${cards.cardContainer} md:grid-cols-2 xl:grid-cols-2 gap-[30px]`}>
        {
          accountSections.map((section, i) => (
            <Card className={cards.cardBlock} key={i}>
              <CardHeader>
                <CardTitle className={cards.cardHeader}>
                  {
                    section.icon ? <section.icon className={cards.icon} size={24}/> : <section.noImg className={cards.icon} size={24}/>
                  }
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
                                {
                                  link.icon ? <link.icon className={cards.iconName} size={20}/> : <ImageOff />
                                }
                                <span className={cards.textItem}>{link.name}</span>
                              </div>
                            </Link>
                          </div>
                        }
                        {link.btnName &&
                          <div className={cards.btnBlock}>
                            <div className={cards.btnOpt}>
                              {
                                link.icon ? <link.icon className={cards.iconBtn} size={20}/> : <ImageOff />
                              }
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
                              {
                                link.icon ? <link.icon className={cards.iconBtn} size={20}/> : <ImageOff />
                              }
                              <span className={cards.btnText}>{link.name}</span>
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
    </motion.div>
  );
}
