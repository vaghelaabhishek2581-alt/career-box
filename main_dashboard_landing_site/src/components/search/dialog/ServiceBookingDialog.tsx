import React, { useState } from "react"
import { 
  Calendar as CalendarIcon, 
  User,
  Mail, 
  Phone, 
  FileText,
  Briefcase 
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Textarea } from "@/components/ui/textarea"
import { DialogWrapper } from "@/components/ui/dialog-wrapper"
import { format } from "date-fns"
import { useToast } from "@/hooks/use-toast"

interface ServiceBookingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  serviceTitle: string
  servicePrice: number
  serviceDuration: string
  serviceImage?: string
  serviceProvider?: string
  onSave?: (formData: any) => void
}

export function ServiceBookingDialog({ 
  open, 
  onOpenChange, 
  serviceTitle, 
  servicePrice,
  serviceDuration,
  serviceImage,
  serviceProvider,
  onSave
}: ServiceBookingDialogProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: new Date(),
    requirements: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, phone and date are required.",
        duration: 5000,
      })
      return
    }
  
    setIsSubmitting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      onSave && onSave(formData)
      toast({
        title: "Booking Successful",
        description: `Your booking for ${serviceTitle} has been confirmed.`,
        duration: 5000,
      })
      onOpenChange(false)
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "There was an error processing your booking. Please try again.",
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
    e.stopPropagation() // Prevent event from bubbling up
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Book Service"
      description={`${serviceTitle} • Price: ₹${servicePrice} • Duration: ${serviceDuration}`}
      icon={<Briefcase className="text-purple-500" />}
      onSave={handleSubmit}
      saveButtonText="Book Now"
      saveButtonDisabled={!isFormValid || isSubmitting}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div 
        className="space-y-6" 
        onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
      >
        {/* Service Info */}
        {serviceImage && (
          <div className="flex items-start space-x-4 p-4 rounded-xl bg-purple-50/50 dark:bg-gray-800/50">
            <img
              src={serviceImage}
              alt={serviceTitle}
              className="w-20 h-20 rounded-lg object-cover"
            />
            <div>
              <div className="font-medium">{serviceTitle}</div>
              {serviceProvider && (
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  By {serviceProvider}
                </div>
              )}
              <div className="mt-1 text-lg font-medium text-purple-600 dark:text-purple-400">
                ₹{servicePrice}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Duration: {serviceDuration}
              </div>
            </div>
          </div>
        )}

        {/* Full Name */}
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
            placeholder="Enter your full name"
            className="
              rounded-xl 
              border-2 
              border-blue-100/50 
              dark:border-gray-700/50 
              focus:border-blue-300 
              dark:focus:border-blue-600 
              transition-all
              hover:shadow-sm
            "
            required
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Mail className="mr-2 w-4 h-4 text-green-500" />
            Email Address
          </Label>
          <Input
          autoComplete="nope"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email address"
            className="
              rounded-xl 
              border-2 
              border-green-100/50 
              dark:border-gray-700/50 
              focus:border-green-300 
              dark:focus:border-green-600 
              transition-all
              hover:shadow-sm
            "
            required
          />
        </div>

        {/* Phone */}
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
            placeholder="Enter your phone number"
            className="
              rounded-xl 
              border-2 
              border-purple-100/50 
              dark:border-gray-700/50 
              focus:border-purple-300 
              dark:focus:border-purple-600 
              transition-all
              hover:shadow-sm
            "
            required
          />
        </div>

        {/* Preferred Date */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <CalendarIcon className="mr-2 w-4 h-4 text-orange-500" />
            Preferred Date
          </Label>
          <div className="relative w-full">
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
              <Calendar
                mode="single"
                selected={formData.date}
                onSelect={(date) => date && setFormData(prev => ({ ...prev, date }))}
                className="w-full"
                classNames={{
                  root: "w-full p-4 space-y-4",
                  months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                  month: "space-y-4 w-full",
                  caption: "flex justify-center relative items-center",
                  caption_label: "text-lg font-medium text-gray-800 dark:text-gray-200",
                  nav: "space-x-1 flex items-center",
                  nav_button: `
                    h-8 w-8 bg-transparent 
                    hover:bg-gray-100 dark:hover:bg-gray-800 
                    rounded-full 
                    transition-colors 
                    flex items-center justify-center
                    disabled:opacity-50 disabled:cursor-not-allowed
                  `,
                  table: "w-full border-collapse",
                  head: "border-b border-gray-100 dark:border-gray-800",
                  head_row: "flex",
                  head_cell: `
                    w-9 font-medium text-xs 
                    text-gray-500 dark:text-gray-400 
                    uppercase text-center p-2
                  `,
                  row: "flex w-full",
                  cell: "p-0 text-center",
                  day: `
                    h-9 w-9 p-0 font-normal 
                    hover:bg-orange-100 dark:hover:bg-gray-800 
                    focus:bg-orange-200 dark:focus:bg-gray-700
                    rounded-full 
                    transition-colors
                  `,
                  day_selected: `
                    bg-orange-500 text-white 
                    hover:bg-orange-600 dark:hover:bg-orange-400
                  `,
                  day_today: `
                    border-2 border-orange-300 
                    dark:border-orange-600
                  `,
                  day_outside: "text-gray-300 opacity-50",
                  day_disabled: "text-gray-300 opacity-50 cursor-not-allowed",
                }}
                disabled={(date) => date < new Date()}
              />
            </div>
            
            {formData.date && (
              <div className="mt-3 text-sm text-orange-600 dark:text-orange-400 flex items-center justify-center">
                <CalendarIcon className="mr-2 w-4 h-4" />
                Selected: {format(formData.date, 'PPP')}
              </div>
            )}
          </div>
        </div>

        {/* Special Requirements */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <FileText className="mr-2 w-4 h-4 text-teal-500" />
            Special Requirements
          </Label>
          <Textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleInputChange}
            placeholder="Any special requirements or instructions..."
            className="
              min-h-[100px]
              rounded-xl 
              border-2 
              border-teal-100/50 
              dark:border-gray-700/50 
              focus:border-teal-300 
              dark:focus:border-teal-600 
              transition-all
              hover:shadow-sm
              resize-none
            "
          />
        </div>
      </div>
    </DialogWrapper>
  )
}
