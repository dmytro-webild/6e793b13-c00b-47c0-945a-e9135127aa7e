import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import MirrorStage from "@/components/showcase/MirrorStage";
import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import { buildGiftBoxModel } from "@/components/models/giftBoxGeometry";
import TheIdeaSection from "@/components/sections/story/TheIdeaSection";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import ForTomorrowCauses from "@/components/sections/causes/ForTomorrowCauses";
import CtaParticleDust from "@/components/sections/statement/CtaParticleDust";
import OrderProcessSection from "@/components/sections/process/OrderProcessSection";
import FaqSection from "@/components/sections/faq/FaqSection";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

const TUNNEL_SCREENS = [
  "https://img.b2bpic.net/free-photo/pink-invitations-with-birthday-supplies-marble-background_23-2148239154.jpg",
  "https://img.b2bpic.net/free-photo/pile-winter-sweaters-wooden-chair_23-2147955909.jpg",
  "https://img.b2bpic.net/free-photo/ramadan-concept-with-tea-spices_23-2147791863.jpg",
  "https://img.b2bpic.net/free-photo/potted-plant-wooden-background_23-2148785055.jpg",
  "https://img.b2bpic.net/free-photo/spa-towels-glass-dispensers-relax-style_169016-69499.jpg",
  "https://img.b2bpic.net/free-photo/top-view-elegant-desk-composition_23-2148975838.jpg",
  "https://img.b2bpic.net/free-photo/fabric-texture-background_1385-1383.jpg",
];

const HERO_DIAL_ITEMS = [
  { name: "Corporate Gifting" },
  { name: "The Uniform Co." },
  { name: "For Tomorrow" },
  { name: "One Team to Your Gate" },
];

