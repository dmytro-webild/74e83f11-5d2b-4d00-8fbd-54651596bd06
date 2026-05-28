"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';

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

  <div id="full-product-catalog" data-section="full-product-catalog">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "أبو ضيف الله",
          name: "طقم ملكي فاخر",
          price: "5500 دولار",
          rating: 5,
          reviewCount: "20+",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-pie-chart_23-2149745087.jpg",
          imageAlt: "طقم ذهب ملكي فاخر",
        },
        {
          id: "2",
          brand: "أبو ضيف الله",
          name: "خاتم ذهب مرصّع",
          price: "1200 دولار",
          rating: 5,
          reviewCount: "15+",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-pink-rose-tag-with-space-text-two-gold-wedding-rings-pink-table_181624-33816.jpg",
          imageAlt: "خاتم ذهب مرصّع",
        },
        {
          id: "3",
          brand: "أبو ضيف الله",
          name: "إسوارة كلاسيكية",
          price: "850 دولار",
          rating: 5,
          reviewCount: "10+",
          imageSrc: "http://img.b2bpic.net/free-photo/transparent-box-golden-crown-close-up_23-2148333534.jpg",
          imageAlt: "إسوارة كلاسيكية",
        },
        {
          id: "4",
          brand: "أبو ضيف الله",
          name: "سلسلة ذهب ناعمة",
          price: "600 دولار",
          rating: 5,
          reviewCount: "25+",
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-portrait-woman-pink-romantic-dress-wearing-necklace_343596-1990.jpg",
          imageAlt: "سلسلة ذهب ناعمة",
        },
        {
          id: "5",
          brand: "أبو ضيف الله",
          name: "حلق قطرة ذهب",
          price: "450 دولار",
          rating: 5,
          reviewCount: "12+",
          imageSrc: "http://img.b2bpic.net/free-photo/aesthetic-golden-earrings-with-pearls_23-2149846568.jpg",
          imageAlt: "حلق قطرة ذهب",
        },
        {
          id: "6",
          brand: "أبو ضيف الله",
          name: "تعليقة اسم حسب الطلب",
          price: "700 دولار",
          rating: 5,
          reviewCount: "18+",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-gold-chains-arrangement_23-2149836419.jpg",
          imageAlt: "تعليقة اسم حسب الطلب",
        },
        {
          id: "7",
          brand: "أبو ضيف الله",
          name: "خاتم خطوبة فاخر",
          price: "1500 دولار",
          rating: 5,
          reviewCount: "22+",
          imageSrc: "http://img.b2bpic.net/free-photo/celebrate-sunset-beach-creative-gemstone_1232-3550.jpg",
          imageAlt: "خاتم خطوبة فاخر",
        },
        {
          id: "8",
          brand: "أبو ضيف الله",
          name: "طقم عروس ذهبي",
          price: "7000 دولار",
          rating: 5,
          reviewCount: "18+",
          imageSrc: "http://img.b2bpic.net/free-photo/queen-crown-still-life_23-2150409286.jpg",
          imageAlt: "طقم عروس ذهبي",
        },
        {
          id: "9",
          brand: "أبو ضيف الله",
          name: "إسوارة أطفال",
          price: "300 دولار",
          rating: 5,
          reviewCount: "8+",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-female-putting-cute-bracelet-her-baby-s-hand_181624-24935.jpg",
          imageAlt: "إسوارة أطفال",
        },
        {
          id: "10",
          brand: "أبو ضيف الله",
          name: "سلسلة رجالية فاخرة",
          price: "950 دولار",
          rating: 5,
          reviewCount: "14+",
          imageSrc: "http://img.b2bpic.net/free-photo/gold-dollar-symbol-golden-chain-jewellery-necklace-background-with-place-text-banner-fashion-accessories_460848-14693.jpg",
          imageAlt: "سلسلة رجالية فاخرة",
        },
        {
          id: "11",
          brand: "أبو ضيف الله",
          name: "خاتم نقش يمني",
          price: "1100 دولار",
          rating: 5,
          reviewCount: "11+",
          imageSrc: "http://img.b2bpic.net/free-photo/man-wearing-golden-lion-ring_246466-29.jpg",
          imageAlt: "خاتم نقش يمني",
        },
        {
          id: "12",
          brand: "أبو ضيف الله",
          name: "تعليقة قلب ذهب",
          price: "520 دولار",
          rating: 5,
          reviewCount: "16+",
          imageSrc: "http://img.b2bpic.net/free-vector/golden-valentine-s-day-background_23-2147751193.jpg",
          imageAlt: "تعليقة قلب ذهب",
        },
      ]}
      title="كتالوج منتجاتنا الكامل"
      description="اكتشف مجموعتنا الواسعة من الذهب والمجوهرات الفاخرة، مع خيارات البحث والتصفية المتعددة لتجد ما يناسب ذوقك."
    />
  </div>

  <div id="social-proof-products" data-section="social-proof-products">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Microsoft",
        "Google",
        "Apple",
        "Amazon",
        "Samsung",
        "Sony",
        "Huawei",
      ]}
      title="شركاؤنا وسمعتنا"
      description="نحن فخورون بثقة عملائنا وشركائنا، مما يؤكد التزامنا بالجودة والأصالة في كل قطعة نقدمها."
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
