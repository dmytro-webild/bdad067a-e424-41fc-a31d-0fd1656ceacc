import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import AboutScatteredPolaroids from "@/components/sections/about/AboutScatteredPolaroids";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import MetricsStickerBand from "@/components/sections/metrics/MetricsStickerBand";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/shish-grill-outside-meal-fire_1203-5475.jpg",
          "https://img.b2bpic.net/free-photo/top-view-different-types-kebabas-beef-chicken-lamb-ribs-wooden-table_140725-11582.jpg",
          "https://img.b2bpic.net/free-photo/caucasian-traditional-kebab-platter-with-grilled-foods-herbs_114579-3154.jpg",
          "https://img.b2bpic.net/free-photo/close-up-tasty-white-pita-bread_23-2148294995.jpg",
          "https://img.b2bpic.net/free-photo/diet-menu-healthy-fresh-vegetable-fruit-salad-vegan-lunch-bowl-buddha-bowl-salad-with-ingredients-healthy-balanced-vegetarian-food-concept_1150-37835.jpg"
        ]}
        label="/Igniting the coals"
        caption="/Beit Nar Riyadh"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Beit Nar"
          description="Experience authentic charcoal-grilled meats and fresh meze in the heart of Riyadh."
          imageSrc="https://img.b2bpic.net/free-photo/shish-grill-outside-meal-fire_1203-5475.jpg"
          imageAlt="meat skewers grilling over fire"
          leftLabel="/Authentic Lebanese"
          rightLabel="/Scroll down"
          marquee={[
            "Charcoal Grill",
            "Fresh Meze Daily",
            "Heart of Riyadh"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Our Story"
          title="The Art of Charcoal Grilling"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-skewers-meat-fire_23-2148301274.jpg",
              imageAlt: "Top view skewers of meat and fire",
              caption: "Glowing real charcoal fire",
              sticker: "slow grilled"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/small-herbs-gutab-stuffed-flatbread-served-with-yogurt_140725-5927.jpg",
              imageAlt: "Small herbs gutab stuffed flatbread served with yogurt",
              caption: "Fresh authentic mezze"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-chopping-board-with-delicious-kebab-vegetables_23-2148685534.jpg",
              imageAlt: "High angle of chopping board with delicious kebab and vegetables",
              caption: "Tender seasoned meats",
              sticker: "made with care"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-tasty-fresh-bread-with-eggs-dark-background-cake-pie-tea-sugar-bun-bake-dough-biscuit_179666-46669.jpg",
              imageAlt: "Top view tasty fresh bread with eggs on dark background cake pie tea sugar bun bake dough biscuit",
              caption: "Warm pita baked daily"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-table-full-delicious-food-assortment_23-2149141335.jpg",
              imageAlt: "Top view table full of delicious food assortment",
              caption: "Generous hospitality"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/ Our Specialties"
          title="Chef's Charcoal Selections"
          items={[
            {
              name: "Lamb Skewers",
              imageSrc: "https://img.b2bpic.net/free-photo/pork-kebab-is-delicious-juicy-beautiful-food-photo_132075-14702.jpg",
              imageAlt: "pork kebab is delicious and juicy beautiful food photo"
            },
            {
              name: "Mixed Grill",
              imageSrc: "https://img.b2bpic.net/free-photo/assorted-meat-kebab-with-onions-herbs-grilled-vegetables_140725-5629.jpg",
              imageAlt: "Assorted meat kebab with onions herbs and grilled vegetables"
            },
            {
              name: "Homestyle Hummus",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-high-protein-vegan-meal-composition_23-2149039369.jpg",
              imageAlt: "Delicious high protein vegan meal composition"
            },
            {
              name: "Fresh Taboon Bread",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-traditional-jewish-food-high-angle_23-2148814477.jpg",
              imageAlt: "Delicious traditional jewish food high angle"
            },
            {
              name: "Shish Tawook",
              imageSrc: "https://img.b2bpic.net/free-photo/fried-chicken-meat-tomato-with-rice_140725-6433.jpg",
              imageAlt: "Fried chicken meat and tomato with rice"
            },
            {
              name: "Fattoush Salad",
              imageSrc: "https://img.b2bpic.net/free-photo/mix-salad-cucumbers-tomatoes-with-cheese-greens_140725-2993.jpg",
              imageAlt: "Mix salad of cucumbers and tomatoes with cheese and greens"
            },
            {
              name: "Meze Appetizers",
              imageSrc: "https://img.b2bpic.net/free-photo/variety-delicious-mexican-dishes-arranged-concrete-background_23-2148042503.jpg",
              imageAlt: "Variety of delicious mexican dishes arranged over concrete background"
            }
          ]}
          button={{
            text: "Contact Beit Nar",
            href: "#contact-reserve-form"
          }}
        />
      </div>

      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="Our Journey"
          title="Serving Riyadh with Pride"
          items={[
            {
              value: "100+",
              label: "authentic recipes",
              imageSrc: "https://img.b2bpic.net/free-photo/caucasian-traditional-kebab-platter-with-grilled-foods-herbs_114579-3154.jpg",
              imageAlt: "assorted lebanese appetizers and dips"
            },
            {
              value: "500+",
              label: "daily meals served",
              imageSrc: "https://img.b2bpic.net/free-photo/lule-kebab-with-fried-vegetables_140725-1809.jpg",
              imageAlt: "grilled meat and chicken platter"
            },
            {
              value: 10,
              label: "years of experience",
              imageSrc: "https://img.b2bpic.net/free-photo/table-with-glasses-ready-lunch_1203-632.jpg",
              imageAlt: "clay pot with soup and herbs"
            },
            {
              value: "100%",
              label: "charcoal grilled",
              imageSrc: "https://img.b2bpic.net/free-photo/diet-menu-healthy-fresh-vegetable-fruit-salad-vegan-lunch-bowl-buddha-bowl-salad-with-ingredients-healthy-balanced-vegetarian-food-concept_1150-37835.jpg?_wi=1",
              imageAlt: "meat platter with fire"
            }
          ]}
          sticker="fired with care"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Customer Reviews"
          title="Voices of Beit Nar"
          items={[
            {
              name: "Ahmed Al-Farsi",
              caption: "Food Blogger",
              quote: "The best charcoal grill in Riyadh. Truly authentic flavors.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-couple-enjoying-cafe-while-talking-waiter_637285-579.jpg",
              imageAlt: "Ahmed Al-Farsi dining at Beit Nar"
            },
            {
              name: "Sarah M.",
              caption: "Local Resident",
              quote: "I love the warm hospitality and the fresh grilled meats.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-eating-salad-cafe_1303-13686.jpg",
              imageAlt: "Young woman eating salad in a cafe"
            },
            {
              name: "Khalid S.",
              caption: "Frequent Diner",
              quote: "Beit Nar feels like home every time I visit.",
              imageSrc: "https://img.b2bpic.net/free-photo/people-eating-cooked-barbecue-plates-table_23-2148167554.jpg",
              imageAlt: "People eating cooked barbecue in plates on table "
            },
            {
              name: "Layla O.",
              caption: "Riyadh Foodie",
              quote: "The charcoal flavor is consistent and absolutely delicious.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-people-sitting-table_23-2149001340.jpg",
              imageAlt: "family eating dinner outdoors"
            },
            {
              name: "Omar Y.",
              caption: "Regular Guest",
              quote: "Amazing food, wonderful service, and great atmosphere.",
              imageSrc: "https://img.b2bpic.net/free-photo/restaurant-chilling-out-classy-lifestyle-reserved-concept_53876-15896.jpg",
              imageAlt: "Restaurant Chilling Out Classy Lifestyle Reserved Concept"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/Information"
          title="Common Questions"
          description="Got a question about our menu or reservations?"
          sticker="ask away"
          items={[
            {
              title: "Do you offer delivery?",
              description: "Currently, we focus on providing the best dining experience in our restaurant."
            },
            {
              title: "Do you have family tables?",
              description: "Yes, we have spacious tables suitable for families and larger groups."
            },
            {
              title: "Are your ingredients halal?",
              description: "Yes, we strictly use high-quality halal-certified ingredients."
            },
            {
              title: "Do I need to book a table?",
              description: "Walk-ins are always welcome, though you can call us directly for larger family gatherings."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Call Us"
          title="Join Us at Beit Nar"
          description="Ready for an authentic charcoal grill experience? We'd love to have you at Beit Nar."
          submitText="Reserve Table"
          successText="We will confirm your reservation shortly."
          sendingText="Sending request..."
          errorText="Unable to submit, please call us."
          details={[
            "King Fahd Road, Al Olaya, Riyadh",
            "Daily: 12:00 PM – 12:00 AM",
            "#contact"
          ]}
          imageAlt="Lebanese meat skewers grilling over charcoal"
          stickerText="Charcoal Grilled"
          labels={{
            name: "Full Name",
            email: "Email Address",
            date: "Date",
            guests: "Guests",
            note: "Notes"
          }}
        />
      </div>
    </>
  );
}
