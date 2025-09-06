'use client';

import { useState } from "react";
import {X, Plus, LanguagesIcon} from "lucide-react";
import { Button } from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {PageHeading} from "@/components/settings/page-heading";
import settings from "@/scss/settings.module.scss";
import cards from "@/scss/cards.module.scss";
interface Language {
  id: string;
  name: string;
}

export default function LanguagesPage() {
  const [profileLanguage, setProfileLanguage] = useState("English (INDIA)");
  const [languages, setLanguages] = useState<Language[]>([
    { id: "1", name: "English" },
    { id: "2", name: "Hindi" },
    { id: "3", name: "Malayalam" },
  ]);
  const [newLanguage, setNewLanguage] = useState("");

  const [langCommunicaton, setLangCommunicaton] = useState('');

  const handleAddLanguage = () => {
    if(newLanguage == ''){
      setLangCommunicaton('border-[1px] border-red-600')
    } else if(newLanguage != ''){
      setLangCommunicaton('')
    }
    if (newLanguage.trim()) {
      setLanguages([...languages, { id: Date.now().toString(), name: newLanguage.trim() }]);
      setNewLanguage("");
    }
  };

  const handleRemoveLanguage = (id: string) => {
    setLanguages(languages.filter((language) => language.id !== id));
  };

  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={true}
            req={false}
            path="/user/settings"
            title="Languages"
            icon={LanguagesIcon}
            description=""
            iconColor={settings.iconColorBlue}
            mainTitleStyle={`text-blue-700 ${settings.mainTitleStyle}`}
            backIconStyle={settings.iconColorBlue}
        ></PageHeading>
      </div>
      <div className={`${cards.cardContainer} md:grid-cols-2 xl:grid-cols-2 gap-[30px]`}>
        <Card className={cards.cardBlock}>
          <CardHeader>
            <CardTitle className={cards.cardHeader}>
              Profile Language
            </CardTitle>
          </CardHeader>
          <CardContent className={cards.cardContent}>
            <div className={`px-[24px]`}>
              <Select value={profileLanguage} onValueChange={setProfileLanguage}>
                <SelectTrigger>
                  <SelectValue placeholder="Select profile language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English (INDIA)">English (INDIA)</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                  <SelectItem value="Malayalam">Malayalam</SelectItem>
                  <SelectItem value="Gujarati">Gujarati</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        <Card className={cards.cardBlock}>
          <CardHeader>
            <CardTitle className={cards.cardHeader}>
              Languages of Communication
            </CardTitle>
          </CardHeader>
          <CardContent className={`${cards.cardContent}`}>
            <div className={`px-[24px] space-y-[15px]`}>
              <div className="flex items-center gap-2">
                <input
                autoComplete="nope"
                    type="text"
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    placeholder="Enter language"
                    className={`w-[100%] rounded-full border px-3 text-sm py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${langCommunicaton}`}
                    autoFocus
                />
                <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 rounded-full p-0 transition duration-200 hover:bg-green-100"
                    onClick={handleAddLanguage}
                >
                  <Plus className="h-4 w-4"/>
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((language) => (
                    <Badge key={language.id}
                           className="flex items-center rounded-full bg-green-100 px-3 py-1 text-green-800">
                      {language.name}
                      <button onClick={() => handleRemoveLanguage(language.id)}
                              className="ml-2 text-red-500 transition duration-200 hover:text-red-700"><X/></button>
                    </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      </motion.div>
  );
}
