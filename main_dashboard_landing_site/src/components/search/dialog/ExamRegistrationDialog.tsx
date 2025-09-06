import React, { useState } from "react"
import { User, Mail, Phone, GraduationCap, FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DialogWrapper } from "@/components/ui/dialog-wrapper"
import { useToast } from "@/hooks/use-toast"

interface ExamRegistrationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  examTitle: string
  examDate: string
  examMode: string
  registrationDeadline: string
  onSave: (formData: any) => void
}

export default function ExamRegistrationDialog({
  open,
  onOpenChange,
  examTitle,
  examDate,
  examMode,
  registrationDeadline,
  onSave
}: ExamRegistrationDialogProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirements: ""
  })

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, and phone number are required.",
        duration: 5000,
      })
      return
    }

    setIsSubmitting(true)
    try {
      // TODO: Implement exam registration submission
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulated API call
      onSave(formData)
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "There was an error processing your registration. Please try again.",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = 
    formData.name.trim() !== "" && 
    formData.email.trim() !== "" && 
    formData.phone.trim() !== ""

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Exam Registration"
      description={examTitle}
      subDescription={`Exam Date: ${examDate} • Mode: ${examMode} • Registration Deadline: ${registrationDeadline}`}
      icon={<GraduationCap className="text-purple-500" />}
      onSave={handleSubmit}
      saveButtonText={isSubmitting ? "Registering..." : "Register Now"}
      saveButtonDisabled={!isFormValid || isSubmitting}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        {/* Form fields */}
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
            placeholder="Enter your email address"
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
            <FileText className="mr-2 w-4 h-4 text-blue-500" />
            Additional Requirements
          </Label>
          <Textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            placeholder="Any specific requirements or notes"
          />
        </div>
      </div>
    </DialogWrapper>
  )
}
