import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'مجوهرات أبو ضيف الله | ذهب ومجوهرات وتفصيل حسب الطلب',
  description: 'تصفح منتجات الذهب والمجوهرات من مجوهرات أبو ضيف الله، مع إمكانية التفصيل حسب الطلب والحجز بعربون. أمانة وجودة تليق بثقتكم.',
  keywords: ["ذهب، مجوهرات، تفصيل ذهب، مجوهرات أبو ضيف الله، ذهب صنعاء، خواتم ذهب، أطقم ذهب، عيار 24، عيار 21، عيار 18، بيع وشراء ذهب، مجوهرات يمنية، متجر ذهب"],
  openGraph: {
    "title": "مجوهرات أبو ضيف الله | ذهب ومجوهرات وتفصيل حسب الطلب",
    "description": "تصفح منتجات الذهب والمجوهرات من مجوهرات أبو ضيف الله، مع إمكانية التفصيل حسب الطلب والحجز بعربون. أمانة وجودة تليق بثقتكم.",
    "url": "https://abudeifallahjewelry.com",
    "siteName": "مجوهرات أبو ضيف الله",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/luxury-vintage-broadcast-radio-receiver-flowers_23-2148695306.jpg",
        "alt": "عرض فاخر للمجوهرات الذهبية"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "مجوهرات أبو ضيف الله | ذهب ومجوهرات وتفصيل حسب الطلب",
    "description": "تصفح منتجات الذهب والمجوهرات من مجوهرات أبو ضيف الله، مع إمكانية التفصيل حسب الطلب والحجز بعربون. أمانة وجودة تليق بثقتكم.",
    "images": [
      "http://img.b2bpic.net/free-photo/luxury-vintage-broadcast-radio-receiver-flowers_23-2148695306.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
