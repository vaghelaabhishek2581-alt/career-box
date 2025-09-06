'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { X, Plus, Check} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import {PageHeading} from "@/components/settings/page-heading";

interface Skill {
  id: string;
  name: string;
}

export default function SkillsPage() {
  const [expertiseSkills, setExpertiseSkills] = useState<Skill[]>([
    { id: "1", name: "English" },
    { id: "2", name: "Hindi" },
    { id: "3", name: "Malayalam" },
  ]);
  const [additionalSkills, setAdditionalSkills] = useState<Skill[]>([
    { id: "1", name: "English" },
    { id: "2", name: "Hindi" },
    { id: "3", name: "Malayalam" },
  ]);
  const [showExpertiseInput, setShowExpertiseInput] = useState(false);
  const [showAdditionalInput, setShowAdditionalInput] = useState(false);
  const [newExpertiseSkill, setNewExpertiseSkill] = useState("");
  const [newAdditionalSkill, setNewAdditionalSkill] = useState("");

  const handleAddExpertiseSkill = () => {
    if (newExpertiseSkill.trim() && expertiseSkills.length < 5) {
      setExpertiseSkills([...expertiseSkills, { id: Date.now().toString(), name: newExpertiseSkill.trim() }]);
      setNewExpertiseSkill("");
      setShowExpertiseInput(false);
    }
  };

  const handleAddAdditionalSkill = () => {
    if (newAdditionalSkill.trim()) {
      setAdditionalSkills([...additionalSkills, { id: Date.now().toString(), name: newAdditionalSkill.trim() }]);
      setNewAdditionalSkill("");
      setShowAdditionalInput(false);
    }
  };

  const handleRemoveExpertiseSkill = (id: string) => {
    setExpertiseSkills(expertiseSkills.filter((skill) => skill.id !== id));
  };

  const handleRemoveAdditionalSkill = (id: string) => {
    setAdditionalSkills(additionalSkills.filter((skill) => skill.id !== id));
  };

  const handleSave = () => {
    // Handle save logic here
  };

  return (
    <motion.div className="mx-auto p-[25px]">
      <div className="mb-[10px]">
        <PageHeading
            required={true}
            req={false}
            path="/user/settings"
            title="Skills"
            icon={Check}
            description=""
            iconColor="text-blue-700"
            mainTitleStyle="text-blue-700 text-[30px] font-medium"
            backIconStyle="text-blue-700"
        ></PageHeading>
      </div>
      <Card className="rounded-[16px] border border-gray-100 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-800">
        <CardContent className="rounded-lg pt-6 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl font-medium text-gray-800">Skills of Expertise</h2>
                <p className="text-sm text-gray-500">(Add up to 5 main Skills)</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {expertiseSkills.map((skill) => (
                <Badge key={skill.id} className="flex items-center rounded-full bg-blue-100 px-3 py-1 text-blue-800">
                  {skill.name}
                  <button onClick={() => handleRemoveExpertiseSkill(skill.id)} className="ml-2 text-red-500 transition duration-200 hover:text-red-700"><X /></button>
                </Badge>
              ))}
              {showExpertiseInput ? (
                <div className="flex items-center gap-2">
                  <input
                  autoComplete="nope"
                    type="text"
                    value={newExpertiseSkill}
                    onChange={(e) => setNewExpertiseSkill(e.target.value)}
                    placeholder="Enter skill"
                    className="w-32 rounded-full border px-3 text-sm py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 rounded-full p-0 transition duration-200 hover:bg-blue-100"
                    onClick={handleAddExpertiseSkill}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                expertiseSkills.length < 5 && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 rounded-full p-0 transition duration-200 hover:bg-blue-100"
                    onClick={() => setShowExpertiseInput(true)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                )
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-medium text-gray-800">Additional Skills</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {additionalSkills.map((skill) => (
                <Badge key={skill.id} className="flex items-center rounded-full bg-green-100 px-3 py-1 text-green-800">
                  {skill.name}
                  <button onClick={() => handleRemoveAdditionalSkill(skill.id)} className="ml-2 text-red-500 transition duration-200 hover:text-red-700"><X /></button>
                </Badge>
              ))}
              {showAdditionalInput ? (
                <div className="flex items-center gap-2">
                  <input
                  autoComplete="nope"
                    type="text"
                    value={newAdditionalSkill}
                    onChange={(e) => setNewAdditionalSkill(e.target.value)}
                    placeholder="Enter skill"
                    className="w-32 rounded-full border px-3 text-sm py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 rounded-full p-0 transition duration-200 hover:bg-green-100"
                    onClick={handleAddAdditionalSkill}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 rounded-full p-0 transition duration-200 hover:bg-green-100"
                  onClick={() => setShowAdditionalInput(true)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          <Button onClick={handleSave} className="w-full bg-blue-600 transition duration-200 hover:bg-blue-700">
            Save
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}