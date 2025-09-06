"use client";
import React, { useState } from "react";
import { User, Mail, Phone, Calendar, Clock, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import { useToast } from "@/hooks/use-toast";

interface EventRegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventImage?: string;
  onSave: (formData: any) => void;
}

export default function EventRegistrationDialog({
  open,
  onOpenChange,
  eventTitle,
  eventDate,
  eventTime,
  onSave,
}: EventRegistrationDialogProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email and phone are required.",
        duration: 5000,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onSave(formData);
    } catch (error) {
      toast({
        title: "Registration Failed",
        description:
          "There was an error submitting your registration. Please try again.",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    formData.name.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.phone.trim() !== "";

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Event Registration"
      description={eventTitle}
      subDescription={`${eventDate} at ${eventTime}`}
      icon={<Calendar className="text-orange-500" />}
      onSave={handleSubmit}
      saveButtonText={isSubmitting ? "Registering..." : "Register Now"}
      saveButtonDisabled={!isFormValid || isSubmitting}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <User className="mr-2 w-4 h-4 text-orange-500" />
            Full Name
          </Label>
          <Input
          autoComplete="nope"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-orange-100/50 dark:border-gray-700/50 focus:border-orange-300 dark:focus:border-orange-600 transition-all hover:shadow-sm"
            placeholder="Enter your full name"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Mail className="mr-2 w-4 h-4 text-orange-500" />
            Email Address
          </Label>
          <Input
          autoComplete="nope"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-orange-100/50 dark:border-gray-700/50 focus:border-orange-300 dark:focus:border-orange-600 transition-all hover:shadow-sm"
            placeholder="Enter your email"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Phone className="mr-2 w-4 h-4 text-orange-500" />
            Phone Number
          </Label>
          <Input
          autoComplete="nope"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleInputChange}
            className="rounded-xl border-2 border-orange-100/50 dark:border-gray-700/50 focus:border-orange-300 dark:focus:border-orange-600 transition-all hover:shadow-sm"
            placeholder="Enter your phone number"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <FileText className="mr-2 w-4 h-4 text-orange-500" />
            Special Requirements (Optional)
          </Label>
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            className="min-h-[120px] rounded-xl border-2 border-orange-100/50 dark:border-gray-700/50 focus:border-orange-300 dark:focus:border-orange-600 transition-all hover:shadow-sm resize-none"
            placeholder="Any special requirements or questions?"
          />
        </div>

        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4 text-orange-500" />
            <span>{eventDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4 text-orange-500" />
            <span>{eventTime}</span>
          </div>
        </div>
      </div>
    </DialogWrapper>
  );
}
