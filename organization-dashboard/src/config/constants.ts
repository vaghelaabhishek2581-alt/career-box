export const APP_CONFIG = {
  name: 'CareerBox Business',
  description: 'Business Management Platform',
  version: '1.0.0'
}
export const API_URL = 'https://api.careerbox.in'
//export const API_URL = 'http://localhost:6001'
export const ASSET_PATHS = {
  images: {
    // Logos and branding
    logo: {
      default: '/assets/images/logo.png',
      dark: '/assets/images/logo-dark.png',
      icon: '/favicon.ico'
    },
    // Dashboard assets
    dashboard: {
      icons: {
        leads: '/assets/images/dashboard/icons/leads.svg',
        courses: '/assets/images/dashboard/icons/courses.svg',
        campaigns: '/assets/images/dashboard/icons/campaigns.svg',
        settings: '/assets/images/dashboard/icons/settings.svg',
        revenue: '/assets/images/dashboard/icons/revenue.svg',
        users: '/assets/images/dashboard/icons/users.svg',
        analytics: '/assets/images/dashboard/icons/analytics.svg',
        events: '/assets/images/dashboard/icons/events.svg'
      },
      placeholders: {
        profile: '/images/dashboard/placeholders/kiwi.png',
        cover: '/images/dashboard/placeholders/cover.png',
        course: '/images/dashboard/placeholders/course.png',
        event: '/images/dashboard/placeholders/event.png'
      }
    },
    // Marketing assets
    marketing: {
      banners: {
        workshop: '/assets/images/marketing/workshop-banner.jpg',
        webinar: '/assets/images/marketing/webinar-banner.jpg',
        counseling: '/assets/images/marketing/counseling-banner.jpg'
      },
      backgrounds: {
        hero: '/assets/images/marketing/hero-bg.jpg',
        cta: '/assets/images/marketing/cta-bg.jpg'
      }
    }
  },
  // Add other asset types here (videos, documents, etc.)
  videos: {
    tutorials: {
      welcome: '/assets/videos/welcome.mp4',
      dashboard: '/assets/videos/dashboard-tutorial.mp4'
    }
  }
}

export const API_ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout'
  },
  dashboard: {
    stats: '/api/dashboard/stats',
    activities: '/api/dashboard/activities',
    leads: '/api/dashboard/leads'
  }
  // Add other API endpoints
}

export const DEFAULT_META = {
  title: APP_CONFIG.name,
  description: APP_CONFIG.description,
  keywords: 'business management, education, courses, leads, campaigns'
}

export const FALLBACK_IMAGES = {
  avatar: ASSET_PATHS.images.dashboard.placeholders.profile,
  course: ASSET_PATHS.images.dashboard.placeholders.course,
  event: ASSET_PATHS.images.dashboard.placeholders.event
}