export default function HomePage() {
  return (
    <>
      <ParticleYardStage />
      <LoaderNotchSplit brand="Tohfaa" />

      <div id="home" data-section="hero">
        <ScreenWellHero
          screens={TUNNEL_SCREENS}
          label="Vadodara, Gujarat · Across India"
          title="For your people. For tomorrow."
          description="Thoughtful solutions for a better tomorrow. One team for corporate gifting, uniforms, and cause-driven products — from inquiry to your gate."
          primaryButton={{
            text: "Request a Quote",
            href: "#contact",
          }}
          secondaryButton={{
            text: "See What We Offer",
            href: "#offerings",
          }}
          ariaLabel="Tohfaa corporate gifting, uniforms, and For Tomorrow showcase"
        />
      </div>

      <div id="mirror-stage" data-section="mirror-stage">
        <MirrorStage
          buildModel={buildGiftBoxModel}
          label='Tohfaa means "gift"'
          title="Tohfaa"
          glow="#c9a45c"
          ariaLabel="Turning 3D emerald and gold Tohfaa gift box reflecting on a glossy floor"
        />
      </div>

      <div id="wordmark-dial" data-section="wordmark-dial">
        <HeroWordmarkDial
          title="Tohfaa"
          colorLabel="One Team · Three Pillars"
          modelLabel="Emerald & Satin Gold"
          items={HERO_DIAL_ITEMS}
          ariaLabel="Floating 3D Tohfaa gift box in front of brand dial"
        />
      </div>

      <div id="story" data-section="story">
        <TheIdeaSection
          label="The Idea"
          title="One team, not several suppliers"
          paragraphs={[
            "Companies buy gifts, joining kits, and uniforms from many vendors — and the HR or purchase manager ends up carrying it all. Tohfaa lets you look after your people in one place.",
            "We are a founder-led company in Vadodara, Gujarat, serving businesses across India. From inquiry and written quote to sourcing, quality checks, packing, and delivery to your gate, one team handles the whole job.",
            "What a company gives and asks its team to wear says how it values them. Every order with us also carries a cause that gives back.",
          ]}
          beliefsTitle="What We Believe"
          beliefs={[
            {
              title: "People come first.",
              description: "Gifts and uniforms are meant for the people who keep your business moving.",
            },
            {
              title: "Details are respect.",
              description: "Fabric, stitching, wrapping, and matching batches show care without noise.",
            },
            {
              title: "Dependable, not impressive.",
              description: "Clear quotes, careful checks, and steady follow-through matter more than show.",
            },
            {
              title: "Business can leave something behind.",
              description: "Every order carries a cause built into the product itself.",
            },
            {
              title: "Honesty over hype.",
              description: "Plain words, realistic commitments, and everything confirmed in writing.",
            },
          ]}
          audienceLabel="Who We Reach"
          audience={[
            "HR & admin teams",
            "Purchase managers",
            "Plant managers",
            "Founders",
            "CSR leads",
          ]}
          sectorsLabel="Sectors We Serve"
          sectors={[
            "Manufacturing",
            "Pharma & healthcare",
            "Education",
            "Offices",
          ]}
          sectorsNote="We already supply pharmaceutical and healthcare companies across Gujarat and deliver to business gates across India."
        />
      </div>

      <div id="offerings" data-section="offerings">
        <PricingTierCards
          label="What We Offer"
          title="Three pillars under one roof"
          description="Corporate gifting, industrial and corporate uniforms, and products carrying causes we create ourselves — managed end to end by one team."
          items={[
            {
              label: "Corporate Gifting",
              title: "Tohfaa",
              description: "Corporate gifting designed with care and branded for your team and clients.",
              features: [
                "Festival and Diwali gifts",
                "Employee joining kits",
                "Recognition and client gifts",
                "Linen and towel sets",
                "Custom branding and packaging",
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-gift-flower-with-copy-space_23-2148231196.jpg",
              imageAlt: "Elegant gift and flower with copy space",
              cta: {
                text: "Inquire for Gifting",
                href: "#contact",
              },
            },
            {
              label: "Uniforms",
              title: "The Uniform Co. by Tohfaa",
              description: "Industrial and corporate uniforms built around your team's daily work.",
              features: [
                "Your chosen fabric, fit, and colours",
                "Custom embroidery or printing",
                "Repeat batches that match",
                "Quality checks before dispatch",
                "Delivered to your gate",
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-chef-attire_23-2151217181.jpg",
              imageAlt: "Top view over chef attire",
              cta: {
                text: "Inquire for Uniforms",
                href: "#contact",
              },
            },
            {
              label: "Cause-Driven Products",
              title: "For Tomorrow by Tohfaa",
              description: "Cause-driven products carrying campaigns we design ourselves.",
              features: [
                "Trees, clean water, community, and animal welfare",
                "Campaigns created and built by Tohfaa",
                "No campaign design required from your team",
                "Paired thoughtfully with seasonal and everyday orders",
                "More campaigns added through the year",
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/three-potted-succulents-white-surface-blue-wall_9975-134633.jpg",
              imageAlt: "Three Potted Succulents on White Surface and Blue Wall",
              cta: {
                text: "Explore Causes",
                href: "#for-tomorrow",
              },
            },
          ]}
        />
      </div>

      <div id="gifting" data-section="gifting">
        <FeaturesExpandCards
          label="Tohfaa · Corporate Gifting"
          title="Gifts your team will remember"
          description="Practical, thoughtful gifts packed and branded with care — delivered straight to your gate across India."
          items={[
            {
              label: "Festive",
              title: "Festival & Diwali Gifts",
              description: "Thoughtful festive hampers prepared and packed cleanly for your employees, leadership, and clients.",
              imageSrc: "https://img.b2bpic.net/free-photo/buddha-figurine-still-life_23-2150514606.jpg",
              imageAlt: "Buddha figurine still life",
            },
            {
              label: "Onboarding",
              title: "Joining Kits",
              description: "Welcome kits customized with your branding so every new member of your team feels valued on day one.",
              imageSrc: "https://img.b2bpic.net/free-photo/blank-paper-notepad-pencils-tea-cup-diary-potted-plant-colored-background_23-2147979152.jpg",
              imageAlt: "Blank paper; notepad; pencils; tea cup; diary and potted plant on colored background",
            },
            {
              label: "Appreciation",
              title: "Recognition & Client Gifts",
              description: "Considered gifts that mark team milestones and express quiet gratitude to the clients you work with.",
              imageSrc: "https://img.b2bpic.net/free-photo/gift-box-decorated-with-ribbons-decorative-roses-knitted-items-original-gift-wrapping-valentine-s-day_169016-8655.jpg",
              imageAlt: "Gift box decorated with ribbons and decorative roses on knitted items. Original gift wrapping for valentines day.",
            },
            {
              label: "Home & Linen",
              title: "Linen & Towel Sets",
              description: "Soft, useful linen and towel sets finished with clean packaging and custom branding for your company.",
              imageSrc: "https://img.b2bpic.net/free-photo/spa-composition-with-towels-bath-bombs-sea-salt_169016-28695.jpg",
              imageAlt: "Spa composition with towels bath bombs and sea salt",
            },
          ]}
        />
      </div>

      <div id="for-tomorrow" data-section="for-tomorrow">
        <GalleryParticleYard
          label="For Tomorrow by Tohfaa"
          title="Every order carries a cause we build ourselves"
          description="We create the campaigns around trees, clean water, community, and animal welfare and build them into our products. Your team does not need to design a campaign. Here is how our sustainable planter campaign works:"
          items={[
            {
              value: 10,
              suffix: " planters",
              label: "For every 10 sustainable planters ordered",
            },
            {
              value: 1,
              suffix: " tree",
              label: "We plant 1 tree through plantation partners",
            },
            {
              value: 1000,
              suffix: " planters",
              label: "Example order of 1,000 sustainable planters",
            },
            {
              value: 100,
              suffix: " trees",
              label: "100 trees planted as part of that order",
            },
          ]}
        />
        <ForTomorrowCauses
          causes={[
            {
              icon: "trees",
              title: "Trees",
              description: "Planting trees through plantation partners linked directly to sustainable planter orders.",
            },
            {
              icon: "water",
              title: "Clean water",
              description: "Campaigns focused on supporting access to clean water built into selected product ranges.",
            },
            {
              icon: "community",
              title: "Community",
              description: "Thoughtful seasonal campaigns supporting practical everyday needs in rural areas and villages.",
            },
            {
              icon: "animals",
              title: "Animal welfare",
              description: "Care-led initiatives supporting animal welfare as part of our year-round campaign calendar.",
            },
          ]}
          campaigns={[
            {
              tag: "Campaign Example · Trees",
              title: "Sustainable Planters that plant trees",
              description: "For every 10 sustainable planters bought, we plant 1 tree through our plantation partners. On an order of 1,000 planters, 100 trees are planted.",
              note: "Built into the order · No campaign setup needed",
              imageSrc: "https://img.b2bpic.net/free-photo/cozy-hobby-growing-indoor-plants-home_185193-108757.jpg",
              imageAlt: "Cozy hobby growing indoor plants at home",
            },
            {
              tag: "Campaign Example · Community",
              title: "Women's Day Gift Set & rural hygiene",
              description: "On Women's Day we create a gift set for women, paired with a campaign providing female hygiene products in rural areas and villages.",
              note: "Seasonal campaign · More follow through the year",
              imageSrc: "https://img.b2bpic.net/free-photo/spa-skin-care-items-wooden-box_169016-5046.jpg",
              imageAlt: "Thoughtful Women's Day gift box wrapped in soft cloth with botanical accents",
            },
          ]}
          footerNote="For Tomorrow campaigns are created and run by Tohfaa — you simply choose the products that fit your team, and the cause travels with the order."
        />
      </div>

      <div id="uniforms" data-section="uniforms">
        <CtaParticleDust
          label="The Uniform Co. by Tohfaa"
          title="Uniforms built for the work your team does"
          description="Industrial and corporate uniforms made in your fabric, fit, and colours — with embroidery or printing, and repeat batches that match."
          primaryCta={{
            text: "Request a Uniform Quote",
            href: "#contact",
          }}
          secondaryCta={{
            text: "See How Orders Work",
            href: "#process",
          }}
        />
      </div>

      <div id="process" data-section="process">
        <OrderProcessSection
          label="How An Order Works"
          title="Simple, steady, and handled in one place"
          description="Four plain steps from your first message to delivery at your gate — with repeat batches kept consistent."
          steps={[
            {
              title: "Send an inquiry",
              description: "Write to us through the form, call, or send a message on WhatsApp at +91 63548 50436.",
            },
            {
              title: "Clear written quote",
              description: "We share a plain written quote covering your requirement, branding, and order-specific terms.",
            },
            {
              title: "Make & check quality",
              description: "We source, produce, finish with your branding, inspect quality, and pack every item carefully.",
            },
            {
              title: "Deliver to your gate",
              description: "Your order arrives at your gate across India. When you need repeat orders, we handle those too.",
            },
          ]}
          closingNote="From inquiry to your gate, you deal with one dependable team — not a chain of separate suppliers."
          primaryCta={{
            text: "Start an Inquiry",
            href: "#contact",
          }}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSection
          label="Honest Answers"
          title="Questions you may have"
          description="Anything that depends on your specific order — timelines, quantities, samples, or pricing — is confirmed honestly in your written quote."
          items={[
            {
              question: "Where is Tohfaa based and where do you deliver?",
              answer: "Tohfaa is a founder-led company based in Vadodara, Gujarat. We supply pharmaceutical and healthcare companies across Gujarat and deliver to business gates across India.",
            },
            {
              question: "What do you handle on an order?",
              answer: "We handle the whole job: inquiry, written quote, sourcing, quality checks, packing, and delivery to your gate — plus repeat orders when your team needs more.",
            },
            {
              question: "What is your minimum order quantity?",
              answer: "Minimum quantities depend on the product, fabric, branding, and packaging you choose. Share your approximate quantity and we will confirm what applies in your written quote.",
            },
            {
              question: "How long does delivery take?",
              answer: "Timelines depend on the items, customization, and quantity of your order. We confirm realistic delivery dates in your written quote before production begins.",
            },
            {
              question: "Can we request samples before placing a full order?",
              answer: "Sample availability depends on the specific gift or uniform item. Mention it in your inquiry and we will confirm what is available in your written quote.",
            },
            {
              question: "How do repeat uniform batches stay consistent?",
              answer: "We keep note of your fabric, fit, colours, and embroidery or printing details so repeat batches match your earlier uniform orders.",
            },
            {
              question: "Do you supply FR (flame-resistant) workwear?",
              answer: "No. The Uniform Co. by Tohfaa supplies industrial and corporate uniforms, not FR workwear.",
            },
            {
              question: "Do we need to design a campaign for For Tomorrow?",
              answer: "No. We create the campaigns ourselves across trees, clean water, community, and animal welfare, and build them directly into our products.",
            },
            {
              question: "How is pricing shared?",
              answer: "Every order receives a clear written quote tailored to your chosen products, branding, quantity, and delivery city.",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get In Touch"
          title="Tell us what your team needs"
          description="Send a short note below, call, or message us on WhatsApp. We will reply with a clear written quote tailored to your requirement."
          contactDetails={[
            {
              label: "Phone & WhatsApp",
              value: "+91 63548 50436",
              href: "https://wa.me/916354850436",
            },
            {
              label: "Email",
              value: "ark@tohfaa.co.in",
              href: "mailto:ark@tohfaa.co.in",
            },
            {
              label: "Website",
              value: "tohfaa.co.in",
              href: "https://tohfaa.co.in",
            },
            {
              label: "Location",
              value: "Vadodara, Gujarat",
            },
          ]}
          itemsTitle="What happens next"
          items={[
            "We read your requirement and reach out if we need any detail clarified",
            "You receive a clear written quote for your order",
            "Once approved, we make it, check quality, and deliver to your gate",
          ]}
          note="Founder-led · Vadodara, Gujarat"
          needOptions={["Gifting", "Uniforms", "Both"]}
          labels={{
            name: "Name",
            company: "Company",
            role: "Role",
            phone: "Phone or WhatsApp",
            email: "Email",
            city: "City",
            need: "Need",
            quantity: "Quantity",
            message: "Message",
          }}
          placeholders={{
            name: "Your full name",
            company: "Your company name",
            role: "HR, Purchase, Plant Manager, Founder...",
            phone: "+91 ...",
            email: "name@company.com",
            city: "Your city",
            need: "Select gifting, uniforms, or both",
            quantity: "Approximate quantity",
            message: "Occasion, uniform fabric or fit notes, or anything else helpful",
          }}
          submitText="Send Inquiry"
          successText="Thank you for writing to Tohfaa. We have received your inquiry and will reply with a clear written quote. To speak sooner, call or message us on WhatsApp at +91 63548 50436."
          sendingText="Sending inquiry..."
          errorText="Not sent — please try again or WhatsApp +91 63548 50436."
        />
      </div>
    </>
  );
}
