import React, { useState, useEffect, useRef, ChangeEvent } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronDown } from "lucide-react"
import cn from "classnames"
const countries = [
  { name: "India", code: "IN", flag: "", dialCode: "+91" },
  { name: "United States", code: "US", flag: "", dialCode: "+1" },
  { name: "United Kingdom", code: "GB", flag: "", dialCode: "+44" },
  { name: "Canada", code: "CA", flag: "", dialCode: "+1" },
  { name: "Australia", code: "AU", flag: "", dialCode: "+61" },
  { name: "Singapore", code: "SG", flag: "", dialCode: "+65" },
  { name: "United Arab Emirates", code: "AE", flag: "", dialCode: "+971" },
]
interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string
  onChange: (value: string, event?: ChangeEvent<HTMLInputElement>) => void
  label?: string
  error?: string
  required?: boolean
  className?: string
}
export function PhoneInput({
  value,
  onChange,
  className,
  label = "",
  error,
  required = false,
  ...props
}: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/\D/g, '')
    onChange(numericValue, e)
  }
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <Label htmlFor="phone">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      <div className="flex w-[100%] relative" ref={dropdownRef}>
        <div
          className="flex items-center justify-start border border-r-0 border-input bg-background px-3 rounded-l-[8px] w-[25%] cursor-pointer hover:bg-accent transition-colors"
          onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
        >
          <span className="mr-2">{selectedCountry.flag}</span>
          <span className="text-sm font-medium">{selectedCountry.dialCode}</span>
          <ChevronDown className={`h-4 w-4 ml-2 transition-transform duration-200 ${isCountryDropdownOpen ? 'transform rotate-180' : ''}`} />
        </div>
        <div className="w-full">
          <Input
          autoComplete="nope"
            id="phone"
            placeholder="Enter your phone number"
            type="tel"
            pattern="[0-9]*"
            value={value}
            onChange={handlePhoneChange}
            className="rounded-r-[8px] w-full"
            required={required}
            {...props}
          />
        </div>
        {isCountryDropdownOpen && (
          <div className="absolute top-full left-0 mt-1 w-full bg-white border border-input rounded-[16px] shadow-lg z-10 max-h-[240px] overflow-y-auto">
            {countries.map((country, index) => (
              <div
                key={country.code}
                className={cn("flex items-center px-3 py-2 hover:bg-accent cursor-pointer transition-colors", {
                  'rounded-t-[16px]': index === 0,
                  'rounded-b-[16px]': index === countries.length - 1,
                })}
                onClick={() => {
                  setSelectedCountry(country)
                  setIsCountryDropdownOpen(false)
                }}
              >
                <span className="mr-2 text-lg">{country.flag}</span>
                <span className="text-sm">
                  {country.name} ({country.dialCode})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  )
}
