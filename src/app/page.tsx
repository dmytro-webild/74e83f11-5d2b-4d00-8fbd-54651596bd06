"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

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

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="ذهب يليق بثقتك وذوقك"
      description="مجوهرات أبو ضيف الله — ذهب، مجوهرات، وتفصيل حسب الطلب بأمانة ووضوح."
      testimonials={[
        {
          name: "أحمد اليماني",
          handle: "@AhmedAlYemani",
          testimonial: "من أكثر المحلات أمانة ويخافون الله. أوصي به لمن يريد شراء الذهب وعندهم تفصيل حسب الطلب.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-muslim-woman-wearing-hijab_23-2149123042.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
        {
          name: "سارة المحمدي",
          handle: "@SaraAlMohammadi",
          testimonial: "خدمة رائعة وتصاميم فريدة. ذهبهم أجمل ما رأيت، والثقة أساس تعاملهم.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-photo-young-magnificent-woman-pink-shirt_158595-1032.jpg",
          imageAlt: "صورة عميلة راضية",
        },
        {
          name: "علي الحارثي",
          handle: "@AliAlHarithi",
          testimonial: "تعامل احترافي وشفافية تامة في العيار والوزن. أفضل مكان لشراء الذهب في صنعاء.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-looking-camera_23-2148304959.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
        {
          name: "نادية القاسمي",
          handle: "@NadiaAlQasimi",
          testimonial: "طلبت قطعة مخصصة وكانت النتيجة تفوق توقعاتي. أنصح بهم بشدة!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-brunette-girl-looking-her-side-white-background-high-quality-photo_114579-52977.jpg",
          imageAlt: "صورة عميلة راضية",
        },
        {
          name: "فهد السعدي",
          handle: "@FahadAlSaadi",
          testimonial: "الجودة والأمانة هي شعارهم. شكراً لكم على كل شيء.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-eye-accent_633478-640.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
      ]}
      testimonialRotationInterval={5000}
      tagAnimation="none"
      buttons={[
        {
          text: "تصفّح المنتجات",
          href: "/products",
        },
        {
          text: "طلب وتفصيل وحجز الآن",
          onClick: "() => alert('Reservation modal for general inquiry should open here')",
        },
      ]}
      buttonAnimation="none"
      imageSrc="http://img.b2bpic.net/free-photo/luxury-vintage-broadcast-radio-receiver-flowers_23-2148695306.jpg?_wi=1"
      imageAlt="عرض فاخر للمجوهرات الذهبية"
      showBlur={true}
      textPosition="bottom"
    />
  </div>

  <div id="featured-products" data-section="featured-products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          brand: "مجوهرات أبو ضيف الله",
          name: "طقم ملكي فاخر",
          price: "5500 دولار",
          rating: 5,
          reviewCount: "20+",
          imageSrc: "http://img.b2bpic.net/free-photo/view-piano-shaped-music-box-with-bohemian-decor_23-2150545705.jpg",
          imageAlt: "طقم ذهب ملكي فاخر",
          onProductClick: "() => alert('Product details modal for طقم ملكي فاخر should open here')",
          onFavorite: "() => console.log('Favorited طقم ملكي فاخر')",
        },
        {
          id: "2",
          brand: "مجوهرات أبو ضيف الله",
          name: "خاتم ذهب مرصّع",
          price: "1200 دولار",
          rating: 5,
          reviewCount: "15+",
          imageSrc: "http://img.b2bpic.net/free-photo/gold-ring_1203-2737.jpg",
          imageAlt: "خاتم ذهب مرصّع",
          onProductClick: "() => alert('Product details modal for خاتم ذهب مرصّع should open here')",
          onFavorite: "() => console.log('Favorited خاتم ذهب مرصّع')",
        },
        {
          id: "3",
          brand: "مجوهرات أبو ضيف الله",
          name: "إسوارة كلاسيكية",
          price: "850 دولار",
          rating: 5,
          reviewCount: "10+",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-object_1122-1944.jpg",
          imageAlt: "إسوارة كلاسيكية",
          onProductClick: "() => alert('Product details modal for إسوارة كلاسيكية should open here')",
          onFavorite: "() => console.log('Favorited إسوارة كلاسيكية')",
        },
        {
          id: "4",
          brand: "مجوهرات أبو ضيف الله",
          name: "سلسلة ذهب ناعمة",
          price: "600 دولار",
          rating: 5,
          reviewCount: "25+",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-closeup-shot-bride-wearing-delicate-choker-necklace_181624-21214.jpg",
          imageAlt: "سلسلة ذهب ناعمة",
          onProductClick: "() => alert('Product details modal for سلسلة ذهب ناعمة should open here')",
          onFavorite: "() => console.log('Favorited سلسلة ذهب ناعمة')",
        },
        {
          id: "5",
          brand: "مجوهرات أبو ضيف الله",
          name: "حلق قطرة ذهب",
          price: "450 دولار",
          rating: 5,
          reviewCount: "12+",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-healthy-skin-earrings-her-ears-isolated-wall_132075-8115.jpg",
          imageAlt: "حلق قطرة ذهب",
          onProductClick: "() => alert('Product details modal for حلق قطرة ذهب should open here')",
          onFavorite: "() => console.log('Favorited حلق قطرة ذهب')",
        },
        {
          id: "6",
          brand: "مجوهرات أبو ضيف الله",
          name: "تعليقة اسم حسب الطلب",
          price: "700 دولار",
          rating: 5,
          reviewCount: "18+",
          imageSrc: "http://img.b2bpic.net/free-vector/realistic-eid-al-adha-illustration_52683-63136.jpg",
          imageAlt: "تعليقة اسم حسب الطلب",
          onProductClick: "() => alert('Product details modal for تعليقة اسم حسب الطلب should open here')",
          onFavorite: "() => console.log('Favorited تعليقة اسم حسب الطلب')",
        },
      ]}
      title="مجموعاتنا المميزة"
      description="تصفح أحدث وأفخم تشكيلات الذهب والمجوهرات التي اخترناها لك بعناية فائقة."
    />
  </div>

  <div id="custom-jewelry-promo" data-section="custom-jewelry-promo">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "step-1",
          title: "اختر الفكرة",
          tags: [
            "تصميم",
            "إلهام",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-jeweler-cuts-off-piece-solder-with-nippers_1153-3523.jpg",
          imageAlt: "اختيار فكرة تصميم المجوهرات",
        },
        {
          id: "step-2",
          title: "حدد المواصفات",
          tags: [
            "عيار",
            "ميزانية",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/jeweler-working-shop-with-equipment_23-2150914285.jpg",
          imageAlt: "تحديد مواصفات الذهب",
        },
        {
          id: "step-3",
          title: "احجز بعربون",
          tags: [
            "تأكيد",
            "حجز",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/craftswoman-using-blow-torch_107420-65200.jpg",
          imageAlt: "حجز المجوهرات بعربون",
        },
      ]}
      title="صمّم قطعتك الخاصة"
      description="حوّل أفكارك إلى ذهب خالص. نقدم لك تجربة تفصيل مجوهرات فريدة لتناسب ذوقك تماماً."
      buttons={[
        {
          text: "ابدأ طلب التفصيل",
          onClick: "() => alert('Reservation modal for custom order should open here')",
        },
      ]}
    />
  </div>

  <div id="trust-testimonial" data-section="trust-testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "فاطمة أحمد",
          role: "ربة منزل",
          company: "عميلة وفية",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-having-great-time-with-friends_23-2149286478.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
        {
          id: "2",
          name: "سالم العبيدي",
          role: "تاجر",
          company: "عميل أعمال",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-looking-tablet_1157-1983.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
        {
          id: "3",
          name: "ليلى محمد",
          role: "معلمة",
          company: "عميلة عائلية",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-business-man-outdoor_23-2148479594.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
        {
          id: "4",
          name: "يوسف علي",
          role: "مهندس",
          company: "عميل جديد",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-christmas_1303-12443.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
        {
          id: "5",
          name: "نورة خالد",
          role: "طبيبة",
          company: "عميلة مميزة",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-posing-outdoors-with-blanket_23-2148647949.jpg",
          imageAlt: "صورة عميل راضٍ",
        },
      ]}
      kpiItems={[
        {
          value: "10+",
          label: "سنوات خبرة",
        },
        {
          value: "5000+",
          label: "عميل راضٍ",
        },
        {
          value: "100%",
          label: "أمانة ووضوح",
        },
      ]}
      title="لماذا يثق بنا عملاؤنا؟"
      description="شهادات من عملائنا الكرام تعكس أمانتنا، جودة خدماتنا، والتزامنا بأعلى معايير التعامل."
    />
  </div>

  <div id="location-home" data-section="location-home">
      <MediaAbout
      useInvertedBackground={false}
      title="موقع مجوهرات أبو ضيف الله"
      description="تفضلوا بزيارتنا في صنعاء لتجربة تسوق لا تُنسى. نرحب بكم يومياً من [ساعات العمل]. يرجى تأكيد العنوان من رابط الخرائط."
      tagAnimation="none"
      buttons={[
        {
          text: "فتح الاتجاهات",
          href: "https://maps.app.goo.gl/AvKgdwMsh3wGGVJ17",
        },
      ]}
      buttonAnimation="none"
      imageSrc="http://img.b2bpic.net/free-photo/brno-city-map-seen-through-magnifying-glass_23-2147837101.jpg"
      imageAlt="موقع محل مجوهرات أبو ضيف الله على الخريطة"
    />
  </div>

  <div id="contact-home" data-section="contact-home">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="تواصل معنا"
      title="نسعد بخدمتكم"
      description="لا تتردد في التواصل معنا لأي استفسار، طلب تفصيل، أو حجز. فريقنا مستعد لمساعدتك.\nيرجى التأكد من السعر والوزن والعيار قبل التحويل أو الحجز."
      tagAnimation="none"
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
