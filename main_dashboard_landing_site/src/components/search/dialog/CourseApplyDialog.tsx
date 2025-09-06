import React, { useState } from "react"
import { User, Mail, Phone, FileText, GraduationCap } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DialogWrapper } from "@/components/ui/dialog-wrapper"
import { useToast } from "@/hooks/use-toast"

interface CourseApplyDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  courseTitle: string
  instituteTitle: string
  courseImage?: string
  onSave: (formData: any) => void
}

export default function CourseApplyDialog({
  open,
  onOpenChange,
  courseTitle,
  instituteTitle,
                                            onSave
}: CourseApplyDialogProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  })

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, phone and message are required.",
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
    formData.message.trim() !== ""

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Apply for Course"
      description={courseTitle}
      subDescription={instituteTitle}
      icon={<GraduationCap className="text-purple-500" />}
      onSave={handleSubmit}
      saveButtonText={isSubmitting ? "Submitting..." : "Submit Application"}
      saveButtonDisabled={!isFormValid || isSubmitting}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <User className="mr-2 w-4 h-4 text-purple-500" />
            Full Name
          </Label>
          <Input
          autoComplete="nope"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-purple-100/50 dark:border-gray-700/50 focus:border-purple-300 dark:focus:border-purple-600 transition-all hover:shadow-sm"
            placeholder="Enter your full name"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Mail className="mr-2 w-4 h-4 text-purple-500" />
            Email Address
          </Label>
          <Input
          autoComplete="nope"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-purple-100/50 dark:border-gray-700/50 focus:border-purple-300 dark:focus:border-purple-600 transition-all hover:shadow-sm"
            placeholder="Enter your email"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Phone className="mr-2 w-4 h-4 text-purple-500" />
            Phone Number
          </Label>
          <Input
          autoComplete="nope"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-purple-100/50 dark:border-gray-700/50 focus:border-purple-300 dark:focus:border-purple-600 transition-all hover:shadow-sm"
            placeholder="Enter your phone number"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <FileText className="mr-2 w-4 h-4 text-purple-500" />
            Message
          </Label>
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            className="min-h-[120px] rounded-xl border-2 border-purple-100/50 dark:border-gray-700/50 focus:border-purple-300 dark:focus:border-purple-600 transition-all hover:shadow-sm resize-none"
            placeholder="Why are you interested in this course?"
          />
        </div>
      </div>
    </DialogWrapper>
  )
}
