"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Award, Zap, Shield, TrendingUp, DollarSign, Mail, MessageSquare, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="largeSmall"
      background="circleGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Geosoft Cloud"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Services", id: "services" },
            { name: "Pricing", id: "pricing" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Get Started",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Official Google Cloud Partner in Georgia"
          description="Trusted since 2018 by Georgian enterprises. Expert cloud solutions, Google Workspace, and DevOps services with 24/7 local support and certified specialists."
          tag="Google Cloud Partner"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[
            { text: "Get Started", href: "#contact" },
            { text: "Learn More", href: "#services" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/teamworking-colleagues-looking-holograms-data-center-working-together_482257-122184.jpg"
          imageAlt="Geosoft Cloud Dashboard"
          mediaAnimation="slide-up"
          background={{ variant: "circleGradient" }}
          imagePosition="right"
          fixedMediaHeight={true}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Why Choose Geosoft Cloud?" },
            { type: "text", content: "We deliver enterprise-grade cloud infrastructure with deep Google Cloud expertise, local Georgian support, and transparent pricing in GEL. Our certified specialists have guided 100+ Georgian businesses through digital transformation since 2018." },
            { type: "text", content: "With 24/7 multilingual support, proven Google Cloud certifications, and a commitment to vendor independence, Geosoft Cloud is your trusted partner for secure, scalable cloud solutions." }
          ]}
          buttons={[
            { text: "Explore Our Services", href: "#services" }
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyFour
          title="Cloud Solutions"
          description="Comprehensive cloud services tailored for Georgian enterprises seeking reliable, scalable infrastructure with local support."
          tag="Core Services"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Discover Solutions", href: "#pricing" }
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          features={[
            {
              id: "workspace",              title: "Google Workspace",              author: "Productivity Suite",              description: "Email, docs, sheets, meet, and drive for seamless team collaboration. Secure, scalable, and integrated.",              tags: ["Collaboration", "Secure", "Enterprise"],
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-system-administrators-data-center-using-devices_482257-121014.jpg",              imageAlt: "Google Workspace Interface"
            },
            {
              id: "gcp",              title: "Google Cloud Platform",              author: "Infrastructure",              description: "Compute, storage, databases, and analytics. Flexible, reliable cloud infrastructure for enterprise workloads.",              tags: ["Scalable", "Reliable", "Advanced"],
              imageSrc: "http://img.b2bpic.net/free-photo/team-data-center-admins-using-laptop-manage-software-updates_482257-130542.jpg",              imageAlt: "Google Cloud Services"
            },
            {
              id: "devops",              title: "DevOps Services",              author: "Automation",              description: "CI/CD pipelines, infrastructure automation, and continuous deployment. Accelerate your development lifecycle.",              tags: ["Automation", "Efficient", "Modern"],
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-notebook-displaying-ai-machine-learning-algorithms_482257-122159.jpg",              imageAlt: "DevOps Pipeline"
            },
            {
              id: "microsoft365",              title: "Microsoft 365",              author: "Productivity",              description: "Office suite, Teams, and enterprise services. Integrated productivity with enterprise security and compliance.",              tags: ["Office Suite", "Teams", "Enterprise"],
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-young-attractive-businessman-studying-charts-computer-while-working-home_662251-847.jpg",              imageAlt: "Microsoft 365 Integration"
            }
          ]}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofOne
          title="Trusted by Leading Georgian Enterprises"
          description="Join 100+ Georgian businesses leveraging Geosoft Cloud for secure, scalable cloud infrastructure and productivity solutions."
          tag="Partnership"
          tagIcon={Shield}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "TBC Group",            "Silknet",            "Bank of Georgia",            "Georgian Railways",            "Caucasus Online",            "Adjarabet",            "Beeline Georgia"
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Proven Track Record"
          description="Years of expertise delivering enterprise-grade cloud solutions to Georgian businesses with measurable impact."
          tag="Impact"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          metrics={[
            { id: "years", value: "6+", description: "Years Serving Georgia" },
            { id: "clients", value: "100+", description: "Enterprise Clients" },
            { id: "uptime", value: "99.9%", description: "Service Uptime" }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardFive
          title="Transparent Pricing"
          description="Clear, predictable pricing in Georgian Lari. No hidden fees. Flexible plans scaled to your enterprise needs."
          tag="Pricing"
          tagIcon={DollarSign}
          tagAnimation="slide-up"
          buttons={[
            { text: "Request Custom Quote", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          plans={[
            {
              id: "starter",              tag: "For Growing Teams",              tagIcon: Sparkles,
              price: "₾499",              period: "/month",              description: "Perfect for teams starting their cloud journey",              button: { text: "Get Started", href: "#contact" },
              featuresTitle: "Included:",              features: [
                "Google Workspace (5 users)",                "5GB Cloud Storage per user",                "Email Support",                "Basic Setup & Training"
              ]
            },
            {
              id: "professional",              tag: "Most Popular",              tagIcon: Award,
              price: "₾1,499",              period: "/month",              description: "Ideal for mid-size enterprises",              button: { text: "Choose Plan", href: "#contact" },
              featuresTitle: "Included:",              features: [
                "Google Workspace (Unlimited users)",                "100GB Cloud Storage per user",                "Google Cloud Platform (₾500 credit)",                "Priority Support (24/7)",                "Advanced Setup & Training",                "Quarterly Business Reviews"
              ]
            },
            {
              id: "enterprise",              tag: "For Large Organizations",              tagIcon: Zap,
              price: "Custom",              period: "contact us",              description: "Enterprise-grade solutions with dedicated support",              button: { text: "Contact Sales", href: "#contact" },
              featuresTitle: "Included:",              features: [
                "Full Google Workspace Suite",                "Unlimited Cloud Storage",                "GCP & DevOps Services",                "Microsoft 365 Integration",                "24/7 Dedicated Support",                "Custom SLAs",                "On-site Training",                "Compliance & Security Audit"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Our Clients Say"
          description="Hear from Georgian enterprise leaders who have transformed their operations with Geosoft Cloud solutions."
          tag="Success Stories"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "1",              title: "Seamless Migration",              quote: "Geosoft Cloud managed our entire transition to Google Workspace with zero downtime. Their local expertise and 24/7 support were invaluable. Highly recommend.",              name: "David Beridze",              role: "CTO",              imageSrc: "http://img.b2bpic.net/free-photo/bald-man-with-beard-wearing-business-clothes-glasses-smiling-cheerful-showing-pointing-with-fingers-teeth-mouth-dental-health-concept_839833-16033.jpg",              imageAlt: "successful business leader portrait"
            },
            {
              id: "2",              title: "Trusted Partner",              quote: "As an official Google Cloud Partner, Geosoft Cloud delivers enterprise-grade service with genuine Georgian understanding. They truly care about our success.",              name: "Natia Gogoladze",              role: "Operations Director",              imageSrc: "http://img.b2bpic.net/free-photo/business-woman-standing-with-crossed-arms_23-2148095674.jpg",              imageAlt: "female it manager professional portrait"
            },
            {
              id: "3",              title: "Cost Savings & Security",              quote: "We reduced our IT infrastructure costs by 40% and significantly improved security. Geosoft Cloud's transparent pricing and expertise made this possible.",              name: "Giorgi Kvartskhava",              role: "Finance Director",              imageSrc: "http://img.b2bpic.net/free-photo/system-administrator-data-center-managing-servers_482257-115989.jpg",              imageAlt: "male business consultant portrait"
            },
            {
              id: "4",              title: "Outstanding Support",              quote: "The 24/7 multilingual support from Geosoft Cloud is exceptional. They respond quickly and solve issues efficiently. Best decision we made.",              name: "Ketevan Javakhishvili",              role: "Enterprise Manager",              imageSrc: "http://img.b2bpic.net/free-photo/professional-woman-stylish-suit-office-with-tablet-device_23-2150167751.jpg",              imageAlt: "female operations director portrait"
            },
            {
              id: "5",              title: "Digital Transformation",              quote: "Geosoft Cloud guided us through complete digital transformation. Their DevOps expertise and Google Cloud knowledge accelerated our modernization.",              name: "Sandro Iashvili",              role: "Chief Technology Officer",              imageSrc: "http://img.b2bpic.net/free-photo/stylish-bearded-male-dressed-business-suit-white-shirt_613910-8307.jpg",              imageAlt: "male finance director professional portrait"
            },
            {
              id: "6",              title: "Reliable Partner",              quote: "Six years of partnership with Geosoft Cloud—consistently reliable, professional, and innovative. They understand Georgian business culture.",              name: "Mariam Tchkonia",              role: "Technology Director",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-businesswoman-office_329181-19228.jpg",              imageAlt: "female tech director professional portrait"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get in Touch"
          title="Ready to Transform Your Business?"
          description="Contact Geosoft Cloud today. Our specialists will assess your needs and craft the perfect cloud solution for your enterprise. 24/7 local support in Georgian."
          tagIcon={Mail}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Get Started"
          termsText="By clicking Get Started you're confirming that you agree with our Terms and Conditions."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Product",              items: [
                { label: "Google Workspace", href: "#services" },
                { label: "Google Cloud Platform", href: "#services" },
                { label: "DevOps Services", href: "#services" },
                { label: "Microsoft 365", href: "#services" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Pricing", href: "#pricing" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "Google Cloud Docs", href: "https://cloud.google.com/docs" },
                { label: "Workspace Support", href: "https://support.google.com/workspace" },
                { label: "DevOps Blog", href: "#" },
                { label: "Security Center", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "SLA", href: "#" },
                { label: "Compliance", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2024 Geosoft Cloud. Official Google Cloud Partner in Georgia. Trusted by Georgian enterprises since 2018."
        />
      </div>
    </ThemeProvider>
  );
}
