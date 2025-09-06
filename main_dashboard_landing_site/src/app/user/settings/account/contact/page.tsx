"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Globe,
  Plus,
  Trash2,
  CheckCircle,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  User,
  BadgePlus
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { PhoneInput } from "@/components/ui/phone-input";
import { PageHeading } from "@/components/settings/page-heading";
// Validation Schemas
const phoneNumberSchema = z.object({
  number: z.string().min(10, "Phone number is too short"),
  countryCode: z.string().default("+1"),
  verified: z.boolean().optional().default(false),
  showOnProfile: z.boolean().optional().default(false)
});

const emailSchema = z.object({
  email: z.string().email("Invalid email address"),
  verified: z.boolean().default(false),
  showOnProfile: z.boolean().default(false)
});

const websiteSchema = z.object({
  type: z.string().min(1, "Website type is required"),
  url: z.string().url("Invalid URL"),
  showOnProfile: z.boolean().optional()
});

const socialLinkSchema = z.object({
  platform: z.string().min(1, "Platform is required"),
  url: z.string().url("Invalid URL"),
  showOnProfile: z.boolean().optional()
});

const locationSchema = z.object({
  city: z.string().min(1, "City is required"),
  country: z.string().min(1, "Country is required"),
  showOnProfile: z.boolean().default(false)
});

// Predefined website types and social media platforms
const WEBSITE_TYPES = [
  "Personal Blog",
  "Portfolio",
  "Professional Website",
  "Company Website",
  "Other"
];

const SOCIAL_PLATFORMS = [
  "LinkedIn",
  "Twitter",
  "GitHub",
  "Facebook",
  "Instagram",
  "YouTube",
  "Medium",
  "Other"
];

const COUNTRIES = [
  "United States", "Canada", "United Kingdom", "Australia", "India",
  "Germany", "France", "Japan", "Brazil", "China",
  "Other"
];

// Consistent button styles
const buttonStyles = {
  addButton: `
    w-full 
    mt-4 
    border-2 
    border-blue-100 
    dark:border-gray-700 
    hover:bg-blue-50 
    dark:hover:bg-gray-700/30 
    transition-colors 
    duration-300
    rounded-xl
    py-3
    text-sm
    font-medium
  `,
  actionButton: `
    flex-grow 
    rounded-xl
    py-3
    text-sm
    font-medium
    transition-all 
    duration-300 
    ease-in-out
    group
  `,
  destructiveButton: `
    rounded-full
    transition-colors
    duration-300
  `,
  verifyButton: `
    rounded-lg
    text-sm
    font-medium
  `
};

// Enhanced button and dropdown styles
const verifyButtonStyles = {
  base: `
    px-3 
    py-1 
    text-xs 
    font-medium 
    rounded-full 
    transition-all 
    duration-300 
    ease-in-out 
    group 
    inline-flex 
    items-center 
    gap-1.5
  `,
  unverified: `
    bg-blue-50 
    text-blue-600 
    dark:bg-blue-900/30 
    dark:text-blue-400 
    hover:bg-blue-100 
    dark:hover:bg-blue-900/50 
    border 
    border-blue-200 
    dark:border-blue-800/50
  `,
  verified: `
    bg-green-50 
    text-green-600 
    dark:bg-green-900/30 
    dark:text-green-400 
    border 
    border-green-200 
    dark:border-green-800/50
  `
};

const dropdownStyles = {
  trigger: `
    w-[200px] 
    rounded-xl 
    border-2 
    border-gray-200 
    dark:border-gray-700 
    hover:border-blue-300 
    dark:hover:border-blue-700 
    transition-colors 
    duration-300
  `,
  content: `
    bg-white 
    dark:bg-gray-800 
    border 
    border-gray-200 
    dark:border-gray-700 
    rounded-xl 
    shadow-2xl 
    dark:shadow-none
    w-[200px]
  `,
  item: `
    px-2 
    py-1.5 
    text-sm 
    rounded-lg 
    cursor-pointer 
    transition-colors 
    duration-300 
    hover:bg-blue-50 
    dark:hover:bg-gray-700 
    focus:bg-blue-100 
    dark:focus:bg-gray-600
  `
};

