import {Inter} from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { AppContextProvider } from "@/context/AppContext";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "DeepSeek - AI",
  description: "I can solve any question",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <AppContextProvider>
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
      >
        <Toaster toastOptions={
          {
            success:{style:{backround:'black',color:'white'}},
            error:{tyle:{backround:'black',color:'white'}}
        
        }
        }/>
        {children}
      </body>
    </html>
    </AppContextProvider>
    </ClerkProvider>
  );
}
