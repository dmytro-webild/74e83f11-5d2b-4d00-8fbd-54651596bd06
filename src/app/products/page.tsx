"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FooterBase from '@/components/sections/footer/FooterBase';

const navItems = [
  { name: "الرئيسية", id: "/" },
  { name: "المنتجات", id: "/products" },
  { name: "تفصيل حسب الطلب", id: "/custom-design" },
  { name: "موقعنا", id: "/location" },
  { name: "تواصل معنا", id: "/contact" },
  { name: "Admin", id: "/admin" }
];

export default function ProductsPage() {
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

        <div id="full-product-catalog" data-section="full-product-catalog">
          <ProductCardTwo
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            products={[
              {
                id: "1",                brand: "أبو ضيف الله",                name: "طقم ملكي فاخر",                price: "5500 دولار",                rating: 5,
                reviewCount: "20+",                imageSrc: "asset://product-1-royal-set__2",                imageAlt: "طقم ذهب ملكي فاخر",                onProductClick: () => alert('Product details modal for طقم ملكي فاخر should open here'),
                onFavorite: () => console.log('Favorited طقم ملكي فاخر')
              },
              {
                id: "2",                brand: "أبو ضيف الله",                name: "خاتم ذهب مرصّع",                price: "1200 دولار",                rating: 5,
                reviewCount: "15+",                imageSrc: "asset://product-2-studded-ring__2",                imageAlt: "خاتم ذهب مرصّع",                onProductClick: () => alert('Product details modal for خاتم ذهب مرصّع should open here'),
                onFavorite: () => console.log('Favorited خاتم ذهب مرصّع')
              },
              {
                id: "3",                brand: "أبو ضيف الله",                name: "إسوارة كلاسيكية",                price: "850 دولار",                rating: 5,
                reviewCount: "10+",                imageSrc: "asset://product-3-classic-bracelet__2",                imageAlt: "إسوارة كلاسيكية",                onProductClick: () => alert('Product details modal for إسوارة كلاسيكية should open here'),
                onFavorite: () => console.log('Favorited إسوارة كلاسيكية')
              },
              {
                id: "4",                brand: "أبو ضيف الله",                name: "سلسلة ذهب ناعمة",                price: "600 دولار",                rating: 5,
                reviewCount: "25+",                imageSrc: "asset://product-4-delicate-chain__2",                imageAlt: "سلسلة ذهب ناعمة",                onProductClick: () => alert('Product details modal for سلسلة ذهب ناعمة should open here'),
                onFavorite: () => console.log('Favorited سلسلة ذهب ناعمة')
              },
              {
                id: "5",                brand: "أبو ضيف الله",                name: "حلق قطرة ذهب",                price: "450 دولار",                rating: 5,
                reviewCount: "12+",                imageSrc: "asset://product-5-gold-drop-earrings__2",                imageAlt: "حلق قطرة ذهب",                onProductClick: () => alert('Product details modal for حلق قطرة ذهب should open here'),
                onFavorite: () => console.log('Favorited حلق قطرة ذهب')
              },
              {
                id: "6",                brand: "أبو ضيف الله",                name: "تعليقة اسم حسب الطلب",                price: "700 دولار",                rating: 5,
                reviewCount: "18+",                imageSrc: "asset://product-6-custom-pendant__2",                imageAlt: "تعليقة اسم حسب الطلب",                onProductClick: () => alert('Product details modal for تعليقة اسم حسب الطلب should open here'),
                onFavorite: () => console.log('Favorited تعليقة اسم حسب الطلب')
              },
              {
                id: "7",                brand: "أبو ضيف الله",                name: "خاتم خطوبة فاخر",                price: "1500 دولار",                rating: 5,
                reviewCount: "22+",                imageSrc: "asset://product-7-engagement-ring",                imageAlt: "خاتم خطوبة فاخر",                onProductClick: () => alert('Product details modal for خاتم خطوبة فاخر should open here'),
                onFavorite: () => console.log('Favorited خاتم خطوبة فاخر')
              },
              {
                id: "8",                brand: "أبو ضيف الله",                name: "طقم عروس ذهبي",                price: "7000 دولار",                rating: 5,
                reviewCount: "18+",                imageSrc: "asset://product-8-bridal-set",                imageAlt: "طقم عروس ذهبي",                onProductClick: () => alert('Product details modal for طقم عروس ذهبي should open here'),
                onFavorite: () => console.log('Favorited طقم عروس ذهبي')
              },
              {
                id: "9",                brand: "أبو ضيف الله",                name: "إسوارة أطفال",                price: "300 دولار",                rating: 5,
                reviewCount: "8+",                imageSrc: "asset://product-9-children-bracelet",                imageAlt: "إسوارة أطفال",                onProductClick: () => alert('Product details modal for إسوارة أطفال should open here'),
                onFavorite: () => console.log('Favorited إسوارة أطفال')
              },
              {
                id: "10",                brand: "أبو ضيف الله",                name: "سلسلة رجالية فاخرة",                price: "950 دولار",                rating: 5,
                reviewCount: "14+",                imageSrc: "asset://product-10-men-chain",                imageAlt: "سلسلة رجالية فاخرة",                onProductClick: () => alert('Product details modal for سلسلة رجالية فاخرة should open here'),
                onFavorite: () => console.log('Favorited سلسلة رجالية فاخرة')
              },
              {
                id: "11",                brand: "أبو ضيف الله",                name: "خاتم نقش يمني",                price: "1100 دولار",                rating: 5,
                reviewCount: "11+",                imageSrc: "asset://product-11-yemeni-engraved-ring",                imageAlt: "خاتم نقش يمني",                onProductClick: () => alert('Product details modal for خاتم نقش يمني should open here'),
                onFavorite: () => console.log('Favorited خاتم نقش يمني')
              },
              {
                id: "12",                brand: "أبو ضيف الله",                name: "تعليقة قلب ذهب",                price: "520 دولار",                rating: 5,
                reviewCount: "16+",                imageSrc: "asset://product-12-gold-heart-pendant",                imageAlt: "تعليقة قلب ذهب",                onProductClick: () => alert('Product details modal for تعليقة قلب ذهب should open here'),
                onFavorite: () => console.log('Favorited تعليقة قلب ذهب')
              }
            ]}
            title="كتالوج منتجاتنا الكامل"
            description="اكتشف مجموعتنا الواسعة من الذهب والمجوهرات الفاخرة، مع خيارات البحث والتصفية المتعددة لتجد ما يناسب ذوقك."
          />
        </div>

        <div id="social-proof-products" data-section="social-proof-products">
          <SocialProofOne
            textboxLayout="default"
            useInvertedBackground={true}
            names={["Microsoft", "Google", "Apple", "Amazon", "Samsung", "Sony", "Huawei"]}
            title="شركاؤنا وسمعتنا"
            description="نحن فخورون بثقة عملائنا وشركائنا، مما يؤكد التزامنا بالجودة والأصالة في كل قطعة نقدمها."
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
