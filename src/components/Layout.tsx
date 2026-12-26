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
            {
              name: "Corporate Gifts",
              href: "#platform"
            },
            {
              name: "Uniforms",
              href: "#cta-particle-dust-1"
            },
            {
              name: "Why Tohfaa",
              href: "#work"
            },
            {
              name: "Contact Us",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Request Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Solutions",
            href: "#platform"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Tohfaa Gifting Solutions"
          note="Thoughtful corporate gifting and custom industrial uniforms across India. For your people. For tomorrow."
          columns={[
            {
              title: "Offerings",
              links: [
                {
                  text: "Corporate Gifting",
                  href: "#platform"
                },
                {
                  text: "Industrial Uniforms",
                  href: "#cta-particle-dust-1"
                },
                {
                  text: "Pricing & Packages",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Tohfaa",
                  href: "#home"
                },
                {
                  text: "Work Showcase",
                  href: "#work"
                },
                {
                  text: "Inquire Now",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "WhatsApp",
              href: "#"
            }
          ]}
          copyright="© 2026 Tohfaa Gifting Solutions. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
