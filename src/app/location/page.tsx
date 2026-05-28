"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBase from '@/components/sections/footer/FooterBase';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "الرئيسية",
          id: "/",
        },
        {
          name: "المنتجات",
          id: "/products",
        },
        {
          name: "تفصيل حسب الطلب",
          id: "/custom-design",
        },
        {
          name: "موقعنا",
          id: "/location",
        },
        {
          name: "تواصل معنا",
          id: "/contact",
        },
      ]}
      brandName="مجوهرات أبو ضيف الله"
      button={{
        text: "طلب وحجز",
        onClick: "() => alert('Reservation modal should open here')",
      }}
    />
  </div>

  <div id="detailed-location" data-section="detailed-location">
      <MediaAbout
      useInvertedBackground={false}
      title="تفاصيل موقعنا وساعات العمل"
      description="يسعدنا استقبالكم في متجرنا الكائن في صنعاء، اليمن. إليكم تفاصيل العنوان وخريطة الوصول وساعات العمل لزيارتكم المريحة والاطلاع على أحدث مجموعاتنا."
      tagAnimation="none"
      buttons={[
        {
          text: "فتح الاتجاهات على خرائط Google",
          href: "https://maps.app.goo.gl/AvKgdwMsh3wGGVJ17",
        },
      ]}
      buttonAnimation="none"
      imageSrc="http://img.b2bpic.net/free-photo/mobile-phone-tourist-poland-maps_23-2148232473.jpg"
      imageAlt="موقع محل مجوهرات أبو ضيف الله على الخريطة"
    />
  </div>

  <div id="trust-metrics" data-section="trust-metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "metric-1",
          value: "10+",
          title: "سنوات خبرة",
          items: [
            "خبرة متراكمة في سوق الذهب",
          ],
        },
        {
          id: "metric-2",
          value: "5000+",
          title: "عميل سعيد",
          items: [
            "العديد من العملاء الراضين",
          ],
        },
        {
          id: "metric-3",
          value: "100%",
          title: "جودة وأمانة",
          items: [
            "التزام تام بأعلى المعايير",
          ],
        },
      ]}
      title="أرقام تتحدث عن الثقة"
      description="نفخر بخدمة عملائنا على مر السنين وتحقيق رضاهم التام، مع الالتزام بأعلى معايير الجودة والأمانة."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "روابط سريعة",
          items: [
            {
              label: "الرئيسية",
              href: "/",
            },
            {
              label: "المنتجات",
              href: "/products",
            },
            {
              label: "تفصيل حسب الطلب",
              href: "/custom-design",
            },
          ],
        },
        {
          title: "خدماتنا",
          items: [
            {
              label: "أسعار الذهب",
              href: "#gold-prices",
            },
            {
              label: "الحجز والطلبات",
              href: "#",
            },
            {
              label: "سياسة الخصوصية",
              href: "#",
            },
          ],
        },
        {
          title: "تواصل معنا",
          items: [
            {
              label: "موقعنا",
              href: "/location",
            },
            {
              label: "واتساب",
              href: "#",
            },
            {
              label: "اتصل بنا",
              href: "#",
            },
          ],
        },
      ]}
      logoText="مجوهرات أبو ضيف الله"
      copyrightText="© 2024 مجوهرات أبو ضيف الله. جميع الحقوق محفوظة."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
