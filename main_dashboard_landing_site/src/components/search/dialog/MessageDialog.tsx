import React, { useState } from "react"
import { Mail, User, FileText, MessageCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DialogWrapper } from "@/components/ui/dialog-wrapper"
import { useToast } from "@/hooks/use-toast"

interface MessageDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recipientName: string
  recipientTitle?: string
  recipientImage?: string
  onSave: (formData: any) => void
}

export default function MessageDialog({
  open,
  onOpenChange,
  recipientName,
  recipientTitle,
                                        onSave
}: MessageDialogProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, subject and message are required.",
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
        title: "Message Failed",
        description: "There was an error sending your message. Please try again.",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = 
    formData.name.trim() !== "" && 
    formData.email.trim() !== "" && 
    formData.subject.trim() !== "" && 
    formData.message.trim() !== ""

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Send Message"
      description={recipientName}
      subDescription={recipientTitle}
      icon={<MessageCircle className="text-blue-500" />}
      onSave={handleSubmit}
      saveButtonText={isSubmitting ? "Sending..." : "Send Message"}
      saveButtonDisabled={!isFormValid || isSubmitting}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <User className="mr-2 w-4 h-4 text-blue-500" />
            Your Name
          </Label>
          <Input
          autoComplete="nope"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            placeholder="Enter your name"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Mail className="mr-2 w-4 h-4 text-blue-500" />
            Your Email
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
            <FileText className="mr-2 w-4 h-4 text-blue-500" />
            Subject
          </Label>
          <Input
          autoComplete="nope"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            placeholder="Enter message subject"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <MessageCircle className="mr-2 w-4 h-4 text-blue-500" />
            Message
          </Label>
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            className="min-h-[120px] rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm resize-none"
            placeholder="Type your message here..."
          />
        </div>
      </div>
    </DialogWrapper>
  )
}
