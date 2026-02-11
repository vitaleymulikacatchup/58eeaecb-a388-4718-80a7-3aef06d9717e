"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Award, Gift, Heart, Lightbulb, Shield, Smile, Star, TrendingUp, Truck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="sharp"
      contentWidth="compact"
      sizing="medium"
      background="floatingGradient"
      cardStyle="outline"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="ChildFree"
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "Why Us", id: "features" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Shop Now", href: "products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Where Imagination Comes to Life"
          description="Discover the perfect toys for every age and every adventure. From educational treasures to thrilling adventures, ChildFree brings joy to playtime."
          tag="Premium Toy Selection"
          background={{ variant: "radial-gradient" }}
          mediaItems={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/children-playing-with-blocks_1398-4992.jpg",              imageAlt: "Colorful toy collection"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/children-playing-with-blocks_1398-4993.jpg",              imageAlt: "Educational building blocks"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/children-playing-with-toys_1398-4991.jpg",              imageAlt: "Assorted toy collection"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/happy-4-years-child-playing-with-toys_1398-4995.jpg",              imageAlt: "Fun puzzle games"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/children-playing-home_1398-4996.jpg",              imageAlt: "Adventure action figures"
            }
          ]}
          buttons={[
            { text: "Browse All Toys", href: "products" },
            { text: "View Our Story", href: "about" }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Featured Toys"
          description="Handpicked selections that inspire creativity, learning, and endless fun for children of all ages."
          tag="Best Sellers"
          products={[
            {
              id: "1",              brand: "ChildFree Builders",              name: "Mega Building Blocks Set",              price: "$34.99",              rating: 5,
              reviewCount: "2.4k",              imageSrc: "https://img.b2bpic.net/free-photo/child-s-hands-holding-pile-colorful-candies_181624-316.jpg",              imageAlt: "Mega Building Blocks Set"
            },
            {
              id: "2",              brand: "Smart Play",              name: "3D Brain Puzzle Challenge",              price: "$28.50",              rating: 5,
              reviewCount: "1.8k",              imageSrc: "https://img.b2bpic.net/free-photo/popular-colorful-anti-stress-touch-toy-dragon-shaped-fidgets-push-pop-it-hands-child_169016-12074.jpg",              imageAlt: "3D Brain Puzzle Challenge"
            },
            {
              id: "3",              brand: "Learn & Grow",              name: "Interactive Learning Tablet",              price: "$45.00",              rating: 5,
              reviewCount: "3.2k",              imageSrc: "https://img.b2bpic.net/free-photo/portrait-childrens-playing_23-2148836248.jpg",              imageAlt: "Interactive Learning Tablet"
            },
            {
              id: "4",              brand: "Adventure Heroes",              name: "Premium Action Figure Set",              price: "$39.99",              rating: 5,
              reviewCount: "2.1k",              imageSrc: "https://img.b2bpic.net/free-photo/children-mother-collecting-toys_1398-4997.jpg",              imageAlt: "Premium Action Figure Set"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Shop All Products", href: "https://shop.childfree.com" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="ChildFree is dedicated to bringing authentic joy and quality to every child's playtime journey with toys that inspire growth, creativity, and lasting memories."
          metrics={[
            {
              icon: Gift,
              label: "Products in Store",              value: "500+"
            },
            {
              icon: Heart,
              label: "Happy Families",              value: "15k+"
            },
            {
              icon: Star,
              label: "Quality Rated",              value: "4.9/5"
            },
            {
              icon: Truck,
              label: "Fast Shipping Days",              value: "2-3"
            }
          ]}
          useInvertedBackground="invertDefault"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBorderGlow
          title="Why Parents Love ChildFree"
          description="We're committed to safety, quality, and joy in every toy we offer."
          features={[
            {
              icon: Shield,
              title: "100% Safe & Certified",              description: "All products meet international safety standards with rigorous quality testing."
            },
            {
              icon: Lightbulb,
              title: "Educational Excellence",              description: "Toys designed to develop creativity, problem-solving, and learning skills."
            },
            {
              icon: Smile,
              title: "Pure Joy & Fun",              description: "Carefully curated selection that brings smiles and endless entertainment."
            },
            {
              icon: TrendingUp,
              title: "Trusted by Families",              description: "Recommended by child development experts and parents worldwide."
            },
            {
              icon: Zap,
              title: "Fast Delivery",              description: "Quick and reliable shipping so kids can start playing sooner."
            },
            {
              icon: Award,
              title: "Award-Winning Selection",              description: "Featuring industry-recognized brands and bestselling toys."
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Parents Are Saying"
          description="Real stories from families who've made ChildFree their trusted toy destination."
          testimonials={[
            {
              id: "1",              name: "Jennifer Martinez",              handle: "Mom of 3",              testimonial: "My kids absolutely love the toys from ChildFree! The quality is outstanding and the selection is incredible. Highly recommend!",              imageSrc: "https://img.b2bpic.net/free-photo/casual-smile-street-style-background-spring_1139-777.jpg",              imageAlt: "Jennifer Martinez"
            },
            {
              id: "2",              name: "David Chen",              handle: "Father of 2",              testimonial: "Fast shipping, safe products, and prices that won't break the bank. This is my go-to store for quality toys.",              imageSrc: "https://img.b2bpic.net/free-photo/portrait-attractive-young-businesswoman_329181-15813.jpg",              imageAlt: "David Chen"
            },
            {
              id: "3",              name: "Sarah Williams",              handle: "Educator",              testimonial: "As a teacher, I recommend ChildFree toys to parents. They're educational, safe, and genuinely fun for kids.",              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beauty-businesswoman-leaning-against-brick-wall_613910-773.jpg",              imageAlt: "Sarah Williams"
            },
            {
              id: "4",              name: "Michael Thompson",              handle: "Parent",              testimonial: "The customer service is exceptional! They helped me find the perfect gift for my daughter's birthday.",              imageSrc: "https://img.b2bpic.net/free-photo/worker-with-big-smile-crossed-arms_1139-248.jpg",              imageAlt: "Michael Thompson"
            },
            {
              id: "5",              name: "Emily Rodriguez",              handle: "Mom of 1",              testimonial: "Love the variety and quality. Every toy we've purchased has been a hit with my son. Will definitely be back!",              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-professional-business-woman-smiling-outdoor_1391-4.jpg",              imageAlt: "Emily Rodriguez"
            },
            {
              id: "6",              name: "James Park",              handle: "Grandparent",              testimonial: "Finding quality toys for my grandkids is easy here. ChildFree always delivers happiness!",              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-corporate-woman-looks-dreamy-smiles-stands-outside-street-leans-her-head-hands-d_1258-122007.jpg",              imageAlt: "James Park"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="invertDefault"
          speed={40}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Trusted by Families Everywhere"
          description="Join thousands of satisfied customers who've discovered the ChildFree difference."
          metrics={[
            {
              id: "1",              value: "15k+",              title: "Happy Families",              items: ["Across 50+ countries", "Growing daily community"]
            },
            {
              id: "2",              value: "500+",              title: "Quality Products",              items: ["Carefully curated selection", "Top brands and new discoveries"]
            },
            {
              id: "3",              value: "4.9/5",              title: "Customer Rating",              items: ["Verified by verified parents", "Trust-building transparency"]
            },
            {
              id: "4",              value: "10yr",              title: "Industry Experience",              items: ["Serving families since 2014", "Proven expertise & reliability"]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to discover toys that spark joy? Join our newsletter for exclusive deals, new arrivals, and parenting tips."
          animationType="reveal-blur"
          background={{ variant: "plain" }}
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Subscribe Now", href: "https://newsletter.childfree.com" },
            { text: "Browse Shop", href: "https://shop.childfree.com" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="ChildFree"
          columns={[
            {
              title: "Shop",              items: [
                { label: "All Toys", href: "https://shop.childfree.com" },
                { label: "New Arrivals", href: "https://shop.childfree.com/new" },
                { label: "Best Sellers", href: "https://shop.childfree.com/bestsellers" },
                { label: "Sale", href: "https://shop.childfree.com/sale" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Story", href: "#about" },
                { label: "Careers", href: "https://careers.childfree.com" },
                { label: "Blog", href: "https://blog.childfree.com" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Contact Us", href: "https://support.childfree.com" },
                { label: "Shipping Info", href: "https://support.childfree.com/shipping" },
                { label: "Returns", href: "https://support.childfree.com/returns" },
                { label: "FAQ", href: "https://support.childfree.com/faq" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "https://childfree.com/privacy" },
                { label: "Terms of Service", href: "https://childfree.com/terms" },
                { label: "Safety Standards", href: "https://childfree.com/safety" }
              ]
            }
          ]}
          copyrightText="© 2025 ChildFree Toys. Inspiring play, everywhere."
        />
      </div>
    </ThemeProvider>
  );
}