const renderShowOnProfileCheckbox = (
  checked: boolean,
  onCheckedChange: (checked: boolean) => void,
  id: string,
  label: string = "Show on Profile"
) => (
  <div className="flex items-center space-x-2 group">
    <Checkbox
      checked={checked}
      onCheckedChange={onCheckedChange}
      id={id}
      className="
        border-2 
        border-blue-200 
        dark:border-blue-800 
        rounded-md 
        transition-all 
        duration-300 
        ease-in-out 
        focus:ring-2 
        focus:ring-blue-300 
        dark:focus:ring-blue-600
        data-[state=checked]:bg-blue-500 
        data-[state=checked]:border-blue-500 
        dark:data-[state=checked]:bg-blue-600 
        dark:data-[state=checked]:border-blue-600
      "
    />
    <label
      htmlFor={id}
      className="
        text-sm 
        font-medium 
        text-gray-700 
        dark:text-gray-300 
        group-hover:text-blue-600 
        dark:group-hover:text-blue-400 
        transition-colors 
        duration-300 
        ease-in-out 
        cursor-pointer
      "
    >
      {label}
    </label>
  </div>
);

// Type guard to ensure boolean value
const ensureBoolean = (value: boolean | undefined): boolean => {
  return value ?? false;
};

export default function ContactPage() {
  const [phoneNumbers, setPhoneNumbers] = useState<z.infer<typeof phoneNumberSchema>[]>([
    {
      number: "",
      countryCode: "+1",
      verified: false,
      showOnProfile: false
    }
  ]);
  const [emails, setEmails] = useState<z.infer<typeof emailSchema>[]>([
    {
      email: "",
      verified: false,
      showOnProfile: false
    }
  ]);
  const [websites, setWebsites] = useState<z.infer<typeof websiteSchema>[]>([
    { type: "blog", url: "https://www.xyzusa.guru", showOnProfile: false }
  ]);
  const [socialLinks, setSocialLinks] = useState<z.infer<typeof socialLinkSchema>[]>([
    { platform: "facebook", url: "https://facebook.com/maheshpatel3112", showOnProfile: false }
  ]);
  const [locations, setLocations] = useState<z.infer<typeof locationSchema>[]>([
    { city: "", country: "", showOnProfile: false }
  ]);
  const [customButton, setCustomButton] = useState({
    linkText: "",
    linkUrl: "",
    showOnProfile: false
  });

  const locationForm = useForm<z.infer<typeof locationSchema>>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      city: "",
      country: ""
    }
  });

  const phoneForm = useForm<z.infer<typeof phoneNumberSchema>>({
    resolver: zodResolver(phoneNumberSchema),
    defaultValues: {
      number: "",
      countryCode: "+1",
      verified: false,
      showOnProfile: false
    }
  });

  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
      verified: false,
      showOnProfile: false
    }
  });

  const onSubmitLocation = (data: z.infer<typeof locationSchema>) => {
    // TODO: Implement actual submission logic
  };

  const addPhoneNumber = () => {
    setPhoneNumbers([
      ...phoneNumbers,
      {
        number: "",
        countryCode: "+1",
        verified: false,
        showOnProfile: false
      }
    ]);
  };

  const removePhoneNumber = (index: number) => {
    const newPhoneNumbers = [...phoneNumbers];
    newPhoneNumbers.splice(index, 1);
    setPhoneNumbers(newPhoneNumbers);
  };

  const addEmail = () => {
    setEmails([
      ...emails,
      {
        email: "",
        verified: false,
        showOnProfile: false
      }
    ]);
  };

  const removeEmail = (index: number) => {
    const newEmails = [...emails];
    newEmails.splice(index, 1);
    setEmails(newEmails);
  };

  const updatePhoneShowOnProfile = (index: number, checked: boolean) => {
    const newPhoneNumbers = [...phoneNumbers];
    newPhoneNumbers[index].showOnProfile = checked;
    setPhoneNumbers(newPhoneNumbers);
  };

  const updateEmailShowOnProfile = (index: number, checked: boolean) => {
    const newEmails = [...emails];
    newEmails[index].showOnProfile = checked;
    setEmails(newEmails);
  };

  const updateWebsiteShowOnProfile = (index: number, checked: boolean) => {
    const newWebsites = [...websites];
    newWebsites[index].showOnProfile = checked;
    setWebsites(newWebsites);
  };

  const updateSocialLinkShowOnProfile = (index: number, checked: boolean) => {
    const newSocialLinks = [...socialLinks];
    newSocialLinks[index].showOnProfile = checked;
    setSocialLinks(newSocialLinks);
  };

  const updatePhoneNumber = (
    index: number,
    field: keyof Pick<z.infer<typeof phoneNumberSchema>, 'number' | 'countryCode'>,
    value: string
  ) => {
    const newPhoneNumbers = [...phoneNumbers];

    // Type-safe update with runtime type checking
    switch (field) {
      case 'number':
      case 'countryCode':
        newPhoneNumbers[index][field] = value;
        break;
      default:
        // Ensure exhaustive checking
        const _exhaustiveCheck: never = field;
        throw new Error(`Unexpected field: ${field}`);
    }

    setPhoneNumbers(newPhoneNumbers);
  };

  const addLocation = () => {
    setLocations([
      ...locations,
      { city: "", country: "", showOnProfile: false }
    ]);
  };

  const removeLocation = (index: number) => {
    if (locations.length > 1) {
      const newLocations = [...locations];
      newLocations.splice(index, 1);
      setLocations(newLocations);
    }
  };

  const updateLocationShowOnProfile = (index: number, showOnProfile: boolean) => {
    const newLocations = [...locations];
    newLocations[index].showOnProfile = showOnProfile;
    setLocations(newLocations);
  };

  const renderVerifyButton = (verified: boolean, onVerify?: () => void) => {
    if (verified) {
      return (
        <div
          className={`
            ${verifyButtonStyles.base} 
            ${verifyButtonStyles.verified}
          `}
        >
          <CheckCircle className="mr-1 h-4 w-4" />
          Verified
        </div>
      );
    }

    return (
      <Button
        variant="outline"
        size="sm"
        className={`
          ${verifyButtonStyles.base} 
          ${verifyButtonStyles.unverified}
        `}
        onClick={onVerify}
      >
        <ShieldCheck className="mr-1 h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100" />
        Verify
      </Button>
    );
  };

  const renderSelect = (
    value: string,
    onValueChange: (value: string) => void,
    placeholder: string,
    options: string[]
  ) => (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={dropdownStyles.trigger}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className={dropdownStyles.content}>
        {options.map((option) => (
          <SelectItem
            key={option}
            value={option}
            className={dropdownStyles.item}
          >
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  const renderPhoneNumberInput = (phone: z.infer<typeof phoneNumberSchema>, index: number) => (
    <div key={index} className="mb-4 flex items-center space-x-4">
      <PhoneInput
        value={phone.number}
        onChange={(value) => {
          const newPhoneNumbers = [...phoneNumbers];
          newPhoneNumbers[index].number = value;
          setPhoneNumbers(newPhoneNumbers);
        }}
        label=""
        className="flex-grow"
        error={phone.number.length > 0 && phone.number.length < 10 ? "Invalid phone number" : undefined}
      />
      <div className="flex items-center space-x-2">
        {renderVerifyButton(phone.verified, () => {
          // Implement phone verification logic
          const newPhoneNumbers = [...phoneNumbers];
          newPhoneNumbers[index].verified = true;
          setPhoneNumbers(newPhoneNumbers);
        })}

        {phoneNumbers.length > 1 && (
          <Button
            variant="destructive"
            size="icon"
            onClick={() => removePhoneNumber(index)}
            className={buttonStyles.destructiveButton}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex-grow"></div>
      {renderShowOnProfileCheckbox(
        ensureBoolean(phone.showOnProfile),
        (checked) => {
          const newPhoneNumbers = [...phoneNumbers];
          newPhoneNumbers[index].showOnProfile = !!checked;
          setPhoneNumbers(newPhoneNumbers);
        },
        `phone-show-${index}`
      )}
    </div>
  );

  const renderEmailInput = (email: z.infer<typeof emailSchema>, index: number) => (
    <div key={index} className="mb-4 flex items-center space-x-4">
      <Input
      autoComplete="nope"
        value={email.email}
        onChange={(e) => {
          const newEmails = [...emails];
          newEmails[index].email = e.target.value;
          setEmails(newEmails);
        }}
        placeholder="you@example.com"
        className="
          rounded-xl 
          w-[400px] 
          border-2 
          border-blue-100/50 
          dark:border-gray-700/50 
          focus:border-blue-300 
          dark:focus:border-blue-600
          transition-all
          duration-300
          ease-in-out
        "
      />
      <div className="flex items-center space-x-2">
        {renderVerifyButton(email.verified, () => {
          // Implement email verification logic
          const newEmails = [...emails];
          newEmails[index].verified = true;
          setEmails(newEmails);
        })}

        {emails.length > 1 && (
          <Button
            variant="destructive"
            size="icon"
            onClick={() => removeEmail(index)}
            className={buttonStyles.destructiveButton}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex-grow"></div>
      {renderShowOnProfileCheckbox(
        ensureBoolean(email.showOnProfile),
        (checked) => {
          const newEmails = [...emails];
          newEmails[index].showOnProfile = !!checked;
          setEmails(newEmails);
        },
        `email-show-${index}`
      )}
    </div>
  );

  const renderWebsiteInput = (website: z.infer<typeof websiteSchema>, index: number) => (
    <div key={index} className="mb-4 flex items-center space-x-2">
      {renderSelect(
        website.type,
        (value) => {
          const newWebsites = [...websites];
          newWebsites[index].type = value;
          setWebsites(newWebsites);
        },
        "Type",
        WEBSITE_TYPES
      )}
      <Input
      autoComplete="nope"
        value={website.url}
        onChange={(e) => {
          const newWebsites = [...websites];
          newWebsites[index].url = e.target.value;
          setWebsites(newWebsites);
        }}
        placeholder="https://yourwebsite.com"
        className="
          rounded-xl 
          w-[400px] 
          border-2 
          border-blue-100/50 
          dark:border-gray-700/50 
          focus:border-blue-300 
          dark:focus:border-blue-600
          transition-all
          duration-300
          ease-in-out
        "
      />
      <div className="flex items-center justify-end space-x-2 min-w-[180px]">
        {websites.length > 1 && (
          <Button
            variant="destructive"
            size="icon"
            onClick={() => {
              const newWebsites = [...websites];
              newWebsites.splice(index, 1);
              setWebsites(newWebsites);
            }}
            className={buttonStyles.destructiveButton}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
        {renderShowOnProfileCheckbox(
          ensureBoolean(website.showOnProfile),
          (checked) => updateWebsiteShowOnProfile(index, checked),
          `website-show-${index}`
        )}
      </div>
    </div>
  );

  const renderSocialLinkInput = (link: z.infer<typeof socialLinkSchema>, index: number) => (
    <div key={index} className="mb-4 flex items-center space-x-2">
      {renderSelect(
        link.platform,
        (value) => {
          const newSocialLinks = [...socialLinks];
          newSocialLinks[index].platform = value;
          setSocialLinks(newSocialLinks);
        },
        "Platform",
        SOCIAL_PLATFORMS
      )}
      <Input
      autoComplete="nope"
        value={link.url}
        onChange={(e) => {
          const newSocialLinks = [...socialLinks];
          newSocialLinks[index].url = e.target.value;
          setSocialLinks(newSocialLinks);
        }}
        placeholder="https://platform.com/profile"
        className="
          rounded-xl 
          w-[400px] 
          border-2 
          border-blue-100/50 
          dark:border-gray-700/50 
          focus:border-blue-300 
          dark:focus:border-blue-600
          transition-all
          duration-300
          ease-in-out
        "
      />
      <div className="flex items-center justify-end space-x-2 min-w-[180px]">
        {socialLinks.length > 1 && (
          <Button
            variant="destructive"
            size="icon"
            onClick={() => {
              const newSocialLinks = [...socialLinks];
              newSocialLinks.splice(index, 1);
              setSocialLinks(newSocialLinks);
            }}
            className={buttonStyles.destructiveButton}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
        {renderShowOnProfileCheckbox(
          ensureBoolean(link.showOnProfile),
          (checked) => updateSocialLinkShowOnProfile(index, checked),
          `social-show-${index}`
        )}
      </div>
    </div>
  );

  const renderLocationInput = (location: z.infer<typeof locationSchema>, index: number) => (
    <div key={index} className="mb-4 flex items-center space-x-2">
      <Input
      autoComplete="nope"
        value={location.city}
        onChange={(e) => {
          const newLocations = [...locations];
          newLocations[index].city = e.target.value;
          setLocations(newLocations);
        }}
        placeholder="Enter city"
        className="flex-grow rounded-xl"
      />
      {renderSelect(
        location.country,
        (value) => {
          const newLocations = [...locations];
          newLocations[index].country = value;
          setLocations(newLocations);
        },
        "Country",
        COUNTRIES
      )}
      {locations.length > 1 && (
        <Button
          variant="destructive"
          size="icon"
          onClick={() => removeLocation(index)}
          className={buttonStyles.destructiveButton}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
      <div className="flex-grow"></div>
      {renderShowOnProfileCheckbox(
        ensureBoolean(location.showOnProfile),
        (checked) => updateLocationShowOnProfile(index, checked),
        `location-show-${index}`
      )}
    </div>
  );

  const renderCustomButtonPreview = () => (
    <Card className="mb-6 rounded-[16px] border-2 border-blue-100/30 bg-gradient-to-br from-white/10 to-white/5 shadow-xl dark:border-gray-700/50 dark:from-gray-800/20 dark:to-gray-800/10">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center text-xl font-medium text-gray-800 dark:text-white">
          <ArrowUpRight className="mr-3 h-6 w-6 text-orange-500" />
          Custom Profile Button
        </CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">
          Create a personalized button to showcase on your profile
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Link Text
            </Label>
            <Input
            autoComplete="nope"
              value={customButton.linkText}
              onChange={(e) => setCustomButton({
                ...customButton,
                linkText: e.target.value
              })}
              placeholder="e.g., My Portfolio"
              className="
                rounded-xl 
                border-2 
                border-blue-100/50 
                dark:border-gray-700/50 
                focus:border-blue-300 
                dark:focus:border-blue-600
                transition-all
                duration-300
                ease-in-out
              "
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Link to Redirect
            </Label>
            <Input
            autoComplete="nope"
              value={customButton.linkUrl}
              onChange={(e) => setCustomButton({
                ...customButton,
                linkUrl: e.target.value
              })}
              placeholder="https://yourwebsite.com"
              className="
                rounded-xl 
                border-2 
                border-blue-100/50 
                dark:border-gray-700/50 
                focus:border-blue-300 
                dark:focus:border-blue-600
                transition-all
                duration-300
                ease-in-out
              "
            />
          </div>
        </div>
        <div className="flex items-center space-x-3">
          {renderShowOnProfileCheckbox(
            ensureBoolean(customButton.showOnProfile),
            (checked) => setCustomButton({
              ...customButton,
              showOnProfile: checked
            }),
            "custom-button-show"
          )}
        </div>
        {customButton.linkText && customButton.linkUrl && (
          <motion.div

            className="mt-4 flex items-center rounded-xl bg-blue-50/50 p-3 space-x-4 dark:bg-gray-800/30"
          >
            <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Button Preview
            </Label>
            <Button
              onClick={() => window.open(customButton.linkUrl, '_blank')}
              className="
                inline-flex 
                items-center 
                bg-gradient-to-r 
                from-blue-500 
                to-purple-600 
                text-white 
                hover:from-blue-600 
                hover:to-purple-700
                px-4 
                py-2 
                rounded-xl 
                text-sm 
                font-medium
                shadow-md 
                hover:shadow-lg 
                transition-all 
                duration-300 
                ease-in-out
                group
              "
            >
              {customButton.linkText}
              <ArrowUpRight className="ml-2 h-4 w-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Button>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );

  const renderAddButton = (
    onClick: () => void,
    icon: React.ReactNode,
    text: string,
    color?: string
  ) => (
      <div>
        <div>hiren</div>
        <Button
            variant="outline"
            onClick={onClick}
            className={`
        ${buttonStyles.addButton} 
        ${color ? `text-${color}-600 dark:text-${color}-400` : ''}
      `}
        >
          <BadgePlus />
          {text}
        </Button>
      </div>

  );

  return (
    <motion.div className="mx-auto p-[25px]">
      <div className="mb-[10px]">
        <PageHeading
          required={true}
          req={false}
          path="/user/settings"
          title="Contact Details"
          icon={User}
          description=""
          iconColor="text-blue-700"
          mainTitleStyle="text-blue-700 text-[30px] font-medium"
          backIconStyle="text-blue-700"
        ></PageHeading>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-6 md:col-span-3">
          {/* Phone Numbers Section */}
          <Card className="w-full rounded-[16px] border border-gray-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl font-medium text-gray-800 dark:text-white">
                <Phone className="mr-3 h-6 w-6 text-blue-500" />
                Phone Numbers
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Manage your contact phone numbers
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {phoneNumbers.map(renderPhoneNumberInput)}
              {renderAddButton(
                addPhoneNumber,
                <Plus />,
                "Add Phone Number",
                "blue"
              )}
            </CardContent>
          </Card>

          {/* Emails Section */}
          <Card className="w-full rounded-[16px] border border-gray-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl font-medium text-gray-800 dark:text-white">
                <Mail className="mr-3 h-6 w-6 text-purple-500" />
                Email Addresses
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Manage your contact email addresses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {emails.map(renderEmailInput)}
              {renderAddButton(
                addEmail,
                <Plus />,
                "Add Email Address",
                "purple"
              )}
            </CardContent>
          </Card>

          {/* Current Locations Section */}
          <Card className="w-full rounded-[16px] border border-gray-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl font-medium text-gray-800 dark:text-white">
                <MapPin className="mr-3 h-6 w-6 text-green-500" />
                Current Locations
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Add and manage your current locations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {locations.map(renderLocationInput)}
              {renderAddButton(
                addLocation,
                <Plus />,
                "Add Location",
                "green"
              )}
            </CardContent>
          </Card>

          {/* Websites Section */}
          <Card className="w-full rounded-[16px] border border-gray-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl font-medium text-gray-800 dark:text-white">
                <Globe className="mr-3 h-6 w-6 text-teal-500" />
                Websites
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Manage your professional websites
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {websites.map(renderWebsiteInput)}
              {renderAddButton(
                () => setWebsites([...websites, { type: "", url: "", showOnProfile: false }]),
                <Plus />,
                "Add Website",
                "teal"
              )}
            </CardContent>
          </Card>

          {/* Social Links Section */}
          <Card className="w-full rounded-[16px] border border-gray-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl font-medium text-gray-800 dark:text-white">
                <ArrowUpRight className="mr-3 h-6 w-6 text-indigo-500" />
                Social Links
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Manage your social media profiles
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {socialLinks.map(renderSocialLinkInput)}
              {renderAddButton(
                () => setSocialLinks([...socialLinks, { platform: "", url: "", showOnProfile: false }]),
                <Plus />,
                "Add Social Link",
                "indigo"
              )}
            </CardContent>
          </Card>

          {/* Custom Button Section */}
          <Card className="w-full rounded-[16px] border border-gray-100 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl font-medium text-gray-800 dark:text-white">
                <ShieldCheck className="mr-3 h-6 w-6 text-orange-500" />
                Custom Button
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Create a custom button for your profile
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Link Text
                  </Label>
                  <Input
                  autoComplete="nope"
                    value={customButton.linkText}
                    onChange={(e) => setCustomButton({
                      ...customButton,
                      linkText: e.target.value
                    })}
                    placeholder="Contact Me"
                    className="
                        rounded-xl 
                        border-2 
                        border-blue-100/50 
                        dark:border-gray-700/50 
                        focus:border-blue-300 
                        dark:focus:border-blue-600
                        transition-all
                        duration-300
                        ease-in-out
                      "
                  />
                </div>
                <div>
                  <Label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Link URL
                  </Label>
                  <Input
                  autoComplete="nope"
                    value={customButton.linkUrl}
                    onChange={(e) => setCustomButton({
                      ...customButton,
                      linkUrl: e.target.value
                    })}
                    placeholder="https://example.com/contact"
                    className="
                        rounded-xl 
                        border-2 
                        border-blue-100/50 
                        dark:border-gray-700/50 
                        focus:border-blue-300 
                        dark:focus:border-blue-600
                        transition-all
                        duration-300
                        ease-in-out
                      "
                  />
                </div>
                <div className="flex items-center space-x-3">
                  {renderShowOnProfileCheckbox(
                    ensureBoolean(customButton.showOnProfile),
                    (checked) => setCustomButton({
                      ...customButton,
                      showOnProfile: checked
                    }),
                    "custom-button-show"
                  )}
                </div>
                {customButton.linkText && customButton.linkUrl && (
                  <motion.div

                    className="mt-4 flex items-center rounded-xl bg-blue-50/50 p-3 space-x-4 dark:bg-gray-800/30"
                  >
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Button Preview
                    </Label>
                    <Button
                      onClick={() => window.open(customButton.linkUrl, '_blank')}
                      className="
                          inline-flex 
                          items-center 
                          bg-gradient-to-r 
                          from-blue-500 
                          to-purple-600 
                          text-white 
                          hover:from-blue-600 
                          hover:to-purple-700
                          px-4 
                          py-2 
                          rounded-xl 
                          text-sm 
                          font-medium 
                          shadow-md 
                          hover:shadow-lg 
                          transition-all 
                          duration-300 
                          ease-in-out
                          group
                        "
                    >
                      {customButton.linkText}
                      <ArrowUpRight className="ml-2 h-4 w-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </Button>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="mt-8 flex justify-between space-x-6">
        <Button
          variant="outline"
          className={`${buttonStyles.actionButton} 
              border-2 
              border-gray-200 
              dark:border-gray-700 
              text-gray-700 
              dark:text-gray-300 
              hover:bg-gray-50 
              dark:hover:bg-gray-800
            `}
        >
          <Trash2 className="mr-2 h-5 w-5 text-gray-500 transition-colors group-hover:text-red-500" />
          Reset Changes
        </Button>
        <Button
          className={`${buttonStyles.actionButton}
              bg-gradient-to-r 
              from-blue-600 
              to-purple-600 
              text-white 
              hover:from-blue-700 
              hover:to-purple-700
              shadow-xl 
              hover:shadow-2xl
            `}
        >
          Save All Changes
          <CheckCircle className="ml-2 h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
        </Button>
      </div>
    </motion.div>
  );
}
