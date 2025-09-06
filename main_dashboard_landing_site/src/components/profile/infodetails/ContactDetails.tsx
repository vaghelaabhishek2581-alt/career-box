"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  Globe,
  Plus,
  Trash2,
  CheckCircle,
  MapPin,
  Share2,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PhoneInput } from "@/components/ui/phone-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PhoneNumber,
  EmailContact,
  Website,
  Location,
  SocialLink,
  CustomButton,
  WEBSITE_TYPES,
  COUNTRIES,
  SOCIAL_PLATFORMS,
  ContactDetailsProps,
} from "@/types/user";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { updateContactInformation } from "@/store/slices/profileSlice";

export function ContactDetails() {
  const {
    profileInformation: { contactDetails },
  } = useAppSelector((state) => state.profile.profile);
  const initialData = {
    emailAddresses: contactDetails.emailAddresses
      ? contactDetails.emailAddresses
      : [],
    phoneNumbers: contactDetails.phoneNumbers
      ? contactDetails.phoneNumbers
      : [],
    socialLinks: contactDetails.socialLinks ? contactDetails.socialLinks : [],
    websites: contactDetails.socialLinks ? contactDetails.websites : [],
    locations: contactDetails.locations ? contactDetails.locations : [],
    customButton: contactDetails.customButton
      ? contactDetails.customButton
      : {},
  };

  const [phoneNumbers, setPhoneNumbers] = useState<PhoneNumber[]>(
    initialData.phoneNumbers || [
      {
        number: "",
        countryCode: "+1",
        verified: false,
        showOnProfile: false,
      },
    ]
  );

  const [emails, setEmails] = useState<EmailContact[]>(
    initialData.emailAddresses || [
      {
        email: "",
        verified: false,
        showOnProfile: false,
      },
    ]
  );

  const [websites, setWebsites] = useState<Website[]>(
    initialData.websites || [
      {
        type: "Personal Blog",
        url: "",
        showOnProfile: false,
      },
    ]
  );

  const [locations, setLocations] = useState<Location[]>(
    initialData.locations || [
      {
        city: "",
        country: "",
        showOnProfile: false,
      },
    ]
  );

  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(
    initialData.socialLinks || [
      {
        platform: "LinkedIn",
        url: "",
        showOnProfile: false,
      },
    ]
  );

  const [customButton, setCustomButton] = useState<CustomButton>(
    initialData.customButton || {
      linkText: "",
      linkUrl: "",
      showOnProfile: false,
    }
  );
  // Create validation schema that matches the EmailContact interface
  const emailValidationSchema = z.object({
    email: z.string().email("Invalid email address"),
    verified: z.boolean().default(false),
    showOnProfile: z.boolean().default(false),
  });

  const emailForm = useForm<EmailContact>({
    resolver: zodResolver(emailValidationSchema),
    defaultValues: {
      email: "",
      verified: false,
      showOnProfile: false,
    },
  });

  const addPhoneNumber = () => {
    setPhoneNumbers([
      ...phoneNumbers,
      {
        number: "",
        countryCode: "+1",
        verified: false,
        showOnProfile: false,
      },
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
        showOnProfile: false,
      },
    ]);
  };

  const removeEmail = (index: number) => {
    const newEmails = [...emails];
    newEmails.splice(index, 1);
    setEmails(newEmails);
  };

  const addWebsite = () => {
    setWebsites([
      ...websites,
      {
        type: "Personal Blog",
        url: "",
        showOnProfile: false,
      },
    ]);
  };

  const removeWebsite = (index: number) => {
    const newWebsites = [...websites];
    newWebsites.splice(index, 1);
    setWebsites(newWebsites);
  };

  const addLocation = () => {
    setLocations([
      ...locations,
      {
        city: "",
        country: "",
        showOnProfile: false,
      },
    ]);
  };

  const removeLocation = (index: number) => {
    const newLocations = [...locations];
    newLocations.splice(index, 1);
    setLocations(newLocations);
  };

  const addSocialLink = () => {
    setSocialLinks([
      ...socialLinks,
      {
        platform: "LinkedIn",
        url: "",
        showOnProfile: false,
      },
    ]);
  };

  const removeSocialLink = (index: number) => {
    const newSocialLinks = [...socialLinks];
    newSocialLinks.splice(index, 1);
    setSocialLinks(newSocialLinks);
  };

  const updateWebsiteShowOnProfile = (index: number, checked: boolean) => {
    const newWebsites = [...websites];
    newWebsites[index].showOnProfile = checked;
    setWebsites(newWebsites);
  };

  const updateLocationShowOnProfile = (index: number, checked: boolean) => {
    const newLocations = [...locations];
    newLocations[index].showOnProfile = checked;
    setLocations(newLocations);
  };

  const updateSocialLinkShowOnProfile = (index: number, checked: boolean) => {
    const newSocialLinks = socialLinks.map((link, idx) =>
      idx === index ? { ...link, showOnProfile: checked } : link
    );
    setSocialLinks(newSocialLinks);
  };

  const renderVerifyButton = (
    verified: boolean | undefined,
    onVerify?: () => void
  ) => {
    if (verified) {
      return (
        <div
          className={`
            inline-flex 
            items-center 
            px-3 
            py-1 
            text-xs 
            font-medium 
            rounded-full 
            bg-green-50 
            text-green-600 
            dark:bg-green-900/30 
            dark:text-green-400 
            border 
            border-green-200 
            dark:border-green-800/50
          `}
        >
          <CheckCircle className="w-4 h-4 mr-1" />
          Verified
        </div>
      );
    }

    return (
      <Button
        variant="outline"
        size="sm"
        className={`
          inline-flex 
          items-center 
          px-3 
          py-1 
          text-xs 
          font-medium 
          rounded-full 
          bg-blue-50 
          text-blue-600 
          dark:bg-blue-900/30 
          dark:text-blue-400 
          hover:bg-blue-100 
          dark:hover:bg-blue-900/50 
          border 
          border-blue-200 
          dark:border-blue-800/50
        `}
        onClick={onVerify}
      >
        <ShieldCheck className="w-4 h-4 mr-1 opacity-70 group-hover:opacity-100 transition-opacity" />
        Verify
      </Button>
    );
  };
  const dispatch = useAppDispatch();
  const handleSubmit = () => {
    dispatch(
      updateContactInformation({
        phoneNumbers,
        emailAddresses: emails,
        websites,
        locations,
        socialLinks,
        customButton,
      })
    );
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

  const renderCustomButtonPreview = () => (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Link Text
          </Label>
          <Input
            autoComplete="nope"
            value={customButton.linkText}
            onChange={(e) =>
              setCustomButton({
                ...customButton,
                linkText: e.target.value,
              })
            }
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
            onChange={(e) =>
              setCustomButton({
                ...customButton,
                linkUrl: e.target.value,
              })
            }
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
          customButton.showOnProfile ?? false,
          (checked) =>
            setCustomButton({
              ...customButton,
              showOnProfile: checked,
            }),
          "custom-button-show"
        )}
      </div>
      {customButton.linkText && customButton.linkUrl && (
        <div className="mt-4 flex items-center space-x-4 bg-blue-50/50 dark:bg-gray-800/30 p-3 rounded-xl">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Button Preview
          </Label>
          <Button
            onClick={() => window.open(customButton.linkUrl, "_blank")}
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
            <ArrowUpRight className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <Form {...emailForm}>
      <form
        autoComplete="off"
        onSubmit={emailForm.handleSubmit(handleSubmit)}
        className="space-y-8"
      >
        <Card className="bg-white dark:bg-gray-800 shadow-lg rounded-3xl">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Mail className="mr-3 text-blue-600" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Phone Numbers Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium flex items-center">
                  <Phone className="mr-2 text-gray-500" /> Phone Numbers
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addPhoneNumber}
                  className="flex items-center gap-2 rounded-xl"
                >
                  <Plus className="w-4 h-4" /> Add Phone
                </Button>
              </div>
              {phoneNumbers.map((phone, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
                >
                  <div className="col-span-2">
                    <PhoneInput
                      value={phone.number}
                      onChange={(value) => {
                        const newPhoneNumbers = [...phoneNumbers];
                        newPhoneNumbers[index].number = value;
                        setPhoneNumbers(newPhoneNumbers);
                      }}
                      className="rounded-xl"
                      error={
                        phone.number.length > 0 && phone.number.length < 10
                          ? "Invalid phone number"
                          : undefined
                      }
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    {renderVerifyButton(phone.verified, () => {
                      const newPhoneNumbers = [...phoneNumbers];
                      newPhoneNumbers[index].verified = true;
                      setPhoneNumbers(newPhoneNumbers);
                    })}

                    {phoneNumbers.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removePhoneNumber(index)}
                        className="rounded-full"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Emails Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium flex items-center">
                  <Mail className="mr-2 text-gray-500" /> Email Addresses
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addEmail}
                  className="flex items-center gap-2 rounded-xl"
                >
                  <Plus className="w-4 h-4" /> Add Email
                </Button>
              </div>
              {emails.map((email, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
                >
                  <div className="col-span-2">
                    <Input
                      autoComplete="nope"
                      type="email"
                      placeholder="you@example.com"
                      value={email.email}
                      onChange={(e) => {
                        const newEmails = emails.map((em, idx) =>
                          idx === index ? { ...em, email: e.target.value } : em
                        );
                        setEmails(newEmails);
                      }}
                      className="
                        rounded-xl 
                        w-full 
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
                  <div className="flex items-center space-x-2">
                    {renderVerifyButton(email.verified, () => {
                      const newEmails = [...emails];
                      newEmails[index].verified = true;
                      setEmails(newEmails);
                    })}

                    {emails.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removeEmail(index)}
                        className="rounded-full"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Websites Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium flex items-center">
                  <Globe className="mr-2 text-gray-500" /> Websites
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addWebsite}
                  className="flex items-center gap-2 rounded-xl"
                >
                  <Plus className="w-4 h-4" /> Add Website
                </Button>
              </div>
              {websites.map((website, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
                >
                  <div className="col-span-1">
                    <Select
                      value={website.type}
                      onValueChange={(value) => {
                        const newWebsites = websites.map((site, idx) =>
                          idx === index ? { ...site, type: value } : site
                        );
                        setWebsites(newWebsites);
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select website type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {WEBSITE_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-1">
                    <Input
                      autoComplete="nope"
                      type="url"
                      placeholder="https://www.example.com"
                      value={website.url}
                      onChange={(e) => {
                        const newWebsites = [...websites];
                        newWebsites[index].url = e.target.value;
                        setWebsites(newWebsites);
                      }}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    {renderShowOnProfileCheckbox(
                      website.showOnProfile ?? false,
                      (checked) => updateWebsiteShowOnProfile(index, checked),
                      `website-show-${index}`
                    )}
                    {websites.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removeWebsite(index)}
                        className="rounded-full"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Locations Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium flex items-center">
                  <MapPin className="mr-2 text-gray-500" /> Locations
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addLocation}
                  className="flex items-center gap-2 rounded-xl"
                >
                  <Plus className="w-4 h-4" /> Add Location
                </Button>
              </div>
              {locations.map((location, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
                >
                  <div className="col-span-1">
                    <Input
                      autoComplete="nope"
                      type="text"
                      placeholder="City"
                      value={location.city}
                      onChange={(e) => {
                        const newLocations = [...locations];
                        newLocations[index].city = e.target.value;
                        setLocations(newLocations);
                      }}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="col-span-1">
                    <Select
                      value={location.country}
                      onValueChange={(value) => {
                        const newLocations = locations.map((loc, locIndex) =>
                          locIndex === index ? { ...loc, country: value } : loc
                        );
                        setLocations(newLocations);
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {COUNTRIES.map((country) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    {renderShowOnProfileCheckbox(
                      location.showOnProfile ?? false,
                      (checked) => updateLocationShowOnProfile(index, checked),
                      `location-show-${index}`
                    )}
                    {locations.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removeLocation(index)}
                        className="rounded-full"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium flex items-center">
                  <Share2 className="mr-2 text-gray-500" /> Social Links
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addSocialLink}
                  className="flex items-center gap-2 rounded-xl"
                >
                  <Plus className="w-4 h-4" /> Add Social Link
                </Button>
              </div>
              {socialLinks.map((socialLink, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
                >
                  <div className="col-span-1">
                    <Select
                      value={socialLink.platform}
                      onValueChange={(value) => {
                        const newSocialLinks = [...socialLinks];
                        newSocialLinks[index].platform = value;
                        setSocialLinks(newSocialLinks);
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select platform" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {SOCIAL_PLATFORMS.map((platform) => (
                          <SelectItem key={platform} value={platform}>
                            {platform}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-1">
                    <Input
                      autoComplete="nope"
                      type="url"
                      placeholder="https://www.example.com/profile"
                      value={socialLink.url}
                      onChange={(e) => {
                        const newSocialLinks = [...socialLinks];
                        newSocialLinks[index].url = e.target.value;
                        setSocialLinks(newSocialLinks);
                      }}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    {renderShowOnProfileCheckbox(
                      socialLink.showOnProfile ?? false,
                      (checked) =>
                        updateSocialLinkShowOnProfile(index, checked),
                      `social-show-${index}`
                    )}
                    {socialLinks.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removeSocialLink(index)}
                        className="rounded-full"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Button Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium flex items-center">
                  <Share2 className="mr-2 text-gray-500" /> Custom Profile
                  Button
                </h3>
              </div>
              {renderCustomButtonPreview()}
            </div>

            {/* Save Button */}
            <div className="flex justify-end mt-6">
              <Button onClick={handleSubmit} className="rounded-xl">
                Save Changes
              </Button>
            </div>
            {/* Save Button */}
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
