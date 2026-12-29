import type { Project } from './projects';

export interface StoryMeta {
  label: string;
  value: string;
}

export interface StoryImage {
  src: string;
  caption?: string;
}

export interface StoryVideo {
  id: string;
  label: string;
  caption?: string;
}

export interface StorySection {
  heading: string;
  kicker?: string;
  body: string[];
  images?: StoryImage[];
  videos?: StoryVideo[];
  quote?: string;
}

export interface BrandStory {
  eyebrow: string;
  intro: string;
  meta: StoryMeta[];
  services: string[];
  sections: StorySection[];
  results: Array<{ label: string; value: string }>;
  website?: string;
  socials?: Array<{ label: string; url: string; icon: string }>;
  verificationUrl?: string;
  disclaimer?: string;
}

// ─── Full, hand-written brand stories (keyed by project slug) ────────────────
export const BRAND_STORIES: Record<string, BrandStory> = {
  tonivia: {
    eyebrow: 'Brand Story',
    intro: 'Building a beauty brand people could discover, experience, and buy from.',
    meta: [
      { label: 'Client', value: 'Tonivia Makeup' },
      { label: 'Industry', value: 'Beauty & Cosmetics' },
      { label: 'Business Model', value: 'Private-label cosmetics' },
      { label: 'Project Focus', value: 'Brand Building & Revenue Growth' },
    ],
    services: [
      'Brand Positioning',
      'Go-to-Market Strategy',
      'UGC Marketing',
      'Experiential Marketing',
      'Community Building',
      'Performance & Growth',
    ],
    socials: [
      { label: 'Instagram', url: 'https://www.instagram.com/tonivia_makeup', icon: 'ri-instagram-line' },
      { label: 'TikTok', url: 'https://www.tiktok.com/@tonivia_makeup', icon: 'ri-tiktok-line' },
    ],
    results: [
      { value: '3M+', label: 'Impressions per campaign' },
      { value: '3', label: 'Main product launches' },
      { value: '30K', label: 'Units sold' },
      { value: 'Online + Offline', label: 'Integrated customer acquisition and sales channels' },
    ],
    disclaimer:
      'Provisional figures based on three main product launches, with approximately 30,000 units sold and over 3 million impressions reported per campaign. Final figures should be reconciled with sales records before publication.',
    sections: [
      {
        heading: 'The brief: Build a brand that sells',
        kicker: 'Where it started',
        body: [
          'Breaking into the beauty industry is one thing. Building a brand that people trust enough to spend their money on is another.',
          'Tonivia Makeup was a new private-label cosmetics brand entering a competitive beauty market with a growing portfolio of products, from foundations and lip glosses to eyeshadows, cluster lashes, and beauty accessories.',
          'The ambition was clear: introduce products that customers would love, build a recognizable brand, and consistently generate sales.',
          "But Tonivia was starting without an established market presence, a strong community, or the marketing infrastructure needed to support repeated product launches. The brand also had a limited budget, which meant every marketing decision needed to be intentional.",
          "Brandstack was brought in to develop the brand's positioning, establish its marketing and sales infrastructure, and lead the go-to-market efforts across multiple product launches.",
          "Our assignment wasn't simply to make the brand visible. We needed to build a brand that could turn visibility into trust, trust into demand, and demand into actual purchases.",
        ],
        images: [
          {
            src: 'https://readdy.ai/api/search-image?query=Elegant%20beauty%20brand%20product%20range%20featuring%20foundation%20bottles%20and%20lip%20glosses%20styled%20on%20a%20soft%20neutral%20backdrop%2C%20warm%20studio%20lighting%2C%20clean%20editorial%20cosmetics%20photography%2C%20high%20detail&width=1200&height=1500&seq=tonivia-brief-a&orientation=portrait',
            caption: 'The product range that started it all, foundations, glosses, and palettes.',
          },
          {
            src: 'https://readdy.ai/api/search-image?query=Close%20up%20of%20glossy%20makeup%20swatches%20in%20rich%20skin%20tones%20with%20soft%20shadows%2C%20warm%20editorial%20beauty%20photography%2C%20high%20detail&width=1200&height=1500&seq=tonivia-brief-b&orientation=portrait',
            caption: 'Shades built for real skin, the range that shaped the brand.',
          },
        ],
      },
      {
        heading: 'The thinking: In beauty, seeing is believing',
        kicker: 'How we approached it',
        body: [
          "When we approached Tonivia's growth strategy, we started by looking at how people discover and make decisions about beauty products.",
          "Beauty is an inherently visual and experience-driven category. A customer might discover a foundation through an Instagram Reel, but seeing how it sits on somebody's skin can influence whether they consider buying it. A lip gloss might catch someone through an advertisement, but watching someone apply it can help them imagine how it would look on them.",
          'And sometimes, nothing replaces the opportunity to experience the product firsthand.',
          'For a new brand without an established reputation, we recognized that building trust would be just as important as generating awareness. We needed customers to see the products in use, hear about them from relatable people, interact with them in real life, and find a straightforward way to purchase.',
          'This led us to a strategy built around three connected ideas: visibility, experience, and conversion. We would use digital content to introduce the brand, community and user-generated content to make it relatable, and physical activations to bring the products closer to customers. Then we would connect those experiences to a sales system that could support consistent growth.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/2c65ef59-e8b6-4d4a-aa3b-9f1d293f086d_compressed_AYGL8716.webp',
            caption: 'Showing the product on real skin, the heart of a seeing-is-believing content strategy.',
          },
        ],
        quote: 'In beauty, seeing is believing. Experiencing is even better.',
      },
      {
        heading: 'Building the brand behind the products',
        kicker: 'Laying the foundation',
        body: [
          'Before scaling marketing campaigns, we needed to establish the foundation that would make Tonivia recognizable and easier to purchase from.',
          "The team at Brandstack worked on the brand's positioning, communication direction, digital presence, and marketing infrastructure.",
          'Instagram and TikTok became our primary digital platforms, allowing us to reach beauty-conscious audiences through product demonstrations, tutorials, creator-led content, and campaign storytelling. We developed a content direction that focused on making the products understandable, desirable, and relevant to everyday beauty routines.',
          "Alongside the brand's digital presence, we incorporated e-commerce infrastructure to support product discovery, purchasing, and sales tracking.",
          'This was particularly important because Tonivia was not launching a single hero product. The brand had multiple categories to introduce, each with different selling points and customer considerations. We needed a structure that could accommodate new launches without having to rebuild the entire marketing approach every time.',
          "The objective was to create a consistent brand experience, whether someone encountered Tonivia through a social media post, a creator's video, an advertisement, or an online store.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/90c26391-ad2d-4bed-9f83-85c46eb5b6f2_compressed_WhatsApp-Image-2025-03-31-at-14.54.08_afdd0f4a.webp',
            caption: 'The Melanin Collection lip glosses, a core part of the product line-up.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/2cf2f164-8152-4408-9cc5-8e6413603c49_compressed_IMG_9211.webp',
            caption: 'A full-coverage eyeshadow palette built for the range.',
          },
        ],
      },
      {
        heading: 'The strategy: Let the products speak through people',
        kicker: 'UGC and community',
        body: [
          'With a limited marketing budget, we needed to be creative about how we built awareness and generated demand.',
          "Rather than relying heavily on expensive productions or large influencer campaigns, we made user-generated content one of the central pillars of Tonivia's marketing strategy. We wanted customers to see the products being used by people they could relate to.",
          "From foundation applications and lip gloss demonstrations to eyeshadow tutorials and lash installations, we used content to show how Tonivia's products worked in real situations.",
          'These videos served several purposes. They introduced products to new audiences, demonstrated their benefits, answered questions visually, and helped customers imagine incorporating them into their own routines. More importantly, they helped the brand communicate through experiences rather than promotional claims alone.',
          'Alongside UGC, we worked on building a community around Tonivia, creating opportunities for customer conversations, product discovery, and ongoing engagement. We combined this organic approach with paid advertising to extend campaign reach and direct prospective customers toward purchase.',
          'Instead of treating content creation, community management, and advertising as separate activities, we brought them together into a connected growth approach. Each piece of content had a role to play, whether that was attracting attention, building familiarity, demonstrating product value, or encouraging a purchase.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/e9e10337-3811-44a7-9b98-93373386676d_compressed_AZWQ2264.webp',
            caption: 'Campaign faces for the foundation range, relatable people using the products.',
          },
        ],
        videos: [
          {
            id: 'DOVyXr6U25Y',
            label: 'Launch campaign film',
            caption: 'Short-form campaign content from a Tonivia product launch.',
          },
          {
            id: 'wfTrZ92Ryww',
            label: 'Product story film',
            caption: 'Product storytelling created for social.',
          },
        ],
        quote: 'We wanted customers to see the products being used by people they could relate to.',
      },
      {
        heading: 'Taking Tonivia beyond the screen',
        kicker: 'Experiential marketing',
        body: [
          "As we developed the brand's digital presence, we also recognized the importance of creating physical experiences.",
          'Beauty products are personal. Customers often want to see shades, explore textures, ask questions, and experience products before committing to a purchase. So we took Tonivia into the real world.',
          'Through experiential marketing activations at trade fairs, the creatives at Brandstack brought the products directly to prospective customers. These activations allowed people to discover Tonivia in person, try different products, interact with the brand, and make purchases on the spot.',
          'For customers who were encountering Tonivia for the first time, this created an opportunity to experience the products rather than relying entirely on what they had seen online. It also created direct contact between the brand and its audience. We could observe which products attracted attention, hear the questions people asked, and better understand what influenced their purchasing decisions.',
          "These experiences were particularly valuable for a growing cosmetics brand because they made the brand more tangible. Tonivia was no longer just a product appearing on someone's Instagram feed. It was something they could pick up, try, talk about, and take home.",
          'Digital marketing helped people discover Tonivia. Experiential marketing gave them an opportunity to experience it. Together, they created more ways for customers to buy.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/2b5e164e-760f-4457-bc5a-a61f1173603d_compressed_IMG_2310.webp',
            caption: 'Bringing Tonivia to customers at a trade fair activation.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/67c43102-db8d-4f89-9d24-ad4b65de3fb8_compressed_IMG_2314.webp',
            caption: 'Customers meeting the products in person and taking them home.',
          },
        ],
        quote:
          "Tonivia was no longer just a product appearing on someone's Instagram feed. It was something they could pick up, try, talk about, and take home.",
      },
      {
        heading: 'Making every launch count',
        kicker: 'Three launches',
        body: [
          "Tonivia's growth wasn't built around one campaign or one product. Across our engagement, Brandstack led three main product launches, each supported by its own campaign, spanning foundations, lip glosses, eyeshadows, cluster lashes, and beauty accessories, including portable mini fans.",
          'Each launch required a slightly different approach. A foundation campaign needed to communicate application, shade suitability, and finish. Lip products required content that showcased colour, texture, and wearability. Lash products needed demonstrations that made the application process and final results easy to understand.',
          'We adapted the campaign direction to the product, while maintaining a consistent identity across the brand. Our work brought together launch planning, creative direction, UGC campaigns, community engagement, paid advertising, e-commerce, and experiential marketing.',
          'For each product, the goal was to build interest, demonstrate value, and create opportunities for purchase. Over time, this helped establish a more repeatable approach to launching new products, rather than treating every release as an entirely separate marketing exercise.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/97b830c4-48e3-412c-a40a-019198238883_compressed_IMG_2317.webp',
            caption: 'A launch moment at a Tonivia activation.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/127bd665-b61e-41e1-89eb-127d556fcdef_compressed_IMG_2321.webp',
            caption: 'Customers discovering the products up close.',
          },
        ],
      },
      {
        heading: 'Making a limited budget work harder',
        kicker: 'The challenge',
        body: [
          'One of the biggest challenges throughout the Tonivia engagement was the marketing budget. We were working with a growing brand that needed awareness, credibility, and sales, but without the resources to invest heavily in every possible marketing channel.',
          'That meant we had to be selective. We prioritized activities that could deliver value across multiple stages of the customer journey. UGC allowed us to create relatable product content that could support both organic discovery and paid campaigns. Community building helped create ongoing engagement around the brand.',
          'Experiential activations gave customers opportunities to interact with products directly, while also creating additional moments for brand discovery and purchase. Paid advertising helped extend the reach of selected campaigns, and e-commerce infrastructure provided a way to connect marketing activity to sales.',
          'Our focus was not on doing everything. It was on making the different parts of the strategy work together. Rather than separating brand building from revenue generation, we approached both as connected priorities. Because for Tonivia, a stronger brand needed to contribute to stronger commercial performance.',
        ],
      },
      {
        heading: 'Building demand across multiple launches',
        kicker: 'The results',
        body: [
          'Across the engagement, Tonivia experienced strong product demand, with several launches selling through available inventory. The three main campaigns generated over 3 million impressions each, and around 30,000 units were sold across them. The brand developed a growing presence across Instagram and TikTok, supported by user-generated content, community engagement, targeted advertising, and physical brand activations.',
          'We monitored performance through e-commerce sales data, advertising analytics, social platform insights, and campaign results. These helped us understand how different marketing activities contributed to awareness, product interest, and sales.',
          'Beyond the individual launches, the work helped Tonivia establish a marketing foundation that could support an expanding product portfolio.',
        ],
      },
      {
        heading: 'The Brandstack perspective',
        kicker: 'The bigger picture',
        body: [
          'Tonivia reinforced something we believe about building consumer brands. People rarely become loyal customers simply because they have seen an advertisement. They need reasons to believe in a product, opportunities to experience it, and a purchase journey that makes acting on that interest easy.',
          'For Tonivia, that meant connecting brand positioning, community building, user-generated content, experiential marketing, performance advertising, and e-commerce into one growth approach. From watching a product demonstration on TikTok to trying a lip gloss at a trade fair or completing a purchase online, each interaction was an opportunity to bring customers closer to the brand.',
          'The project was about more than launching cosmetics. It was about building the infrastructure, familiarity, and demand that would allow a new beauty brand to grow.',
        ],
        quote:
          "We didn't just help Tonivia put products on the market. We helped build a brand people could discover, experience, trust, and buy from.",
      },
    ],
  },
  'announce-africa': {
    eyebrow: 'Brand Story',
    intro: "Beyond ticketing. Building an event organizer's best friend.",
    meta: [
      { label: 'Client', value: 'Announce Africa' },
      { label: 'Industry', value: 'Event Technology' },
      { label: 'Business Model', value: 'Ticketing & Event Services' },
      { label: 'Our Focus', value: 'Growth, Partnerships & Commercial Positioning' },
    ],
    services: [
      'Growth Strategy',
      'Brand Positioning',
      'Strategic Partnerships',
      'Experiential Marketing',
      'Performance Marketing',
    ],
    website: 'https://www.announce.africa',
    results: [
      { value: '~20', label: 'Events supported with on-site operations' },
      { value: '5', label: 'Key brand and event partnerships' },
      { value: '~1M', label: 'Reported combined campaign impressions' },
      { value: '~5K', label: 'Community audience' },
    ],
    disclaimer:
      'Approximate project-reported figures. Confirm the reporting period, campaign reach, partnership count, and community definition before publication.',
    sections: [
      {
        heading: 'The brief: More than another ticketing platform',
        kicker: 'Where it started',
        body: [
          'The event industry has no shortage of ticketing platforms.',
          'For organizers, the decision to use one often comes down to a simple question: what does this platform offer beyond processing ticket sales?',
          'Announce Africa was a digital ticketing platform that allowed event organizers to list events, sell tickets, and manage admissions. But operating in a competitive market meant the brand needed more than a functional product.',
          'It needed a compelling reason for organizers to choose it, a recognizable presence among eventgoers, and a growth strategy capable of attracting and retaining event partners.',
          "The team at Brandstack worked on strengthening Announce Africa's commercial positioning, developing its marketing infrastructure, and creating opportunities for growth through strategic partnerships, performance marketing, and event experiences.",
          'Our challenge was to make Announce Africa more valuable to the people who depended on it.',
        ],
        images: [
          {
            src: 'https://readdy.ai/api/search-image?query=Crowd%20of%20people%20entering%20an%20event%20venue%20with%20a%20welcoming%20branded%20check%20in%20booth%2C%20warm%20evening%20lighting%2C%20editorial%20event%20photography%2C%20high%20detail&width=1200&height=1500&seq=announce-brief-a&orientation=portrait',
            caption: 'For organizers, the night lives or dies at the gate.',
          },
          {
            src: 'https://readdy.ai/api/search-image?query=Close%20up%20of%20event%20attendees%20checking%20in%20with%20a%20ticket%20at%20a%20smiling%20welcome%20desk%2C%20warm%20ambient%20lighting%2C%20editorial%20event%20photography%2C%20high%20detail&width=1200&height=1500&seq=announce-brief-b&orientation=portrait',
            caption: 'Ticketing was only the start of what organizers needed.',
          },
        ],
      },
      {
        heading: "The insight: Organizers don't just need ticketing",
        kicker: 'The insight',
        body: [
          'As we explored the needs of event organizers, we identified an opportunity to move beyond the conventional ticketing relationship.',
          "Organizers weren't simply looking for somewhere to upload an event and collect payments. They also needed visibility, ticket sales, smoother entry processes, reliable event-day support, and access to partners who could make their events more successful.",
          'And these needs varied depending on the scale, audience, and nature of each event.',
          "That shaped our strategic direction. Rather than positioning Announce Africa as another ticketing provider, we wanted the brand to become an event organizer's best friend.",
          'A platform that could support the event before, during, and beyond ticket sales. This meant rethinking not only how Announce Africa marketed itself, but also the services, experiences, and relationships that made up its offering.',
        ],
        quote: 'A platform that could support the event before, during, and beyond ticket sales.',
      },
      {
        heading: 'Building a brand that could show up',
        kicker: 'Physical brand infrastructure',
        body: [
          "For an event technology company, visibility doesn't exist only online. It also exists at the venue, at the entrance, and throughout the event experience.",
          'We worked on developing the physical marketing infrastructure that would make Announce Africa recognizable wherever it operated.',
          'This included sourcing and producing branded apparel for representatives, developing event-day brand assets, creating wristbands for ticketing and access management, and building a branded gazebo booth for on-site activations.',
          'We also sourced brand representatives and coordinated how the team would present itself across different event environments.',
          'Rather than using a rigid appearance for every activation, we adapted representative styling to suit the atmosphere of individual events while maintaining a recognizable Announce Africa presence.',
          "The intention was to create a brand that felt professional, approachable, and naturally integrated into the event experience. These assets weren't simply promotional materials. They became part of how the brand delivered its service.",
        ],
      },
      {
        heading: 'Reimagining the ticketing experience',
        kicker: 'On-site operations',
        body: [
          "One of the most important parts of our growth strategy was developing Announce Africa's on-site ticketing experience into a stronger commercial offering.",
          'Instead of ending the relationship once tickets were sold, Announce Africa could support organizers directly at their venues.',
          'Our on-site model brought trained brand representatives to events to support guest check-in, ticket verification, wristband tagging, and attendance records.',
          'The branded gazebo served as a recognizable operational point, while the team supported a more organized arrival experience for guests.',
          "This gave organizers access to practical event-day support alongside the platform's digital ticketing capabilities. It also created a competitive advantage.",
          'Announce Africa was no longer just the platform guests used before an event. It became part of the event itself. We were turning a digital transaction into a more complete service experience.',
        ],
        quote: 'Announce Africa was no longer just the platform guests used before an event. It became part of the event itself.',
      },
      {
        heading: 'Growth through partnerships, not just promotions',
        kicker: 'Partnership strategy',
        body: [
          'With the service offering becoming stronger, we focused on building a growth strategy around long-term relationships.',
          'Rather than pursuing only organizers hosting one-off events, we prioritized event businesses and organizers with recurring event calendars.',
          'The thinking was straightforward: a strong relationship with one recurring organizer could create opportunities across multiple events.',
          "We developed tailored partnership packages based on each organizer's needs. Depending on the partnership, these could include promotional support, paid advertising, branded merchandise, on-site ticketing assistance, and other event-related services.",
          'This allowed us to approach potential partners with a broader value proposition than ticketing alone.',
          "We also explored opportunities to connect event organizers with other brands. In one instance, this involved sourcing potential sponsorship support for an organizer, extending Announce Africa's role into partnership facilitation.",
          'Our approach was to make the platform commercially useful to its partners, not simply another expense in their event budget. And by maintaining these relationships beyond individual events, we created opportunities for repeat business and longer-term collaboration.',
        ],
      },
      {
        heading: 'Creating demand on both sides of the platform',
        kicker: 'Two connected audiences',
        body: [
          'Announce Africa served two connected audiences: the organizers listing events and the people attending them. Our growth strategy needed to reach both.',
          'On the organizer side, we focused on business development, strategic partnerships, tailored offers, and relationship management.',
          'On the consumer side, we used Instagram, promotional campaigns, and performance marketing to create visibility for events, encourage ticket purchases, and strengthen awareness of Announce Africa.',
          'We also supported promotional activity for event partners, helping them reach prospective attendees through targeted campaigns.',
          'Over time, this approach helped create a more connected relationship between event discovery, ticket purchases, and event participation.',
          "We weren't just marketing Announce Africa. We were also helping its partners market their events, which made the platform more valuable to the businesses using it.",
          "Alongside these efforts, we worked on developing Announce Africa's wider community and brand presence, building familiarity with audiences beyond individual event campaigns.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/188a378d-7402-4f95-b570-15a61de43bc2_compressed_5-1.webp',
            caption: 'Campaign creative promoting a partner event on the platform.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/34874d7b-219b-4f3f-a088-8a108bd0ea3f_compressed_4-1.webp',
            caption: 'Promotional asset built to drive ticket sales for an organizer partner.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/2634d467-4fc2-4477-a933-8679685fb2e2_compressed_3-1.webp',
            caption: 'Event campaign creative supporting demand on the consumer side.',
          },
        ],
        quote:
          "We weren't just marketing Announce Africa. We were also helping its partners market their events.",
      },
      {
        heading: 'Making a platform feel indispensable',
        kicker: 'The challenge',
        body: [
          'Ticketing can easily become a transactional service. An organizer lists an event, sells tickets, completes the event, and moves on.',
          'Our challenge was to create reasons for that relationship to continue.',
          'We approached this by connecting three parts of the business: digital ticketing, event-day operations, and organizer support.',
          'The ticketing platform handled the transaction. Our on-site services helped support the event experience. And our partnerships and marketing support gave organizers additional reasons to keep working with Announce Africa.',
          'The more useful the platform became throughout the event lifecycle, the stronger its value proposition. That was the shift we wanted to create.',
        ],
      },
      {
        heading: 'A stronger platform, a wider presence',
        kicker: 'The results',
        body: [
          'Across the engagement, Announce Africa supported ticket sales and event operations for multiple organizers while developing stronger relationships with recurring event partners.',
          'The business also expanded its offering beyond digital ticketing, creating additional commercial opportunities through on-site services and partnership support.',
          "We built a more recognizable event presence, strengthened the brand's positioning, and helped establish a growth approach that connected acquisition, customer experience, and partner retention.",
          'The financial results remain private, but the commercial objective was clear: create more ways for Announce Africa to deliver value and generate revenue.',
        ],
      },
      {
        heading: 'The Brandstack perspective',
        kicker: 'The bigger picture',
        body: [
          "Announce Africa was a reminder that growth doesn't always begin with spending more money on marketing. Sometimes, it begins with rethinking what a business offers and why customers should choose it.",
          'For Announce Africa, we looked beyond ticket sales to understand the broader challenges faced by event organizers. That thinking informed the services we developed, the partnerships we pursued, the marketing assets we produced, and the way we brought the brand into physical event spaces.',
          'By connecting growth strategy, performance marketing, strategic partnerships, and experiential operations, we helped Announce Africa build a stronger commercial proposition.',
        ],
        quote:
          "We didn't just help a ticketing platform sell tickets. We helped it become a more valuable partner to the people creating the events.",
      },
    ],
  },
  bobl: {
    eyebrow: 'Brand Story',
    intro: 'A world of smaller circles. A bigger sense of belonging.',
    meta: [
      { label: 'Client', value: 'BOBL' },
      { label: 'Industry', value: 'Social Technology' },
      { label: 'Market', value: 'Nigeria' },
      { label: 'Project Duration', value: '2.5 months' },
    ],
    services: ['Brand Identity', 'Brand Strategy', 'Go-to-Market', 'Community Growth'],
    website: 'https://www.webol.com',
    verificationUrl: 'https://www.webol.com/pitch',
    results: [
      { value: '1K', label: 'Users onboarded in ~1 month' },
      { value: '99K', label: 'Reported platform activities' },
      { value: '500+', label: 'Prospective users on the waitlist' },
      { value: '4', label: 'Core communities supported' },
    ],
    disclaimer:
      'Reported engagement figures. Final metrics and measurement periods should be verified against BOBL\u2019s analytics before publication.',
    sections: [
      {
        heading: 'The idea',
        kicker: 'Where it started',
        body: [
          "What if social networking felt a little less like connecting with the entire world and a little more like finding your people? That was the thinking behind BOBL. The founder envisioned a location-based social platform where people could discover and create smaller circles of connection, or bubbles, around shared interests, familiar environments, and everyday experiences.",
          "A bubble could begin with a few friends, expand through friends of friends, or form around people living, studying, and socializing within the same location. And as those bubbles grew, they could connect to others, creating a much larger network without losing the intimacy of smaller communities.",
          "It was an interesting idea, particularly for a generation already spending so much of its time online. But an interesting idea wasn't enough. BOBL needed a recognizable identity, a clear market position, and, most importantly, proof that people would actually use it. That's where Brandstack came in.",
          "Our assignment was to help validate the concept in the Nigerian market, establish the brand, attract its first users, and begin building an active social environment.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/d8098b33-6912-4df2-964c-89310461a420_compressed_u8132877994_put_a_blck_male_memoji_in_a_bubble_with_his_full__29caab1e-8bbd-4205-931c-4061d54bb3cd_1.webp',
            caption: 'BOBL brand character, the feeling of being inside your own bubble',
          },
        ],
      },
      {
        heading: 'The thinking',
        kicker: 'How we approached it',
        body: [
          "We started by looking at how people already formed connections. Across university campuses, NYSC communities, friendship groups, and shared-interest networks, we saw a familiar pattern: people naturally organized themselves into smaller social circles. Even within a large university, students formed smaller communities around departments, hostels, friendships, interests, and experiences. These were bubbles within bigger bubbles.",
          "And that became central to our thinking. Rather than attempting to introduce BOBL to an entire market at once, we wanted to begin in environments where communities already existed. Our approach was to start with concentrated social circles, build participation within them, and gradually expand into wider networks while continuing to create smaller communities inside those networks.",
          "Lagos became our initial focus, with university students, NYSC members, and socially active young people forming our priority audiences. We weren't trying to build an audience from nothing. We wanted to introduce BOBL into places where the culture of connection already existed.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/b7c5c146-b0ba-4b22-9447-543646b26b61_compressed_u8132877994_put_a_blck_female_memoji_with_his_full_body_--v_7_5c2fc8a0-304a-4707-80cd-9ba92fbbc5a5_1.webp',
            caption: 'The people at the centre, young, social, and digitally native',
          },
        ],
        quote:
          "We weren\u2019t trying to build an audience from nothing, we wanted to introduce BOBL where the culture of connection already existed.",
      },
      {
        heading: 'Reimagining BOBL',
        kicker: 'The brand refresh',
        body: [
          "Before introducing the product to the market, we needed to rethink how the brand presented itself. The original identity had a recognizable sky-blue foundation, but we wanted BOBL to feel more expressive, youthful, and distinct.",
          "The team at Brandstack developed a refreshed identity that brought the idea of bubbles into the brand's visual language. We explored the relationship between bubbles, conversations, and human connections, translating these into a rounded wordmark, playful graphic elements, dimensional treatments, and a more cohesive colour system. Sky blue remained central, supported by darker tones and complementary accents that allowed the brand to feel both approachable and visually engaging.",
          "The name itself became a creative opportunity. We used bubbles as a recurring motif across advertising concepts and brand applications, creating a visual world that felt light, modern, and full of possibility.",
          "The result was more than a refreshed logo. It was a brand identity designed to communicate the experience BOBL wanted to create: personal, playful, and built around connection.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/c7e1c5bf-94e0-4186-8f61-86a543466ab6_compressed_u8132877994_put_a_blck_male_memoji_in_a_bubble_with_his_full__29caab1e-8bbd-4205-931c-4061d54bb3cd_2.webp',
            caption: 'Bubbles as the brand\u2019s core visual language',
          },
        ],
        quote:
          'It was more than a refreshed logo. It was a brand identity built entirely around connection.',
      },
      {
        heading: 'From concept to community',
        kicker: 'Go-to-market',
        body: [
          "With the identity established, we turned our attention to bringing people into the experience. Our go-to-market strategy was built around three connected priorities: awareness, adoption, and participation.",
          "Instagram became our primary marketing channel, supported by targeted advertising and outreach within existing communities. We concentrated on student and youth networks, particularly around UNILAG, LASU, and NYSC-related communities, where we could introduce the platform to connected groups rather than isolated individuals.",
          "The strategy was deliberately community-first. Instead of simply asking people to download another application, we introduced the idea of finding their own bubble, joining a community, and becoming part of something familiar. We developed a waitlist to capture interest and create an initial audience for the platform. Within less than two days, approximately 500 people had expressed interest in joining. It was an encouraging start. But it also revealed our first major challenge.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/8672cf44-61db-4304-affa-49b828e2ec8b_compressed_UNILAG-3b.webp',
            caption: 'BOBL campus activation, UNILAG',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/eadb1c94-8c2e-4b63-ba1e-a0e0082b075b_compressed_NYSC-2.webp',
            caption: 'NYSC community launch creative',
          },
        ],
      },
      {
        heading: 'When growth created a new problem',
        kicker: 'The first challenge',
        body: [
          "The early response meant we suddenly had hundreds of people ready to experience a platform that operated differently from the social applications they already knew. Getting people interested was one thing. Getting them properly onboarded was another.",
          "BOBL's experience required more guidance than a familiar social media sign-up process. We needed to ensure that users could enter the platform, understand how it worked, and begin participating. The volume of early interest made the existing onboarding approach difficult to manage.",
          "So we revisited the process. The team worked on segmenting incoming users and creating a smoother, more structured approach to onboarding, with greater automation to accommodate additional registrations. This allowed us to move beyond the initial group of 500 and support continued user acquisition. Within approximately one month, BOBL had onboarded around 850 users, with another estimated 350 to 500 people still waiting to join.",
          "But for us, onboarding was only part of the assignment. The real question was whether those users would do anything once they arrived.",
        ],
        images: [
          {
            src: 'https://readdy.ai/api/search-image?query=Young%20people%20on%20a%20university%20campus%20signing%20up%20for%20a%20new%20social%20app%20on%20their%20phones%2C%20warm%20golden%20hour%20light%2C%20documentary%20editorial%20photography%2C%20high%20detail&width=1200&height=1500&seq=bobl-onboarding-a&orientation=portrait',
            caption: 'Early onboarding, meeting users where their communities already lived.',
          },
          {
            src: 'https://readdy.ai/api/search-image?query=Close%20up%20of%20a%20smartphone%20screen%20showing%20an%20onboarding%20flow%20for%20a%20social%20platform%2C%20warm%20soft%20lighting%20on%20a%20dark%20surface%2C%20editorial%20tech%20photography%2C%20high%20detail&width=1200&height=1500&seq=bobl-onboarding-b&orientation=portrait',
            caption: 'Rethinking onboarding to keep pace with early demand.',
          },
        ],
      },
      {
        heading: 'Making the bubbles come alive',
        kicker: 'Building activity',
        body: [
          "For a social platform, activity is everything. A beautifully designed application means little if users open it and find nobody to interact with. We wanted BOBL to feel alive.",
          "Working with four core communities, we supported conversations, encouraged participation, and introduced interactive activities and games to make the experience more engaging. The objective was to move people beyond simply creating accounts. We wanted them to post, interact, discover others, and contribute to the experience themselves.",
          "As participation grew, the platform began to develop a more active social environment. At one point, new content was appearing frequently enough that scrolling through the app could reveal freshly published posts in real time. For a product still finding its footing, this was a meaningful shift. The platform was no longer simply waiting for people to join. People were beginning to make it their own.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/ed1d0571-ded2-4af1-b0c9-67c3c55b78b9_compressed_u8132877994_put_a_blck_male_memoji_in_a_bubble_with_his_full__0bf26900-06cd-42a1-ab62-11d3fdc800ef_3.webp',
            caption: '3D bubble characters brought to life across the platform',
          },
        ],
        quote:
          'The platform was no longer simply waiting for people to join. People were beginning to make it their own.',
      },
      {
        heading: 'The results',
        kicker: 'What we achieved',
        body: [
          "We measured progress through platform activity, onboarding data, advertising performance, website analytics, and product feedback shared by the founder. Together, these indicators gave us early evidence of market interest and user participation.",
          "While the broader vision of interconnected, location-based bubbles was not fully realized during our engagement, the project established an initial audience, created measurable activity, and helped demonstrate the potential of the concept.",
        ],
      },
      {
        heading: 'Beyond the bubble',
        kicker: 'The bigger picture',
        body: [
          "BOBL was never just about getting people onto another social media application. It was about exploring whether digital connections could become more personal, local, and community-driven. For the brains at Brandstack, that meant thinking beyond the usual acquisition metrics. We needed to understand how people naturally connected, build a brand that reflected those behaviours, and develop a growth strategy that could bring the experience to life.",
          "Over two and a half months, we helped BOBL move from an early-stage concept to a clearer brand with an emerging community and measurable participation. The larger vision was still unfolding when our engagement ended. But the early signals were there. Sometimes, building something bigger begins by thinking smaller.",
        ],
      },
    ],
  },
  'elite-stans': {
    eyebrow: 'Brand Story',
    intro: 'Building the experience, partnerships, and community behind a creator monetization platform.',
    meta: [
      { label: 'Client', value: 'EliteStans' },
      { label: 'Industry', value: 'Creator Economy / Technology' },
      { label: 'Business Model', value: 'Paid Content & Subscriptions' },
      { label: 'Project Focus', value: 'Product Growth & Market Development' },
    ],
    services: [
      'Brand Positioning',
      'Growth Strategy',
      'Product Experience',
      'Creator Acquisition',
      'Strategic Partnerships',
    ],
    website: 'https://www.elitestans.com',
    results: [
      { value: '~1M', label: 'Reported campaign impressions' },
      { value: '~1K', label: 'Reported platform onboardings' },
      { value: 'AWS', label: 'Cloud-credit partnership secured' },
      { value: 'Quidax', label: 'Cryptocurrency-related partnership' },
    ],
    disclaimer:
      'Project-reported outcomes. Final publication should verify the impressions period, distinguish creator onboardings from general users, and confirm the formal terms of both partnerships.',
    sections: [
      {
        heading: 'The brief: Making creator monetization work for more people',
        kicker: 'Where it started',
        body: [
          'The creator economy has made it easier than ever to build an audience. Turning that audience into a sustainable source of income, however, remains a different challenge.',
          'EliteStans was a content monetization platform designed to help creators earn directly from their audiences through paid videos and exclusive content.',
          'Rather than relying entirely on advertising revenue or brand sponsorships, creators could offer content that their followers paid to access. The platform also explored flexible payment options, including cryptocurrency, to make purchasing content more accessible to audiences with different payment preferences.',
          'But building a creator monetization platform requires more than payment functionality. Creators need a reason to join. Audiences need a reason to pay. And both need a platform that feels intuitive, trustworthy, and worth returning to.',
          "Brandstack's assignment was to strengthen the brand experience, improve its market presence, attract creators and users, and develop partnerships that could support the platform's growth.",
        ],
        images: [
          {
            src: 'https://readdy.ai/api/search-image?query=Content%20creator%20recording%20a%20video%20with%20a%20smartphone%20on%20a%20tripod%20in%20a%20warm%20lit%20studio%2C%20cinematic%20editorial%20photography%2C%20deep%20moody%20background%2C%20high%20detail&width=1200&height=1500&seq=elite-brief-a&orientation=portrait',
            caption: 'A creator platform lives and dies by the creators who show up.',
          },
          {
            src: 'https://readdy.ai/api/search-image?query=Close%20up%20of%20a%20fan%20supporting%20a%20creator%20on%20a%20mobile%20app%2C%20warm%20glowing%20screen%20light%2C%20dark%20moody%20editorial%20photography%2C%20high%20detail&width=1200&height=1500&seq=elite-brief-b&orientation=portrait',
            caption: 'Turning audiences into fans who pay directly for content.',
          },
        ],
      },
      {
        heading: 'The insight: A creator platform needs more than creators',
        kicker: 'The insight',
        body: [
          'For a platform like EliteStans, growth depends on several connected factors.',
          'Creators need to see a credible opportunity to monetize their work. Their audiences need a simple way to discover and purchase content. And the platform needs the infrastructure to support those transactions reliably.',
          "We recognized that marketing alone couldn't solve all these challenges. Driving traffic to a platform with a complicated experience would create unnecessary friction. Attracting creators without encouraging content production would limit the value available to paying audiences. And positioning the platform for wider adoption required the right technical and commercial relationships.",
          'So we approached EliteStans as a connected growth challenge, bringing together brand experience, product improvement, creator acquisition, partnerships, and audience development.',
        ],
        quote: 'Growth for a creator platform depends on more than marketing alone.',
      },
      {
        heading: 'Improving the experience behind the brand',
        kicker: 'Brand & product experience',
        body: [
          'We began by looking at how EliteStans presented itself to prospective creators, users, and partners.',
          "The team at Brandstack redesigned the landing page to communicate the platform's offering more clearly and create a stronger first impression. We also contributed to improving the broader platform experience, focusing on making the product more intuitive and easier to navigate.",
          'Our objective was to reduce the distance between discovering EliteStans and understanding how to use it.',
          'For creators, that meant making the monetization opportunity easier to understand. For audiences, it meant creating a clearer route toward accessing paid content. And for prospective partners, it meant presenting a more credible technology business with a defined market opportunity.',
          "The work connected brand positioning with product usability, recognizing that a platform's identity is expressed not only through its visuals but through the experience people have when using it.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/cc6b9512-647c-4d84-8e3b-fd20ca7cbc6e_compressed_WhatsApp-Image-2024-11-12-at-14.46.00_13348e8e.webp',
            caption: 'Launch creative introducing the refreshed EliteStans platform and its new features.',
          },
        ],
        quote:
          "A platform's identity is expressed not only through its visuals, but through the experience people have when using it.",
      },
      {
        heading: 'Building partnerships that supported the product',
        kicker: 'Strategic partnerships',
        body: [
          'Alongside brand and product development, we explored opportunities to strengthen EliteStans through relationships within the technology ecosystem.',
          'We participated in industry events, including Moonshot by TechCabal and the African Startup Festival, using these environments for networking, business outreach, and potential partnership development.',
          'Rather than treating these events simply as opportunities for publicity, we approached them as spaces to identify resources and relationships that could support the platform’s development.',
          'One important outcome was securing an AWS-related partnership that provided access to cloud credits to support the platform’s technology needs.',
          "We also developed a partnership with Quidax in connection with the platform's cryptocurrency payment offering. This was relevant to EliteStans’ positioning because payment flexibility was part of the value proposition.",
          'By exploring payment options beyond conventional currencies, the platform aimed to make paid content accessible to a wider range of users.',
          'These partnerships helped strengthen the business beyond its marketing activities, connecting its growth ambitions to the infrastructure required to support them.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/08dcb586-a3b6-4c3b-85d6-d8c01134f276_compressed_WhatsApp-Image-2025-01-08-at-12.54.55_22532e8a.webp',
            caption: 'Campaign creative announcing cryptocurrency payments on the platform.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/8be41c32-21c7-4cf9-8d6a-018712d416ef_compressed_WhatsApp-Image-2025-01-08-at-12.54.56_6e0c31d5.webp',
            caption: 'Bitcoin support positioned as a new, more flexible way to pay creators.',
          },
        ],
      },
      {
        heading: 'Bringing creators onto the platform',
        kicker: 'Creator acquisition',
        body: [
          'A creator monetization platform is only as valuable as the creators and content available on it.',
          'With the product experience and positioning evolving, we focused on attracting creators who could bring content and audiences into the EliteStans ecosystem.',
          'Our approach involved creator outreach, onboarding, and ongoing engagement designed to encourage participation.',
          'But acquisition was only the beginning. We also worked on encouraging onboarded creators to produce and publish content, helping the platform build a stronger base of material that audiences could discover and pay to access.',
          'This required us to think about both sides of the marketplace. We needed creators to see the value of publishing on EliteStans while giving audiences compelling reasons to visit and engage with the platform.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/84827785-a49e-4b63-8a49-67850bff7307_compressed_WhatsApp-Image-2024-11-12-at-14.46.00_dd92344d.webp',
            caption: 'Creator recruitment creative calling on creators to build their community on the platform.',
          },
        ],
      },
      {
        heading: 'Creating culture through campaigns',
        kicker: 'Entertainment-led campaigns',
        body: [
          'Beyond creator acquisition, we also explored ways to build awareness through original entertainment-led campaigns.',
          'One of these was the Diva Mash Tournament, a Nigeria-versus-South Africa themed content campaign featuring participating creators.',
          'The campaign was designed to create conversation, encourage audience interest, and introduce EliteStans through an entertainment format rather than relying entirely on conventional product advertising.',
          'It allowed us to explore how original campaign concepts could support discovery while giving creators opportunities to participate in branded content experiences.',
          'This was an important part of the wider growth approach. We were not simply telling people that EliteStans existed. We were creating reasons for them to pay attention.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/c180e16e-90fe-4dd9-a870-f7208dd561d7_compressed_WhatsApp-Image-2025-01-08-at-12.54.56_5b5358d7.webp',
            caption: 'Campaign creative promoting VIP experiences and exclusive content for fans.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/9c12628b-3b8c-401e-8e9b-2418b8195c88_compressed_WhatsApp-Image-2025-01-08-at-12.54.56_a41b316f.webp',
            caption: 'Pay-per-view content positioned as a premium, VIP-style experience.',
          },
        ],
        videos: [
          {
            id: 'RR-UxI-al2k',
            label: 'Diva Mash Tournament',
            caption: 'Campaign content from the Diva Mash Tournament, Nigeria versus South Africa.',
          },
          {
            id: 'V7gtT_PbHQ8',
            label: 'Campaign promo film',
            caption: 'A promotional film produced for the EliteStans campaign.',
          },
        ],
        quote:
          "We weren't simply telling people that EliteStans existed. We were creating reasons for them to pay attention.",
      },
      {
        heading: 'Growing the platform while improving it',
        kicker: 'The challenge',
        body: [
          'One of the defining challenges of the engagement was that multiple parts of the business needed attention at the same time.',
          'We were improving the brand experience while supporting product development, building relationships with technology partners, acquiring creators, and developing campaigns to attract users.',
          'These activities were interconnected. The platform needed a better experience to support acquisition. Creator acquisition needed content participation. Content participation needed audience demand. And the business needed the technical resources to support growth.',
          'Our approach was to work across these priorities rather than treating marketing as an isolated function.',
          'It required coordinating creative, growth, product, partnership, and creator-facing initiatives around a shared objective: making EliteStans a more viable and attractive platform for creators and their audiences.',
        ],
      },
      {
        heading: 'Strengthening the foundations for growth',
        kicker: 'The results',
        body: [
          'Beyond campaign reach and acquisition, the engagement contributed to a clearer brand presence, improvements to the platform experience, and stronger connections within the startup ecosystem.',
          'We helped create a more coherent growth foundation by connecting product usability, creator participation, audience development, and strategic partnerships.',
        ],
      },
      {
        heading: 'The Brandstack perspective',
        kicker: 'The bigger picture',
        body: [
          'EliteStans reinforced an important principle in technology marketing: growth cannot be separated from the product experience.',
          'A campaign can bring people to a platform, but what they find when they arrive determines whether that attention becomes meaningful.',
          'For EliteStans, we worked across the brand, the product, the creator community, and the wider technology ecosystem to strengthen the conditions for growth.',
          'From redesigning the landing page and supporting platform improvements to securing strategic relationships and developing creator-led campaigns, our work went beyond generating impressions.',
        ],
        quote:
          "We weren't simply marketing a creator platform. We were helping build the experience and ecosystem that could make creator monetization work.",
      },
    ],
  },
  savor: {
    eyebrow: 'Brand Story',
    intro: 'An invitation to experience something exceptional.',
    meta: [
      { label: 'Client', value: 'Savoire Restaurant' },
      { label: 'Industry', value: 'Hospitality & Fine Dining' },
      { label: 'Location', value: 'Lagos, Nigeria' },
      { label: 'Our Focus', value: 'Luxury Branding & Campaign Production' },
    ],
    services: [
      'Brand Positioning',
      'Luxury Campaign Development',
      'Creative Direction',
      'Food Photography',
      'Visual Storytelling',
    ],
    results: [
      { value: '~1M', label: 'Reported campaign impressions' },
      { value: 'Photo + Campaign', label: 'Content produced' },
      { value: 'Food, Cocktail & Interior', label: 'Photography disciplines covered' },
      { value: 'Menus + Marketing', label: 'Touchpoints supported' },
    ],
    disclaimer:
      'Reported campaign impressions, subject to final analytics verification.',
    sections: [
      {
        heading: 'The brief: Making the experience as desirable as the menu',
        kicker: 'Where it started',
        body: [
          'In upscale dining, the experience begins long before a guest walks through the door.',
          'It begins with the first impression. The atmosphere they imagine, the food they anticipate, and the feeling they associate with the restaurant.',
          'Savoire was an upscale restaurant in Lagos with an offering built around food, cocktails, and a distinctive dining environment.',
          'The brand wanted to strengthen how it presented itself and create a more refined visual identity that reflected the quality of its experience.',
          "Brandstack was engaged to develop a luxury-focused campaign and produce a collection of brand assets that could communicate Savoire's offering across its marketing channels.",
          "Our assignment was to make the restaurant's food, drinks, and atmosphere feel as compelling visually as they were intended to be in person.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/ed2c20e5-190c-4ced-87b2-7b25db7f3bc3_compressed_DSCF0275.webp',
            caption: 'The experience is served, hospitality woven into the visual language.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/a0ba7af8-f965-47fd-b95d-72376365e0bf_compressed_DSCF0069.webp',
            caption: 'Food and drink styled together, the atmosphere a guest imagines.',
          },
        ],
      },
      {
        heading: "The insight: People don't just choose where to eat. They choose how they want to feel.",
        kicker: 'The insight',
        body: [
          'For a premium restaurant, the menu is only one part of the decision.',
          'People are also drawn to the atmosphere, presentation, service, and experience they expect to have.',
          'A beautifully plated dish creates anticipation. A carefully prepared cocktail communicates craftsmanship. The lighting, interiors, and ambience help guests imagine themselves in the space.',
          "We wanted Savoire's visual communication to capture these elements together.",
          "Rather than producing isolated images of food and drinks, our approach was to create a cohesive representation of the restaurant's world.",
          'The objective was to make every image feel like an invitation into the Savoire experience.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/0aaceb82-0590-41a7-b59b-7d733eeba8da_compressed_DSCF0014.webp',
            caption: 'A carefully prepared cocktail, craftsmanship you can see.',
          },
        ],
        quote: 'The objective was to make every image feel like an invitation into the Savoire experience.',
      },
      {
        heading: 'Building a more refined visual presence',
        kicker: 'Creative direction',
        body: [
          'We developed a creative direction centred on elegance, presentation, and atmosphere.',
          "The team at Brandstack worked across the restaurant's food, cocktail, and interior photography to create a consistent visual language.",
          'For the food, we focused on composition, texture, colour, and plating, allowing each dish to communicate its appeal.',
          'For the cocktails, we explored the relationship between glassware, ingredients, lighting, and presentation to create imagery that felt refined and distinctive.',
          "We also captured the restaurant's physical environment, using its interiors and atmosphere to communicate the kind of dining experience guests could expect.",
          "Together, these elements helped establish a more cohesive brand presence across the restaurant's visual communications.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/22966666-38bf-455b-a63b-9a765e649fe6_compressed_DSCF0301.webp',
            caption: 'Composition, texture, and plating, letting each dish communicate its appeal.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/a95d5b70-403f-40c7-b789-e9e250b13134_compressed_DSCF0277.webp',
            caption: 'Presentation as part of the experience, every plate delivered with intent.',
          },
        ],
      },
      {
        heading: 'From the menu to the campaign',
        kicker: 'Creative production',
        body: [
          'Our work extended beyond a single campaign shoot.',
          "We produced photographic assets for Savoire's menus, individual food and cocktail offerings, and wider brand communications.",
          "The creative team also developed campaign content designed to introduce the restaurant's experience to a broader audience and strengthen its premium positioning.",
          'Each asset served a purpose.',
          'Menu photography needed to make the food appealing and recognizable.',
          'Cocktail photography needed to showcase presentation and craftsmanship.',
          "Campaign imagery needed to communicate the restaurant's overall identity and create desire around the experience.",
          'By approaching these materials as part of one visual system, we helped Savoire maintain a consistent expression of its brand across different customer touchpoints.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/c096debc-567d-4120-8359-f49a65c91fe9_compressed_DSCF1001.webp',
            caption: 'Cocktail photography built around glassware, ingredients, and craft.',
          },
        ],
        quote:
          'By approaching these materials as part of one visual system, we helped Savoire maintain a consistent expression of its brand.',
      },
      {
        heading: 'A stronger visual identity, a wider audience',
        kicker: 'The outcome',
        body: [
          "The campaign generated approximately one million reported impressions, expanding the visibility of Savoire's dining experience.",
          "Beyond reach, the project delivered a collection of professionally produced food, cocktail, and lifestyle imagery that could support the restaurant's menus, promotional campaigns, and wider brand communications.",
          "The result was a more cohesive visual presentation that reflected the restaurant's premium positioning.",
        ],
      },
      {
        heading: 'The Brandstack perspective',
        kicker: 'The bigger picture',
        body: [
          'Savoire was an exercise in communicating luxury through detail.',
          'From the presentation of a dish to the atmosphere of a dining space, every element contributed to how the brand was perceived.',
          'Our role was to bring those details together into a visual experience that felt intentional, refined, and desirable.',
          "Through brand positioning, creative direction, and campaign production, we helped Savoire express the experience behind its offering.",
        ],
        quote: "We didn't just photograph the menu. We captured the feeling of dining at Savoire.",
      },
    ],
  },
  h06: {
    eyebrow: 'Brand Story',
    intro: 'Beyond the destination. An experience worth arriving for.',
    meta: [
      { label: 'Client', value: 'H06 Rentals' },
      { label: 'Industry', value: 'Luxury Car Rentals' },
      { label: 'Project', value: 'End-of-Year Brand Campaign' },
      { label: 'Our Focus', value: 'Brand Positioning & Creative Production' },
    ],
    services: [
      'Brand Positioning',
      'Creative Direction',
      'Campaign Strategy',
      'Brand Storytelling',
      'Content Production',
    ],
    website: 'https://www.h06rentals.com',
    results: [
      { value: 'End-of-Year', label: 'High-production brand campaign' },
      { value: 'Multiple', label: 'Customer narratives brought to life' },
      { value: 'Video + Photo', label: 'Campaign content produced' },
      { value: 'Reusable', label: 'Photographic & video asset library' },
    ],
    sections: [
      {
        heading: 'The brief: Selling more than a ride',
        kicker: 'Where it started',
        body: [
          'Luxury is rarely just about the product. It is about how the experience makes people feel.',
          'For H06 Rentals, a premium car rental brand offering vehicles for business, travel, events, and personal experiences, the challenge was to communicate the value of its service beyond the cars themselves.',
          'The brand had a fleet of high-end vehicles, but we wanted prospective customers to see more than the exterior of a Prado or the interior of a luxury SUV. We wanted them to imagine the entire experience.',
          'From being welcomed by a professional representative to arriving at an important destination, every interaction was an opportunity to communicate what H06 stood for.',
          "Brandstack was brought in to develop a high-production end-of-year campaign that would showcase the fleet, reinforce the brand's premium positioning, and create a collection of visual assets for future marketing.",
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/59966d95-0836-44c2-8cda-2b173ef73a09_compressed__NAS7993.webp',
            caption: 'The fleet against the city skyline, where the H06 experience begins.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/f93bfa06-14e8-414c-9959-1a3955b87fb2_compressed__NAS7825.webp',
            caption: 'Premium SUVs ready for business, travel, and every occasion in between.',
          },
        ],
      },
      {
        heading: 'The insight: Luxury is experienced differently by everyone',
        kicker: 'The insight',
        body: [
          'Not every customer rents a luxury vehicle for the same reason.',
          'For some, it is about making an impression at an important business meeting. For others, it is about arriving at a celebration, enjoying a special evening, or moving comfortably from the airport to their destination.',
          'The reasons may differ, but the expectations are often similar: comfort, professionalism, convenience, and a seamless experience.',
          'We saw an opportunity to build the campaign around these different customer moments. Rather than producing a conventional fleet showcase, we developed a narrative that placed the customer at the centre of the experience.',
          'The cars were important, but the people, occasions, and service surrounding them were what made the story compelling.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/643d1c92-1397-4f41-ac81-a5eafe346407_compressed__NAS7549.webp',
            caption: 'Professionalism you can see, the standard behind every H06 booking.',
          },
        ],
        quote:
          'The cars were important, but the people, occasions, and service surrounding them were what made the story compelling.',
      },
      {
        heading: 'Every arrival tells a story',
        kicker: 'The creative direction',
        body: [
          'We developed a cinematic campaign built around the different lifestyles and occasions H06 serves. Each scenario represented a different customer experience.',
          "From executive travel and airport arrivals to private aviation-inspired settings, social events, dates, and personal celebrations, we created scenes that reflected the brand's premium clientele.",
          'The visual direction was polished and intentional, with attention to styling, locations, movement, and the relationship between the customer and the vehicle.',
          "But the campaign wasn't only about looking luxurious. We also wanted to communicate the professionalism behind the experience. Through carefully directed interactions between staff and customers, we showcased the details that make a premium rental service feel dependable: how guests are welcomed, how vehicles are presented, and how smoothly the experience unfolds.",
          "The result was a campaign that presented H06 as more than a collection of high-end vehicles. It presented the brand as part of the customer's lifestyle.",
        ],
        quote:
          "The result was a campaign that presented H06 as more than a collection of high-end vehicles. It presented the brand as part of the customer's lifestyle.",
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/f2855560-43d0-4a7b-9930-f536af8c841f_compressed__NAS8302.webp',
            caption: 'On the move, a client handling business from the back seat.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/0f0609d5-de7a-4df6-afb4-bb40b68befea_compressed__NAS8189.webp',
            caption: 'Arriving in style, the quiet confidence of a premium ride.',
          },
        ],
      },
      {
        heading: 'Bringing the experience to life',
        kicker: 'Creative production',
        body: [
          'The team at Brandstack translated the creative direction into a high-production campaign featuring multiple customer scenarios and vehicles from the H06 fleet.',
          "We developed both video and photographic content, capturing the vehicles, customer interactions, staff presentation, and lifestyle moments that communicated the brand's positioning.",
          'The production balanced cinematic storytelling with practical marketing needs. Alongside the main campaign, we created a library of visual assets that H06 could continue using across its digital platforms, promotional campaigns, and brand communications.',
          'This was an important consideration. Rather than producing content for a single end-of-year moment, we wanted to give the brand materials that could support its marketing well beyond the campaign period.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/f5024825-6ae2-4196-9ae0-2b75e922f671_compressed__NAS7990.webp',
            caption: 'The fleet in position, production-ready for the campaign.',
          },
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/adf93841-0a98-4e94-a4a5-a0af91b3f6c4_compressed__NAS7980.webp',
            caption: 'A fleet lined up, the scale behind the H06 service.',
          },
        ],
      },
      {
        heading: 'A brand experience made visible',
        kicker: 'The outcome',
        body: [
          'The campaign gave H06 Rentals a more cohesive way to communicate its premium offering.',
          'Instead of relying primarily on images of available vehicles, the brand now had a collection of lifestyle-driven content showing the different experiences its services could support.',
          'The work delivered a high-production brand campaign, multiple customer narratives, and a reusable library of photographic and video assets.',
          'Most importantly, it created a clearer connection between the vehicles, the service, and the expectations of the people H06 wanted to attract.',
          'The objective was not simply to show what customers could rent. It was to show what they could experience.',
        ],
        images: [
          {
            src: 'https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/e6b62623-6068-498a-8ecf-88a6a0e50dbf_compressed__NAS7679.webp',
            caption: 'Behind the wheel, the people who make the H06 experience feel effortless.',
          },
        ],
        quote: 'The objective was not simply to show what customers could rent. It was to show what they could experience.',
      },
      {
        heading: 'The Brandstack perspective',
        kicker: 'The bigger picture',
        body: [
          'H06 Rentals reminded us that effective brand positioning is often about changing what people notice.',
          'A luxury vehicle can communicate status, but the experience surrounding it communicates the brand.',
          'Through customer-led storytelling, creative direction, and high-production content, we helped H06 express its service in a way that felt aspirational, professional, and relevant to different customer lifestyles.',
        ],
        quote: "We didn't just showcase the fleet. We brought the H06 experience to life.",
      },
    ],
  },
  signova: {
    eyebrow: 'Brand Story',
    intro: 'Making forex signals easier to understand, one story at a time.',
    meta: [
      { label: 'Client', value: 'Signova' },
      { label: 'Industry', value: 'Fintech / Forex Trading' },
      { label: 'Product', value: 'Forex Trading Signals Platform' },
      { label: 'Our Focus', value: 'Content Strategy & Market Introduction' },
    ],
    services: [
      'Content Strategy',
      'Product Storytelling',
      'Creative Direction',
      'Video Production',
      'Early-Stage Go-to-Market',
    ],
    website: 'https://signova.app',
    results: [
      { value: 'Two', label: 'Audience personas developed' },
      { value: 'Video + Written', label: 'Content formats produced' },
      { value: 'Social + Outreach', label: 'Marketing assets developed' },
      { value: 'Early-stage', label: 'Market activation supported' },
    ],
    sections: [
      {
        heading: 'The brief: A technical product needed a human story',
        kicker: 'Where it started',
        body: [
          'Forex trading can be difficult to navigate, particularly for people who are still learning how to interpret market movements, assess opportunities, and manage risk.',
          'Signova was developed as a trading signals platform designed to provide users with a small number of selected forex trade setups each day. Rather than overwhelming users with a constant stream of signals, the product focused on approximately two to three daily opportunities, presented around a defined trading approach and risk-to-reward framework.',
          'But having a technical product and communicating its value are two different challenges. Signova needed content that could explain how the platform worked, demonstrate its interface, communicate its intended benefits, and introduce the product to prospective users.',
          'Brandstack was engaged to develop a content-led brand strategy and support the initial go-to-market push. Our responsibility was to make the product easier to understand while creating marketing assets that could support awareness, education, and lead generation.',
        ],
        images: [
          {
            src: 'https://readdy.ai/api/search-image?query=Young%20person%20studying%20forex%20trading%20charts%20on%20a%20laptop%20at%20a%20desk%2C%20warm%20soft%20lighting%2C%20editorial%20lifestyle%20photography%2C%20high%20detail&width=1200&height=1500&seq=signova-brief-a&orientation=portrait',
            caption: 'Forex can be hard to navigate, especially for those still learning.',
          },
          {
            src: 'https://readdy.ai/api/search-image?query=Close%20up%20of%20a%20smartphone%20showing%20a%20clean%20forex%20trading%20signals%20app%20interface%2C%20teal%20accent%20lighting%20on%20a%20dark%20surface%2C%20editorial%20tech%20photography%2C%20high%20detail&width=1200&height=1500&seq=signova-brief-b&orientation=portrait',
            caption: 'A small number of curated setups, presented with clarity.',
          },
        ],
      },
      {
        heading: 'The insight: Not everyone approaches trading the same way',
        kicker: 'The insight',
        body: [
          'One of the first things we considered was the difference between people who were curious about forex trading and those who already understood trading terminology.',
          'A beginner might want to know what a signal means, how to interpret it, and what risks are involved. Someone with more technical knowledge might be interested in the structure of a trade setup, the risk-to-reward ratio, and how the platform fits into their existing trading process.',
          'Communicating with both audiences in exactly the same way would limit how effectively we could explain the product.',
          'So rather than building the entire content strategy around trading terminology, we developed two distinct audience perspectives. The objective was to meet prospective users at their level of understanding and gradually introduce them to the product.',
        ],
        quote:
          'Communicating with both audiences in exactly the same way would limit how effectively we could explain the product.',
      },
      {
        heading: 'Two people. Two perspectives. One product.',
        kicker: 'The creative direction',
        body: [
          'We developed two central content personas to guide Signova’s storytelling.',
          'The first was the curious beginner, an everyday young woman interested in learning about forex trading. Through her perspective, we could explore the questions, uncertainties, and learning experiences of someone encountering trading signals for the first time. This direction allowed us to explain the platform through relatable situations, simple demonstrations, and beginner-friendly content.',
          'The second was the tech-savvy trader, a more technically confident user who was familiar with digital tools and interested in structured trading decisions. For this audience, we developed content that focused more directly on the product interface, trading setups, risk-to-reward considerations, and how users could incorporate Signova into their workflow.',
          'These perspectives gave the brand two different ways to communicate the same product without losing consistency. One made the platform more approachable. The other helped communicate its technical functionality. Together, they formed the foundation of Signova’s content strategy.',
        ],
        quote:
          'One made the platform more approachable. The other helped communicate its technical functionality.',
      },
      {
        heading: 'Turning product functionality into content',
        kicker: 'Content development',
        body: [
          'With the audience direction established, the team at Brandstack developed a collection of graphic and video assets to support Signova’s communication. Much of the work was product-led.',
          'We created content that demonstrated how the platform looked, explained how users could interact with its features, and introduced the idea of receiving a limited number of curated trading signals.',
          'We also developed educational content around trading concepts, including the importance of understanding risk and the relationship between potential reward and potential loss. The intention was not to present forex trading as a guaranteed way to make money. It was to communicate the platform’s proposed approach while helping users better understand what they were engaging with.',
          'Our content included social media creatives, short-form videos, product demonstrations, and materials that could be used for outreach and early customer acquisition. Rather than treating each asset as an isolated post, we built the content around a consistent communication strategy.',
        ],
        videos: [
          {
            id: 'xeAHxvzlwPI',
            label: 'Beginner-friendly explainer',
            caption: 'Content that introduces forex trading signals to a first-time audience.',
          },
          {
            id: '320U0fT4lCQ',
            label: 'Product walkthrough',
            caption: 'A short-form look at the platform and how users interact with its features.',
          },
        ],
        quote:
          'The intention was not to present forex trading as a guaranteed way to make money.',
      },
      {
        heading: 'Supporting the first market push',
        kicker: 'Go-to-market',
        body: [
          'Alongside content development, we began supporting Signova’s initial market introduction. The objective was to create awareness, generate interest, and encourage prospective users to explore the product.',
          'We developed assets that could be used across social media and outreach activities, combining educational storytelling with product demonstrations and lead-generation messaging.',
          'The strategy was designed to introduce Signova gradually, helping audiences understand the product before asking them to take the next step.',
          'However, the product’s operating period was relatively short, and the planned go-to-market push was not completed. As a result, the engagement became more heavily focused on content strategy, creative development, and the early stages of market activation. The full acquisition and conversion strategy was not carried through to completion.',
        ],
      },
      {
        heading: 'A content foundation for a technical product',
        kicker: 'The outcome',
        body: [
          'The project delivered a structured content direction built around two distinct audience personas, supported by a library of graphic and video assets.',
          'These materials helped translate Signova’s technical functionality into more accessible product explanations and marketing communications.',
          'We also supported early awareness and outreach efforts, although the limited campaign period meant there was insufficient opportunity to evaluate the complete go-to-market strategy.',
          'Our most substantial contribution was establishing a clearer way for the brand to communicate its product to prospective users.',
        ],
      },
      {
        heading: 'The Brandstack perspective',
        kicker: 'The bigger picture',
        body: [
          'Signova reinforced the importance of understanding the audience before deciding how to communicate a product.',
          'For a technical financial platform, effective content cannot depend entirely on features, terminology, or claims about potential returns. It needs to explain the experience, address different levels of knowledge, and help people understand the product’s purpose and limitations.',
          'By developing distinct audience personas and translating product functionality into graphic and video content, we helped Signova build a more accessible communication approach.',
        ],
        quote:
          'We didn’t just create content about trading signals. We created a way for different audiences to understand the product behind them.',
      },
    ],
  },
};

// ─── Build a story from the standard project fields for brands without a ────
// ─── hand-written story yet ──────────────────────────────────────────────────
export function buildFallbackStory(project: Project): BrandStory {
  return {
    eyebrow: project.category,
    intro: project.tagline,
    meta: [
      { label: 'Client', value: project.title },
      { label: 'Industry', value: project.category },
      { label: 'Year', value: project.year },
      { label: 'Services', value: project.services.length ? `${project.services.length} engagements` : 'Full scope' },
    ],
    services: project.tags.slice(0, 4),
    results: project.metrics,
    sections: [
      { heading: 'Overview', kicker: 'The brief', body: [project.description] },
      { heading: 'The Challenge', kicker: 'What stood in the way', body: [project.challenge] },
      { heading: 'Our Approach', kicker: 'How we solved it', body: [project.solution] },
      { heading: 'The Advantage Gained', kicker: 'The outcome', body: [project.advantageGained] },
    ],
  };
}

export function getBrandStory(slug: string, project: Project): BrandStory {
  return BRAND_STORIES[slug] ?? buildFallbackStory(project);
}