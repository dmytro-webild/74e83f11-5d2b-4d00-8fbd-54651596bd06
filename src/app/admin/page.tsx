"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import { Activity, DollarSign, Package, Phone } from "lucide-react";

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

  <div id="feature" data-section="feature">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="لوحة تحكم المشرف: الميزات الرئيسية"
      description="إدارة شاملة لمتجرك ومراقبة الأداء بفعالية وسهولة."
      features={[
        {
          title: "إدارة المنتجات",
          icon: Package,
          imageSrc: "http://img.b2bpic.net/free-photo/sophisticated-tea-party-assortment_23-2149045913.jpg",
          imageAlt: "wide range of luxury gold jewelry collection",
        },
        {
          title: "تحديث أسعار الذهب",
          icon: DollarSign,
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-vintage-broadcast-radio-receiver-flowers_23-2148695306.jpg?_wi=2",
          imageAlt: "wide range of luxury gold jewelry collection",
        },
        {
          title: "سجل الأنشطة",
          icon: Activity,
          imageSrc: "http://img.b2bpic.net/free-photo/view-luxurious-golden-ring-with-dry-plant_23-2150329707.jpg",
          imageAlt: "wide range of luxury gold jewelry collection",
        },
        {
          title: "إدارة معلومات الاتصال",
          icon: Phone,
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-gold-chain-presentation-rocks_52683-91626.jpg",
          imageAlt: "wide range of luxury gold jewelry collection",
        },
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
          id: "admin-metric-1",
          value: "250+",
          title: "منتج",
          items: [
            "عدد المنتجات في الكتالوج",
          ],
        },
        {
          id: "admin-metric-2",
          value: "1200+",
          title: "نقرة حجز",
          items: [
            "إجمالي نقرات طلب الحجز",
          ],
        },
        {
          id: "admin-metric-3",
          value: "7000+",
          title: "مشاهدة منتج",
          items: [
            "إجمالي مشاهدات تفاصيل المنتجات",
          ],
        },
      ]}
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
