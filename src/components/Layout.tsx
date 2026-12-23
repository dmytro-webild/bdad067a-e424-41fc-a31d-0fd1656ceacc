import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Beit Nar"
          navItems={[
            {
              name: "Grill Menu",
              href: "#product"
            },
            {
              name: "Our Story",
              href: "#about"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq-slash-list"
            },
            {
              name: "Location",
              href: "#contact-reserve-form"
            }
          ]}
          primaryButton={{
            text: "Call Us",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Beit Nar"
          stickerText="charcoal grill"
          newsletterTitle="Stay Updated"
          emailLabel="Email*"
          emailPlaceholder="your@email.com"
          submitText="Subscribe"
          imageSrc="https://img.b2bpic.net/free-photo/diet-menu-healthy-fresh-vegetable-fruit-salad-vegan-lunch-bowl-buddha-bowl-salad-with-ingredients-healthy-balanced-vegetarian-food-concept_1150-37835.jpg?_wi=2"
          imageAlt="Authentic charcoal grill meat platter over glowing fire"
          caption="/Authentic Charcoal Grill in Riyadh"
          columns={[
            {
              title: "Address",
              items: [
                {
                  label: "King Fahd Road, Al Olaya, Riyadh"
                },
                {
                  label: "Get Directions",
                  href: "#"
                }
              ]
            },
            {
              title: "Hours",
              items: [
                {
                  label: "12:00 PM to 12:00 AM"
                },
                {
                  label: "Open Daily"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Call us",
                  href: "#contact-reserve-form"
                },
                {
                  label: "info@beitnar.sa",
                  href: "mailto:info@beitnar.sa"
                }
              ]
            },
            {
              title: "Socials",
              items: [
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "TikTok",
                  href: "#"
                },
                {
                  label: "Facebook",
                  href: "#"
                }
              ]
            },
            {
              title: "Navigation",
              items: [
                {
                  label: "Charcoal Menu",
                  href: "#product"
                },
                {
                  label: "Our Story",
                  href: "#about"
                },
                {
                  label: "Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Contact Us",
                  href: "#contact-reserve-form"
                }
              ]
            }
          ]}
          copyright="© 2026 Beit Nar Riyadh. All rights reserved."
          credit="Made with Webild"
          successText="Thank you for subscribing"
          sendingText="Subscribing..."
          errorText="Something went wrong. Please try again."
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
