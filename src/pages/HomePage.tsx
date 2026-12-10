import HeroSequenceTyped from "@/components/sections/hero/HeroSequenceTyped";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryNotchCases from "@/components/sections/gallery/GalleryNotchCases";
import TestimonialNotchVideo from "@/components/sections/testimonial/TestimonialNotchVideo";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <LoaderNotchSplit
        brand="Pest Solutions CR"
      />

      <div id="home" data-webild-section="HeroSequenceTyped" data-webild-section-id="HeroSequenceTyped-1" data-section="home" data-scene>
        <HeroSequenceTyped
          label="GUANACASTE COSTA RICA"
          title="Termite Control for Luxury Homes"
          subtitle="Pest control in Nosara, Tamarindo and the Guanacaste coast. Advanced Termatrac scanning finds hidden termites before they damage your investment."
          lines={[
            "Advanced radar detection.",
            "Zero structural drilling.",
            "Full written warranty."
          ]}
          primaryButton={{
            text: "Book Inspection",
            href: "#contact"
          }}
          secondaryButton={{
            text: "WhatsApp Us",
            href: "https://wa.me/50689584040"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/3d-rendering-wooden-house_23-2151264427.jpg"
          imageAlt="3d rendering of wooden house"
          videoSrc="https://videos.pexels.com/video-files/15847594/15847594-hd_1280_720_30fps.mp4"
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Hidden Risk"
          title="The termites you cannot see are already inside your villa structure."
          items={[
            {
              name: "Termatrac Radar"
            },
            {
              name: "Nosara Luxury"
            },
            {
              name: "Tamarindo Coast"
            },
            {
              name: "Samara Estates"
            },
            {
              name: "Resort Care"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Advanced Detection"
          title="Precision scanning without structural damage"
          description="Three integrated sensors identify active termite colonies through solid teak, drywall, and concrete."
          items={[
            {
              label: "Radar",
              title: "Radar Detection",
              description: "Sends patented radar signals through building materials to locate termite movement without drilling walls.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-forest-warden-wearing-binoculars_23-2149557294.jpg",
              imageAlt: "Side view forest warden wearing binoculars",
              cta: {
                text: "Book Inspection",
                href: "#contact"
              }
            },
            {
              label: "Moisture",
              title: "Moisture Sensing",
              description: "Maps hidden moisture pockets inside structural timbers that draw subsurface termites to your property.",
              imageSrc: "https://img.b2bpic.net/free-photo/people-colorful-thermal-scan-with-celsius-degree-temperature_23-2149170122.jpg",
              imageAlt: "People in colorful thermal scan with celsius degree temperature",
              cta: {
                text: "Book Inspection",
                href: "#contact"
              }
            },
            {
              label: "Thermal",
              title: "Thermal Sensing",
              description: "Pinpoints subtle temperature differences produced by active termite nests deep inside luxury walls.",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-resort-with-infinity-pool-mountain-view_23-2152008214.jpg",
              imageAlt: "Luxury resort with infinity pool and mountain view",
              cta: {
                text: "Book Inspection",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="gallery-notch-cases" data-webild-section="GalleryNotchCases" data-webild-section-id="GalleryNotchCases-1" data-section="gallery-notch-cases">
        <GalleryNotchCases
          label="Case Studies"
          title="Targeted Termite Solutions Across Guanacaste Properties"
          ariaLabel="Pest control case studies and completed projects"
          items={[
            {
              title: "Oceanfront Luxury Villa Protection",
              tag: "Private Villa",
              meta: "Nosara Coast",
              description: "Non-invasive Termatrac radar scan and targeted baiting system safeguarding a 6,000 sq ft teak villa without drilling exterior decks.",
              imageSrc: "https://img.b2bpic.net/free-photo/zero-wast-concept-asian-woman-holding-eco-friendly-mesh-shopper-with-fresh-fruits_273443-596.jpg",
              imageAlt: "Zero wast concept. Asian woman holding eco friendly mesh shopper with fresh fruits.",
              href: "#contact"
            },
            {
              title: "Boutique Resort Eco-Shield",
              tag: "Hospitality",
              meta: "Tamarindo",
              description: "Comprehensive subterranean termite perimeter barrier and quarterly pest monitoring for a 24-suite eco-resort.",
              imageSrc: "https://img.b2bpic.net/free-photo/women-farmers-are-researching-soil_1150-8170.jpg",
              imageAlt: "Women farmers are researching the soil.",
              href: "#contact"
            },
            {
              title: "Pre-Construction Soil Treatment",
              tag: "Construction",
              meta: "Playa Grande",
              description: "Preventative soil termiticide barrier and structural timber treatment for a new high-end residential development with written warranty.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-front-door-with-beige-wall-plants_23-2149360586.jpg",
              imageAlt: "Front view of front door with beige wall and plants",
              href: "#contact"
            },
            {
              title: "Historic Teak Residence Preservation",
              tag: "Residential",
              meta: "Sámara Beach",
              description: "Thermal imaging and moisture detection pinpointed nest activity deep within heavy hardwood beams, saving original finishes.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-interviewee-taking-notes_23-2149037865.jpg",
              imageAlt: "Close up on interviewee taking notes",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="testimonial-notch-video-1" data-webild-section="TestimonialNotchVideo" data-webild-section-id="TestimonialNotchVideo-1" data-section="testimonial-notch-video-1">
        <TestimonialNotchVideo
          label="Client Story"
          quote="The Termatrac radar found an active colony inside our teak beams without cutting into the wood."
          name="Ryan Fletcher"
          role="Villa Owner"
          company="Nosara Luxury Villa"
          avatarSrc="https://img.b2bpic.net/free-photo/handsome-caucasian-man-wearing-summer-hat-flowers-shirt-smiling-happy-outdoors_839833-8950.jpg"
          imageSrc="https://img.b2bpic.net/free-photo/front-view-young-female-white-special-suit-yellow-helmet-posing-with-delighted-expression-green-dsk-suit-uniform-science_140725-28764.jpg"
          imageAlt="Front view young female in white special suit and yellow helmet posing with delighted expression on the green dsk suit u"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="FAQ"
          title="Answers to common questions"
          description="Clear answers regarding non-invasive scanning, warranties, and coastal pest protection."
          contactLabel="Need advice?"
          contactTitle="Speak directly with our Guanacaste termite specialists."
          contactButton={{
            text: "Contact us",
            href: "#contact"
          }}
          items={[
            {
              title: "Is the Termatrac inspection free?",
              description: "Diagnostic scans use advanced radar technology and detailed reporting. We offer fixed pricing based on property square footage."
            },
            {
              title: "How does Termatrac detect termites behind walls?",
              description: "It emits harmless radar signals that register tiny movements through wood, plaster, drywall, and concrete without drilling."
            },
            {
              title: "Do you provide a written warranty?",
              description: "Yes. All preventative and corrective treatments include an official written warranty outlining long-term coverage for your luxury property."
            },
            {
              title: "Do you handle pests other than termites?",
              description: "Yes. We provide technical treatments for general coastal pests including ants, scorpions, and beetles across Guanacaste."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Schedule Inspection"
          title="Book a Termatrac Scan Today"
          description="Reach out for non-invasive termite scanning and custom pest solutions in Nosara and Tamarindo."
          itemsTitle="Inspection Process"
          items={[
            "We respond quickly to confirm details",
            "Non-invasive Termatrac scan of your property",
            "Written findings and complete treatment plan"
          ]}
          note="Written warranty included"
          topics={[
            "Luxury Villa Inspection",
            "Hotel & Resort Control",
            "Pre-Construction Treatment",
            "General Pest Control"
          ]}
          submitText="Book Inspection"
          labels={{
            name: "Full name",
            role: "Property type or role",
            phone: "Phone or WhatsApp",
            email: "Email address",
            company: "Villa or business name",
            topic: "Service requested"
          }}
          placeholders={{
            name: "Your name",
            role: "e.g. Homeowner, Villa Manager",
            phone: "+506 8958-4040",
            email: "info@pestsolutionscr.com",
            company: "e.g. Villa Pacifica",
            topic: "Select a service"
          }}
          successText="Thank you. Our team will contact you shortly to confirm your inspection date."
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
