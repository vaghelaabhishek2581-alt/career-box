import React, { useState } from 'react'
import { 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Languages, 
  BookOpen, 
  Plus, 
  ChevronRight 
} from 'lucide-react'
import { DialogWrapper } from '@/components/ui/dialog-wrapper'
import {AddExperienceDialog} from './AddExperienceDialog'
import {AddEducationDialog} from './AddEducationDialog'
import {EditSkillsDialog} from './EditSkills'
import {EditLanguagesDialog} from './EditLanguages'
import {EditProfileDialog} from './EditProfileDialog'
import { ProfileSection, AddProfileSectionDialogProps } from '@/types/user'

export function AddProfileSectionDialog({ 
  open, 
  onOpenChange,
}: AddProfileSectionDialogProps) {
  const profileSections: ProfileSection[] = [
    {
      name: 'Work Experience',
      icon: Briefcase,
      description: 'Showcase your professional journey and career milestones',
      dialogComponent: AddExperienceDialog,
    },
    {
      name: 'Education',
      icon: GraduationCap,
      description: 'Add your academic qualifications and achievements',
      dialogComponent: AddEducationDialog,
    },
    {
      name: 'Skills',
      icon: Code2,
      description: 'Highlight your technical and professional skills',
      dialogComponent: EditSkillsDialog,
    },
    {
      name: 'Languages',
      icon: Languages,
      description: 'Display the languages you speak and your proficiency',
      dialogComponent: EditLanguagesDialog,
    },
    {
      name: 'About',
      icon: BookOpen,
      description: 'Write a compelling summary about yourself',
      dialogComponent: EditProfileDialog,
    }
  ]

  const [ActiveDialog, setActiveDialog] = useState<React.ComponentType<any> | null>(null)

  const handleSectionClick = (dialog: React.ComponentType<any>) => {
    setActiveDialog(() => dialog);
  }

  const handleCloseDialog = () => {
    setActiveDialog(null);
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Add Profile Sections"
      description="Select sections you want to add to your profile"
      icon={<Plus />}
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        {profileSections.map((section) => (
          <div 
            key={section.name}
            className={`flex items-center justify-between p-4 rounded-xl border-2 border-gray-200 hover:border-blue-100 hover:bg-gray-50 transition-all duration-300 cursor-pointer`} 
            onClick={() => handleSectionClick(section.dialogComponent)}
          >
            <div className="flex items-center space-x-4">
              <section.icon className="w-8 h-8 text-gray-500" />
              <div>
                <h4 className="font-medium text-gray-900">{section.name}</h4>
                <p className="text-xs text-gray-500">{section.description}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        ))}
      </div>
      {ActiveDialog && (
        <ActiveDialog open={true} onOpenChange={handleCloseDialog} />
      )}
    </DialogWrapper>
  )
}
