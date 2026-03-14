"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Phone } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="mediumLarge"
      background="aurora"
      cardStyle="glass-depth"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Sweet Cakes"
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Cakes", id: "cakes" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Sweet Cakes Bakery"
          description="Handcrafted cakes made fresh daily with the finest ingredients. From celebration cakes to daily delights, we create moments of sweetness."
          buttons={[
            { text: "Order Now", href: "#cakes" },
            { text: "Learn More", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/front-view-delicious-fruit-cakes-creamy-desserts-with-fruits-white-background-cream-cookie-dessert-sweet-cake-tea_140725-115632.jpg"
          imageAlt="Beautiful display of decorated cakes"
          showDimOverlay={false}
          ariaLabel="Hero section for Sweet Cakes Bakery"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Baked with Love"
          description={[
            "At Sweet Cakes Bakery, we believe every cake tells a story. Since 2015, we've been crafting exceptional cakes for weddings, birthdays, anniversaries, and everyday celebrations.",            "Our master bakers use only premium ingredients—fresh eggs, real butter, Belgian chocolate, and organic fruits. Each cake is designed and decorated by hand to make your special moment truly unforgettable.",            "We offer custom designs for any occasion and pride ourselves on delivering excellence with every order. Whether you need a simple single-layer cake or an elaborate multi-tiered masterpiece, we're here to create your perfect cake."
          ]}
          buttons={[
            { text: "View Our Cakes", href: "#cakes" }
          ]}
          buttonAnimation="slide-up"
          showBorder={false}
          useInvertedBackground={false}
          ariaLabel="About Sweet Cakes Bakery"
        />
      </div>

      <div id="featured-cakes" data-section="featured-cakes">
        <ProductCardTwo
          title="Our Featured Cakes"
          description="Explore our signature collection of delicious cakes, each handcrafted and available for custom orders."
          products={[
            {
              id: "chocolate-cake-1",              brand: "Classic Collection",              name: "Ultimate Chocolate Cake",              price: "$45",              rating: 5,
              reviewCount: "342",              imageSrc: "http://img.b2bpic.net/free-photo/slice-homemade-tiramisu-white-plate-with-black-tea_114579-60857.jpg",              imageAlt: "Rich chocolate layer cake slice"
            },
            {
              id: "vanilla-cake-1",              brand: "Classic Collection",              name: "Elegant Vanilla Cake",              price: "$40",              rating: 5,
              reviewCount: "289",              imageSrc: "http://img.b2bpic.net/free-photo/bar-still-life-with-cake_23-2147821287.jpg",              imageAlt: "Classic vanilla layer cake white frosting"
            },
            {
              id: "strawberry-cake-1",              brand: "Seasonal Selection",              name: "Fresh Strawberry Cake",              price: "$48",              rating: 5,
              reviewCount: "156",              imageSrc: "http://img.b2bpic.net/free-photo/strawberry-cheesecake-table_140725-6816.jpg",              imageAlt: "Fresh strawberry cake dessert"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Featured cakes section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="Real reviews from happy customers who celebrated with our cakes."
          testimonials={[
            {
              id: "testimonial-1",              name: "Sarah Mitchell",              role: "Wedding Bride",              testimonial: "The most beautiful and delicious wedding cake we could have asked for. Every guest couldn't stop talking about it. Sweet Cakes made our day perfect!",              imageSrc: "http://img.b2bpic.net/free-photo/blond-woman-jacket-smiling_23-2148095798.jpg",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "testimonial-2",              name: "James Chen",              role: "Birthday Party Host",              testimonial: "My son's birthday cake was incredible! The design was exactly what he wanted, and the taste was even better. Will definitely order again.",              imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1605.jpg",              imageAlt: "James Chen"
            },
            {
              id: "testimonial-3",              name: "Emily Rodriguez",              role: "Corporate Event Planner",              testimonial: "Professional, reliable, and absolutely delicious. We've ordered cakes from Sweet Cakes for multiple company events. Highly recommended!",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-business-office-business-center_1303-20365.jpg",              imageAlt: "Emily Rodriguez"
            },
            {
              id: "testimonial-4",              name: "Michael Thompson",              role: "Anniversary Celebration",              testimonial: "Ordered a custom anniversary cake and was blown away by the attention to detail. Worth every penny. Best cake shop in town!",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-correcting-grammar-mistakes_23-2150171372.jpg",              imageAlt: "Michael Thompson"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          ariaLabel="Customer testimonials section"
        />
      </div>

      <div id="contact-faq" data-section="contact-faq">
        <ContactFaq
          ctaTitle="Ready to Order Your Cake?"
          ctaDescription="Get in touch today to discuss your custom cake order. We're here to make your celebration sweet."
          ctaButton={{
            text: "Contact Us",            href: "mailto:hello@sweetcakes.com"
          }}
          ctaIcon={Phone}
          faqs={[
            {
              id: "faq-1",              title: "How far in advance should I order?",              content: "We recommend ordering at least 2 weeks in advance for custom cakes. However, we can sometimes accommodate rush orders. Contact us to discuss your specific needs."
            },
            {
              id: "faq-2",              title: "Do you offer vegan or gluten-free options?",              content: "Yes! We offer both vegan and gluten-free cakes with the same delicious taste and quality. Please mention your preference when ordering."
            },
            {
              id: "faq-3",              title: "Can I customize the design?",              content: "Absolutely! We love creating custom designs. Share your ideas, colors, and theme with us, and our bakers will bring your vision to life."
            },
            {
              id: "faq-4",              title: "What's your delivery radius?",              content: "We deliver within 10 miles of our bakery. Delivery fees apply based on distance. Pick-up is always available at our location."
            },
            {
              id: "faq-5",              title: "How should I store my cake?",              content: "Keep your cake in a cool place at room temperature. For longer storage, refrigeration is fine. Avoid direct sunlight and heat sources."
            },
            {
              id: "faq-6",              title: "Do you offer seasonal flavors?",              content: "Yes! We rotate seasonal flavors throughout the year. Follow our social media for the latest offerings and limited-time specialties."
            }
          ]}
          animationType="slide-up"
          useInvertedBackground={false}
          accordionAnimationType="smooth"
          showCard={true}
          ariaLabel="Contact and FAQ section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Sweet Cakes"
          copyrightText="© 2025 Sweet Cakes Bakery. All rights reserved."
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Our Cakes", href: "#cakes" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Customer Service",              items: [
                { label: "FAQ", href: "#faq" },
                { label: "Order Status", href: "mailto:hello@sweetcakes.com" },
                { label: "Delivery Info", href: "mailto:hello@sweetcakes.com" },
                { label: "Returns", href: "mailto:hello@sweetcakes.com" }
              ]
            },
            {
              title: "Connect With Us",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Email", href: "mailto:hello@sweetcakes.com" },
                { label: "Phone", href: "tel:+1-555-123-4567" }
              ]
            }
          ]}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}