import type { Metadata } from "next"; 
import "./globals.css"; 
import localFont from 'next/font/local'; 
import { cn } from "@/lib/utils"; 
import 'easymde/dist/easymde.min.css' 
import { Toaster } from "@/components/ui/sonner";
// 1. We removed the missing local Geist configurations completely

const workSans = localFont({ 
  src: [ 
    { path: './fonts/WorkSans-Black.ttf', weight: '900', style: 'normal' }, 
    { path: './fonts/WorkSans-ExtraBold.ttf', weight: '800', style: 'normal' }, 
    { path: './fonts/WorkSans-Bold.ttf', weight: '700', style: 'normal' }, 
    { path: './fonts/WorkSans-SemiBold.ttf', weight: '600', style: 'normal' }, 
    { path: './fonts/WorkSans-Medium.ttf', weight: '500', style: 'normal' }, 
    { path: './fonts/WorkSans-Regular.ttf', weight: '400', style: 'normal' }, 
    { path: './fonts/WorkSans-Light.ttf', weight: '300', style: 'normal' }, 
    { path: './fonts/WorkSans-ExtraLight.ttf', weight: '200', style: 'normal' }, 
    { path: './fonts/WorkSans-thin.ttf', weight: '100', style: 'normal' } 
  ], 
  variable: '--font-work-sans', 
});

export const metadata: Metadata = { 
  title: "PITCH YOUR STARTUP", 
  description: "pitch, vote and grow", 
}; 

export default function RootLayout({ 
  children, 
}: Readonly<{ 
  children: React.ReactNode; 
}>) { 
  return ( 
    // 3. Changed default class directly to system sans-serif fallback strings
    <html lang="en" className={cn("min-h-full font-sans antialiased", workSans.variable)}> 
      <body className="min-h-screen flex flex-col">{children}
        <Toaster />
        </body> 
    </html> 
  ); 
}
