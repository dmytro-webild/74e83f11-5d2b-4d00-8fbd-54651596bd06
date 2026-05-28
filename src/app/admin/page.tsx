"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import FooterBase from '@/components/sections/footer/FooterBase';
// Removed specific Lucide icon imports (Package, DollarSign, Activity, Phone) as they are no longer used

const navItems = [
  { name: "الرئيسية", id: "/" },
  { name: "المنتجات", id: "/products" },
  { name: "تفصيل حسب الطلب", id: "/custom-design" },
  { name: "موقعنا", id: "/location" },
  { name: "تواصل معنا", id: "/contact" },
  { name: "Admin", id: "/admin" }
];

export default function AdminPage() {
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
            navItems={navItems}
            brandName="مجوهرات أبو ضيف الله"
            button={{
              text: "طلب وحجز",              onClick: () => alert('Reservation modal should open here'),
            }}
          />
        </div>

        <div id="feature" data-section="feature">
          <FeatureCardTwentyThree
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            title="لوحة تحكم المشرف: الميزات الرئيسية"
            description="إدارة شاملة لمتجرك ومراقبة الأداء بفعالية وسهولة."
            features={[
              {
                id: "admin-feature-1",                title: "إدارة المنتجات",                tags: ["إدارة", "منتجات"],
                imageSrc: "asset://product-catalog-hero",                imageAlt: "wide range of luxury gold jewelry collection"
              },
              {
                id: "admin-feature-2",                title: "تحديث أسعار الذهب",                tags: ["أسعار", "ذهب"],
                imageSrc: "asset://hero-jewelry-showcase",                imageAlt: "wide range of luxury gold jewelry collection"
              },
              {
                id: "admin-feature-3",                title: "سجل الأنشطة",                tags: ["سجل", "أنشطة"],
                imageSrc: "asset://featured-product-1",                imageAlt: "wide range of luxury gold jewelry collection"
              },
              {
                id: "admin-feature-4",                title: "إدارة معلومات الاتصال",                tags: ["إدارة", "اتصال"],
                imageSrc: "asset://featured-product-2",                imageAlt: "wide range of luxury gold jewelry collection"
              }
            ]}
          />
        </div>

        <div id="metric" data-section="metric">
          <MetricCardSeven
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            title="مقاييس الأداء الحالية"
            description="نظرة سريعة على أهم مؤشرات أداء متجرك الذهبي لضمان التطور المستمر."
            metrics={[
              {
                id: "admin-metric-1",                value: "250+",                title: "منتج",                items: ["عدد المنتجات في الكتالوج"]
              },
              {
                id: "admin-metric-2",                value: "1200+",                title: "نقرة حجز",                items: ["إجمالي نقرات طلب الحجز"]
              },
              {
                id: "admin-metric-3",                value: "7000+",                title: "مشاهدة منتج",                items: ["إجمالي مشاهدات تفاصيل المنتجات"]
              }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBase
            columns={[
              {
                title: "روابط سريعة",                items: [
                  { label: "الرئيسية", href: "/" },
                  { label: "المنتجات", href: "/products" },
                  { label: "تفصيل حسب الطلب", href: "/custom-design" }
                ]
              },
              {
                title: "خدماتنا",                items: [
                  { label: "أسعار الذهب", href: "#gold-prices" },
                  { label: "الحجز والطلبات", href: "#" },
                  { label: "سياسة الخصوصية", href: "#" }
                ]
              },
              {
                title: "تواصل معنا",                items: [
                  { label: "موقعنا", href: "/location" },
                  { label: "واتساب", href: "#" },
                  { label: "اتصل بنا", href: "#" }
                ]
              }
            ]}
            logoText="مجوهرات أبو ضيف الله"
            copyrightText="© 2024 مجوهرات أبو ضيف الله. جميع الحقوق محفوظة."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
