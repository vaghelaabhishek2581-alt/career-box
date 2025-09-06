import React, { useState } from 'react'
import { 
  Share2, 
  Link2, 
  Copy, 
  Twitter, 
  Linkedin, 
  Facebook, 
  Instagram, 
} from 'lucide-react'
import { DialogWrapper } from '@/components/ui/dialog-wrapper'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { ShareProfileDialogProps, SocialShareLink } from '@/types/user'

export function ShareProfileDialog({ 
  open, 
  onOpenChange, 
  profileUrl,
  onCopy,
  onShare 
}: ShareProfileDialogProps) {
  const [copied, setCopied] = useState(false)

  const socialShareLinks: SocialShareLink[] = [
    { 
      name: 'Twitter', 
      icon: Twitter, 
      color: 'text-blue-400',
      shareUrl: `https://twitter.com/intent/tweet?url=${encodeURIComponent(profileUrl)}`
    },
    { 
      name: 'LinkedIn', 
      icon: Linkedin, 
      color: 'text-blue-600',
      shareUrl: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`
    },
    { 
      name: 'Facebook', 
      icon: Facebook, 
      color: 'text-blue-700',
      shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(profileUrl)}`
    },
    { 
      name: 'Instagram', 
      icon: Instagram, 
      color: 'text-pink-500',
      shareUrl: `https://www.instagram.com/?url=${encodeURIComponent(profileUrl)}`
    },
    // { 
    //   name: 'Telegram', 
    //   icon: Telegram, 
    //   color: 'text-blue-400',
    //   shareUrl: `https://telegram.me/share/url?url=${encodeURIComponent(profileUrl)}`
    // },
    // { 
    //   name: 'WhatsApp', 
    //   icon: WhatsApp, 
    //   color: 'text-green-500',
    //   shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(profileUrl)}`
    // },
    // { 
    //   name: 'X', 
    //   icon: X, 
    //   color: 'text-blue-500',
    //   shareUrl: `https://x.com/intent/tweet?url=${encodeURIComponent(profileUrl)}`
    // }
  ]

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(profileUrl)
    onCopy?.(profileUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSocialShare = (platform: string, shareUrl: string) => {
    onShare?.(platform)
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Share Your Profile"
      description="Expand your professional network by sharing your profile"
      icon={<Share2 />}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        {/* Profile URL */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700">
            <Link2 className="mr-2 w-4 h-4 text-blue-500" />
            Profile Link
          </Label>
          <div className="relative">
            <Input 
            autoComplete="nope"
              value={profileUrl}
              readOnly
              className="
                rounded-xl 
                border-2 
                border-blue-100/50 
                pr-12 
                focus:border-blue-300 
                transition-all
                hover:shadow-sm
              "
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              onClick={handleCopyUrl}
            >
              {copied ? (
                <span className="text-green-600 text-xs font-medium">Copied!</span>
              ) : (
                <Copy className="w-5 h-5 text-gray-500 hover:text-blue-600" />
              )}
            </Button>
          </div>
        </div>

        {/* Social Share Buttons */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700">
            <Share2 className="mr-2 w-4 h-4 text-green-500" />
            Share on Social Media
          </Label>
          <div className="flex justify-between space-x-2">
            {socialShareLinks.map((platform) => (
              <Button
                key={platform.name}
                variant="outline"
                className={`
                  flex-1 
                  rounded-xl 
                  border-2 
                  ${platform.color} 
                  border-transparent 
                  bg-blue-50 
                  hover:bg-blue-100 
                  hover:border-blue-300 
                  transition-all
                `}
                onClick={() => handleSocialShare(platform.name, platform.shareUrl)}
              >
                <platform.icon className="mr-2 w-5 h-5" />
                {platform.name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </DialogWrapper>
  )
}
