import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton,  } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import '@stream-io/video-react-sdk/dist/css/styles.css';
import 'react-datepicker/dist/react-datepicker.css'

const interSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Video Conference",
  description: "App Developed to suit your Video meetings",
  icons: {
    icon: '/icons/logo.svg'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClerkProvider appearance={{
        layout: {
          logoImageUrl: '/icons/yoom-logo.svg', 
          socialButtonVariant: 'iconButton'
        },
        variables: {
          colorText: '#fff',
          colorPrimary: '#0E78F9',
          colorBackground: '#1c1f2e',
          colorInputBackground: '#252a41',
          colorInputText: '#fff'
        }
      }}>
      <body
        className={`${interSans.className} bg-dark-2`}
      >
        <Show when="signed-out">
              <SignInButton />
              <SignUpButton>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
          </Show>
        {children}
        <Toaster />
      </body>
    </ClerkProvider>
    </html>
  );
}
