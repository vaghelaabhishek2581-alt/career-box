import React, { useState } from "react"
import { User, Mail, Phone, Briefcase, FileText, Building2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DialogWrapper } from "@/components/ui/dialog-wrapper"
import { useToast } from "@/hooks/use-toast"

interface JobApplyDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  jobTitle: string
  companyName: string
  companyImage?: string
  location: string
  salary: string
  onSave: (formData: any) => void
}

export default function JobApplyDialog({
  open,
  onOpenChange,
  jobTitle,
  companyName, salary,
  onSave
}: JobApplyDialogProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    coverLetter: ""
  })

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, phone and experience are required.",
        duration: 5000,
      })
      return
    }

    setIsSubmitting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      onSave(formData)
    } catch (error) {
      toast({
        title: "Application Failed",
        description: "There was an error submitting your application. Please try again.",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = 
    formData.name.trim() !== "" && 
    formData.email.trim() !== "" && 
    formData.phone.trim() !== "" &&
    formData.experience.trim() !== ""

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Job Application"
      description={jobTitle}
      subDescription={companyName}
      icon={<Briefcase className="text-blue-500" />}
      onSave={handleSubmit}
      saveButtonText={isSubmitting ? "Submitting..." : "Submit Application"}
      saveButtonDisabled={!isFormValid || isSubmitting}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <User className="mr-2 w-4 h-4 text-blue-500" />
            Full Name
          </Label>
          <Input
          autoComplete="nope"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            placeholder="Enter your full name"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Mail className="mr-2 w-4 h-4 text-blue-500" />
            Email Address
          </Label>
          <Input
          autoComplete="nope"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            placeholder="Enter your email"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Phone className="mr-2 w-4 h-4 text-blue-500" />
            Phone Number
          </Label>
          <Input
          autoComplete="nope"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            placeholder="Enter your phone number"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Briefcase className="mr-2 w-4 h-4 text-blue-500" />
            Years of Experience
          </Label>
          <Input
          autoComplete="nope"
            name="experience"
            value={formData.experience}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            placeholder="Enter your years of experience"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <FileText className="mr-2 w-4 h-4 text-blue-500" />
            Cover Letter
          </Label>
          <Textarea
            name="coverLetter"
            value={formData.coverLetter}
            onChange={handleInputChange}
            className="min-h-[120px] rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm resize-none"
            placeholder="Write a brief cover letter explaining why you're a good fit for this role"
          />
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Building2 className="w-4 h-4 text-blue-500" />
            <span>{companyName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <FileText className="w-4 h-4 text-blue-500" />
            <span>{salary}</span>
          </div>
        </div>
      </div>
    </DialogWrapper>
  )
}
