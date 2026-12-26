import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import MirrorStage from "@/components/showcase/MirrorStage";
import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import { buildGiftBoxModel } from "@/components/models/giftBoxGeometry";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import CtaParticleDust from "@/components/sections/statement/CtaParticleDust";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

const TUNNEL_SCREENS = [
  "https://img.b2bpic.net/free-photo/top-view-set-christmas-presents_23-2148317977.jpg",
  "https://img.b2bpic.net/free-photo/top-view-arrangement-natural-material-stationery_23-2148898234.jpg",
  "https://img.b2bpic.net/free-photo/christmas-gift-box-wooden-background-with-small-presents-christmas-light-happy-winter-holidays_482257-17995.jpg",
  "https://img.b2bpic.net/free-photo/beautifully-decorated-present-boxed-wooden-panel_23-2148102763.jpg",
  "https://img.b2bpic.net/free-photo/white-paper-computer-keyboard-christmas-gift-cup-with-marshmallows_23-2147587096.jpg",
  "https://img.b2bpic.net/free-photo/portrait-asian-female-engineer-wearing-uniform-saftey-helmet-standing-confident-cheerful-automation-robot-arm-machine-factory-background_609648-145.jpg",
  "https://img.b2bpic.net/free-photo/packaging-concept_23-2147788403.jpg",
];

const DIAL_ITEMS = [
  { name: "Festival Gifts" },
  { name: "Welcome Kits" },
  { name: "Milestone Awards" },
  { name: "Custom Hampers" },
];

