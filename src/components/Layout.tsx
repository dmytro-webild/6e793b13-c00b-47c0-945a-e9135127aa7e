import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Tohfaa"
          navItems={[
            { name: "Offerings", href: "#offerings" },
            { name: "Gifting", href: "#gifting" },
            { name: "For Tomorrow", href: "#for-tomorrow" },
            { name: "Uniforms", href: "#uniforms" },
            { name: "How It Works", href: "#process" },
            { name: "FAQ", href: "#faq" },
          ]}
          primaryButton={{
            text: "Get a Quote",
            href: "#contact",
          }}
          secondaryButton={{
            text: "WhatsApp",
            href: "https://wa.me/916354850436",
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Tohfaa"
          note="Thoughtful solutions for a better tomorrow. Based in Vadodara, Gujarat, serving businesses across India."
          columns={[
            {
              title: "Offerings",
              links: [
                { text: "Corporate Gifting", href: "#gifting" },
                { text: "The Uniform Co.", href: "#uniforms" },
                { text: "For Tomorrow", href: "#for-tomorrow" },
                { text: "All Offerings", href: "#offerings" },
              ],
            },
            {
              title: "Explore",
              links: [
                { text: "Our Story & Beliefs", href: "#story" },
                { text: "How It Works", href: "#process" },
                { text: "FAQ", href: "#faq" },
                { text: "Request a Quote", href: "#contact" },
              ],
            },
            {
              title: "Contact",
              links: [
                { text: "+91 63548 50436", href: "tel:+916354850436" },
                { text: "WhatsApp Us", href: "https://wa.me/916354850436" },
                { text: "ark@tohfaa.co.in", href: "mailto:ark@tohfaa.co.in" },
                { text: "Vadodara, Gujarat", href: "#contact" },
              ],
            },
          ]}
          socials={[
            { text: "tohfaa.co.in", href: "https://tohfaa.co.in" },
            { text: "WhatsApp", href: "https://wa.me/916354850436" },
          ]}
          copyright="© 2026 Tohfaa. All rights reserved."
          legal="Vadodara, Gujarat · Serving businesses across India"
        />
      </footer>
    </div>
  );
}
