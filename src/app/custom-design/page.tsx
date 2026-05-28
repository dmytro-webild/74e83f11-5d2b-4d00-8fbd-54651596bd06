"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBase from '@/components/sections/footer/FooterBase';

const navItems = [
  { name: "الرئيسية", id: "/" },
  { name: "المنتجات", id: "/products" },
  { name: "تفصيل حسب الطلب", id: "/custom-design" },
  { name: "موقعنا", id: "/location" },
  { name: "تواصل معنا", id: "/contact" },
  { name: "Admin", id: "/admin" }
];

export default function CustomDesignPage() {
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
              text: "طلب وحجز",              onClick: () => alert('Reservation modal should open here')
            }}
          />
        </div>

        <div id="custom-jewelry-detailed" data-section="custom-jewelry-detailed">
          <FeatureCardTwentyThree
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            features={[
              {
                id: "step-1",                title: "اختر الفكرة أو أرسل صورة مرجعية",                tags: ["إلهام", "تصميم"],
                imageSrc: "asset://custom-design-process__4",                imageAlt: "اختيار فكرة تصميم المجوهرات"
              },
              {
                id: "step-2",                title: "حدد العيار والميزانية التقريبية",                tags: ["عيار", "تكلفة"],
                imageSrc: "asset://custom-design-process__5",                imageAlt: "تحديد عيار الذهب والميزانية"
              },
              {
                id: "step-3",                title: "يراجع المحل التصميم والوزن",                tags: ["مراجعة", "تأكيد"],
                imageSrc: "asset://custom-design-process__6",                imageAlt: "مراجعة التصميم والوزن"
              },
              {
                id: "step-4",                title: "يتم الحجز بعربون ربع المبلغ",                tags: ["حجز", "عربون"],
                imageSrc: "asset://custom-design-process__7",                imageAlt: "حجز التصميم بعربون"
              },
              {
                id: "step-5",                title: "يتم التنفيذ والاستلام من المحل",                tags: ["تنفيذ", "استلام"],
                imageSrc: "asset://custom-design-process__8",                imageAlt: "تنفيذ واستلام المجوهرات"
              }
            ]}
            title="صمّم تحفتك الذهبية الخاصة"
            description="نحول أفكارك وتصاميمك الخاصة إلى مجوهرات ذهبية فريدة تعكس شخصيتك. اتبع خطواتنا البسيطة لتبدأ رحلة الإبداع."
            buttons={[
              {
                text: "ابدأ طلب التفصيل",                onClick: () => alert('Reservation modal for custom order should open here')
              }
            ]}
          />
        </div>

        <div id="custom-design-faq" data-section="custom-design-faq">
          <FaqSplitMedia
            textboxLayout="default"
            useInvertedBackground={true}
            faqs={[
              {
                id: "faq-1",                title: "ما هي المدة اللازمة لتفصيل قطعة مجوهرات؟",                content: "تختلف المدة حسب تعقيد التصميم، ولكن عادة ما يستغرق الأمر من 7 إلى 14 يوماً بعد تأكيد التصميم ودفع العربون."
              },
              {
                id: "faq-2",                title: "هل يمكنني إحضار تصميم خاص بي؟",                content: "بالتأكيد! يمكنك تزويدنا بصور أو رسومات لتصميمك وسنعمل على تحويله إلى واقع ذهبي."
              },
              {
                id: "faq-3",                title: "ما هي أنواع الذهب التي يمكن استخدامها في التفصيل؟",                content: "يمكننا تفصيل المجوهرات باستخدام عيارات الذهب 18، 21، و 24، حسب اختيارك ومتطلبات التصميم."
              },
              {
                id: "faq-4",                title: "هل يمكن تعديل التصميم بعد البدء بالتصنيع؟",                content: "نحن نعمل على التأكد من كل التفاصيل قبل البدء، ولكن في بعض الحالات قد تكون التعديلات البسيطة ممكنة مع رسوم إضافية."
              }
            ]}
            imageSrc="asset://custom-faq-media"
            imageAlt="مصمم مجوهرات يعمل على قطعة مخصصة"
            mediaAnimation="slide-up"
            mediaPosition="right"
            title="أسئلة متكررة حول التفصيل"
            description="إجابات لأكثر الأسئلة شيوعاً حول خدمة تفصيل المجوهرات لدينا لمساعدتك في اتخاذ قرارك."
            faqsAnimation="slide-up"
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