const buildGiftBox = () => buildGiftBoxModel();

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="abstract"
      />

      <LoaderNotchSplit
        brand="Tohfaa"
      />

      <div id="home" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="home" data-scene>
        <ScreenWellHero
          screens={TUNNEL_SCREENS}
          label="Gifting & Uniforms"
          title="For your people. For tomorrow."
          description="Tohfaa simplifies corporate gifting and uniforms with one thoughtful partner, delivering quality that shows your team they truly matter."
          primaryButton={{
            text: "Get a Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Offerings",
            href: "#platform"
          }}
          length={2.8}
        />
      </div>

      <div id="mirror-stage" data-webild-section="MirrorStage" data-webild-section-id="MirrorStage-1" data-section="mirror-stage" data-scene>
        <MirrorStage
          buildModel={buildGiftBox}
          label="Corporate Gifting"
          title="Tohfaa"
          glow="#abff02"
          ariaLabel="3D corporate gift box turning above a glossy floor"
        />
      </div>

      <div id="wordmark-dial" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="wordmark-dial" data-scene>
        <HeroWordmarkDial
          title="Tohfaa"
          colorLabel="Offerings"
          items={DIAL_ITEMS}
          introDelay={0}
          ariaLabel="Tohfaa 3D corporate gift box in front of giant name"
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Corporate Gifting"
          title="Gifts that show respect"
          description="We source, brand, and deliver curated gift sets for employees and partners."
          items={[
            {
              label: "Festive",
              title: "Festival Gifts",
              description: "Curated celebration hampers and luxury festive sets delivered directly to your employees across India.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-set-christmas-presents_23-2148317977.jpg",
              imageAlt: "Top view set of christmas presents",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            },
            {
              label: "Onboarding",
              title: "Welcome Kits",
              description: "Custom branded joining kits with office essentials to give new hires a warm welcome on day one.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-arrangement-natural-material-stationery_23-2148898234.jpg",
              imageAlt: "Top view arrangement of natural material stationery",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            },
            {
              label: "Recognition",
              title: "Milestone Awards",
              description: "High-quality awards and personalized keepsakes that celebrate years of service and dedication.",
              imageSrc: "https://img.b2bpic.net/free-photo/christmas-gift-box-wooden-background-with-small-presents-christmas-light-happy-winter-holidays_482257-17995.jpg",
              imageAlt: "Christmas gift box on wooden background with small presents and Christmas light. Happy winter holidays.",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            },
            {
              label: "Executive",
              title: "Custom Hampers",
              description: "Premium bespoke executive gifts and corporate hampers tailored for key client appreciation.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautifully-decorated-present-boxed-wooden-panel_23-2148102763.jpg",
              imageAlt: "Beautifully decorated present boxed on wooden panel",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Impact & reach"
          title="Delivering care at scale across India"
          description="From custom gift boxes to industrial uniforms, we handle end-to-end sourcing, quality control, and gate delivery for your workforce."
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Campaign-linked orders"
            },
            {
              value: 1,
              label: "Single point of contact"
            },
            {
              value: 50,
              prefix: "+",
              suffix: "k",
              label: "Uniforms delivered"
            },
            {
              value: 28,
              suffix: " states",
              label: "Pan-India gate delivery"
            }
          ]}
        />
      </div>

      <div id="cta-particle-dust-1" data-webild-section="CtaParticleDust" data-webild-section-id="CtaParticleDust-1" data-section="cta-particle-dust-1">
        <CtaParticleDust
          title="Uniforms your team will be proud to wear"
          primaryCta={{
            text: "Request a Quote",
            href: "#contact"
          }}
          secondaryCta={{
            text: "See Offerings",
            href: "#platform"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Turnkey Gifting and Uniform Solutions for Businesses"
          items={[
            {
              label: "Gifting",
              title: "Corporate Gift Bundles",
              description: "Thoughtful onboarding kits, festival hampers, and custom branded merchandise delivered door-to-door.",
              price: "Custom",
              period: "per order",
              features: [
                "Custom branding and design",
                "Eco-friendly packaging options",
                "End-to-end doorstep delivery",
                "Linked social cause impact"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/white-paper-computer-keyboard-christmas-gift-cup-with-marshmallows_23-2147587096.jpg",
              imageAlt: "White paper, computer keyboard, christmas gift and cup with marshmallows",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            },
            {
              label: "Uniforms",
              title: "Industrial & Office Wear",
              description: "Durable high-visibility safety wear, factory coveralls, and tailored corporate attire engineered for comfort.",
              price: "Custom",
              period: "per order",
              features: [
                "Industrial grade textiles",
                "Custom embroidery and badges",
                "Consistent size fitting",
                "Bulk delivery to gate"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-asian-female-engineer-wearing-uniform-saftey-helmet-standing-confident-cheerful-automation-robot-arm-machine-factory-background_609648-145.jpg",
              imageAlt: "Portrait of asian female engineer wearing uniform and saftey helmet standing confident and cheerful next to automation robot arm machine in factory background",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            },
            {
              label: "Complete Care",
              title: "Gifting & Uniform Combo",
              description: "Single-vendor management for all workforce apparel, seasonal gifts, and community cause campaigns.",
              price: "Custom",
              period: "annual partner",
              features: [
                "Dedicated account manager",
                "Unified procurement invoice",
                "Integrated cause contribution",
                "Priority production queues"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/packaging-concept_23-2147788403.jpg",
              imageAlt: "Packaging concept",
              cta: {
                text: "Request quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Client Feedback"
          quote="Tohfaa made our employee gifting effortless with clear updates and outstanding bulk quality."
          name="Priya S."
          role="HR Manager"
          company="Vadodara Tech Hub"
          avatarSrc="https://img.b2bpic.net/free-photo/smiling-woman-black-blazer-portrait_23-2152009548.jpg"
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Inquiry"
          title="Let us take care of your corporate needs."
          description="Share your bulk gifting or industrial uniform requirements for a detailed quote."
          itemsTitle="What happens next"
          items={[
            "Detailed quote and sample selection",
            "Quality check and custom branding",
            "Direct delivery to your site gate"
          ]}
          note="Direct founder-led order support"
          topics={[
            "Corporate gifting",
            "Industrial uniforms",
            "Gifting and uniforms"
          ]}
          submitText="Contact Tohfaa Team"
          labels={{
            name: "Your name *",
            role: "City",
            phone: "Phone or WhatsApp number *",
            email: "Email address",
            company: "Company name *",
            topic: "What do you need? *"
          }}
          placeholders={{
            name: "Enter your full name",
            role: "e.g. Vadodara, Mumbai",
            phone: "+91 98765 43210",
            email: "name@company.com",
            company: "Your company name",
            topic: "Select gifting, uniforms, or both"
          }}
          successText="Thank you! Our team will reach out with a detailed quote within 24 hours."
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again or WhatsApp us."
        />
      </div>
    </>
  );
}
