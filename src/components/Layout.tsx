import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Pest Solutions CR"
          navItems={[
            {
              name: "Technology",
              href: "#platform"
            },
            {
              name: "Termite Risk",
              href: "#about"
            },
            {
              name: "Client Reviews",
              href: "#testimonial-notch-video-1"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Book Inspection",
            href: "#contact"
          }}
          secondaryButton={{
            text: "WhatsApp Us",
            href: "https://wa.me/50689584040"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Pest Solutions CR"
          note="Non-invasive Termatrac termite scanning and precision pest management for luxury homes, resorts, and developments across Guanacaste, Costa Rica."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Overview",
                  href: "#home"
                },
                {
                  text: "Hidden Wood Threats",
                  href: "#about"
                },
                {
                  text: "Termatrac Technology",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "Client Reviews",
                  href: "#testimonial-notch-video-1"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Schedule Inspection",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "WhatsApp",
              href: "https://wa.me/50689584040"
            },
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "Facebook",
              href: "#"
            }
          ]}
          copyright="© 2026 Pest Solutions CR. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
