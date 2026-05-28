"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FooterBase from '@/components/sections/footer/FooterBase';

const navItems = [
  { name: "الرئيسية", id: "/" },
  { name: "المنتجات", id: "/products" },
  { name: "تفصيل حسب الطلب", id: "/custom-design" },
  { name: "موقعنا", id: "/location" },
  { name: "تواصل معنا", id: "/contact" },
  { name: "Admin", id: "/admin" }
];

export default function ContactPage() {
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

        <div id="comprehensive-contact" data-section="comprehensive-contact">
          <ContactCenter
            useInvertedBackground={false}
            background={{
              variant: "downward-rays-static"
            }}
            tag="تواصل معنا مباشرة"
            title="كيف يمكننا مساعدتك؟"
            description="نحن هنا للإجابة على جميع استفساراتكم، مساعدتكم في طلباتكم، أو لتقديم استشارة حول الذهب والمجوهرات.\nيمكنك التواصل معنا عبر الواتساب، الهاتف، أو زيارة موقعنا مباشرة.\nيرجى التأكد من السعر والوزن والعيار قبل التحويل أو الحجز."
            tagAnimation="none"
          />
        </div>

        <div id="blog-news-updates" data-section="blog-news-updates">
          <BlogCardOne
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={true}
            title="آخر الأخبار والمجموعات"
            description="ابق على اطلاع بأحدث مجموعات الذهب، نصائح العناية بالمجوهرات، وأخبار السوق في مجوهرات أبو ضيف الله."
            blogs={[
              {
                id: "blog-1",                category: "مجموعات جديدة",                title: "مجموعة العيد الفاخرة لعام 2024",                excerpt: "اكتشفوا أحدث تصاميم الذهب والمجوهرات التي تم إطلاقها خصيصاً لموسم الأعياد...",                imageSrc: "http://img.b2bpic.net/free-photo/view-elegant-luxurious-wedding-stationery-planner-resources_23-2150166949.jpg",                imageAlt: "مجموعة ذهب جديدة",                authorName: "فريق أبو ضيف الله",                authorAvatar: "http://img.b2bpic.net/free-photo/male-suit-showing-thumb-up_23-2148112210.jpg",                date: "2024-05-20"
              },
              {
                id: "blog-2",                category: "نصائح",                title: "كيف تحافظ على بريق مجوهراتك الذهبية؟",                excerpt: "نصائح عملية من خبرائنا للحفاظ على لمعان وقيمة مجوهراتك الذهبية لأطول فترة ممكنة.",                imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hands-holding-mirror_23-2149729292.jpg",                imageAlt: "نصائح العناية بالذهب",                authorName: "خبير الذهب",                authorAvatar: "http://img.b2bpic.net/free-photo/smiling-man-proposing-her-girlfriend-marriage_23-2147891264.jpg",                date: "2024-05-15"
              },
              {
                id: "blog-3",                category: "تحليلات السوق",                title: "توقعات أسعار الذهب في النصف الثاني من 2024",                excerpt: "تحليل شامل لخبراء السوق حول العوامل المؤثرة على أسعار الذهب وتوقعات الفترة القادمة.",                imageSrc: "http://img.b2bpic.net/free-photo/spa-treatment-dark-wall_176420-8885.jpg",                imageAlt: "توقعات أسعار الذهب",                authorName: "المحلل الاقتصادي",                authorAvatar: "http://img.b2bpic.net/free-photo/portrait-woman-wearing-hijab-isolated_23-2149208448.jpg",                date: "2024-05-10"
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
