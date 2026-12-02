import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import SiteHeader from "@/components/ui/site-header";


const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Twisted Rose Productions",
  description: "Twisted Rose Productions is a production company that produces Fiction podcasts. They are best known for their podcast series 'Rosen Family Files' In the works they have a fiction podcast based on the Hellborn ttrpg system by Studio Hex.",}
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full", "font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col">

        <SiteHeader />  
        {children}
      </body>
    </html>
  );
}
