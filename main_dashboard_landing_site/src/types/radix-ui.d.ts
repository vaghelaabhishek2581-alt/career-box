declare module '@radix-ui/themes' {
  import * as React from 'react'
  
  export interface ThemeProps {
    children: React.ReactNode;
    appearance?: 'inherit' | 'light' | 'dark';
    accentColor?: string;
    grayColor?: string;
    panelBackground?: string;
    scaling?: 'inherit' | '90%' | '95%' | '100%' | '105%' | '110%';
    radius?: 'none' | 'small' | 'medium' | 'large' | 'full';
  }

  export const Theme: React.FC<ThemeProps>;
  export const Box: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Flex: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const Text: React.FC<React.HTMLAttributes<HTMLSpanElement>>;
} 