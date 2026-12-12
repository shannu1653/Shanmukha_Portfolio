import newPhotoMetadata from "../../public/images/shanmukha-penta/image-metadata.json";
import optimizedManifest from "./galleryOptimizedManifest.json";

export const SITE_URL = "https://shanmukhapenta.vercel.app";

const formatSrcSet = (variants) =>
  variants?.length
    ? variants.map((variant) => `${variant.src} ${variant.width}w`).join(", ")
    : "";

const withOptimizedSources = (photo) => {
  const entry = optimizedManifest[photo.src];
  if (!entry) return photo;
  return {
    ...photo,
    avifSrcSet: formatSrcSet(entry.avif),
    webpSrcSet: formatSrcSet(entry.webp),
  };
};

const CATEGORY_TO_TAB = {
  "Professional Portraits": "portraits-travel",
  "Travel & Locations": "portraits-travel",
  "Lifestyle & Personal": "portraits-travel",
  "Technology & Industry Events": "tech-events",
  "NCC & Achievements": "ncc-achievements",
};

const NEW_PERSONAL_POSTS = newPhotoMetadata.images.map((item) => ({
  id: `new-${item.id}`,
  tab: CATEGORY_TO_TAB[item.category] || "portraits-travel",
  category: item.category,
  title: item.title,
  caption: item.caption,
  photos: [
    {
      src: item.path,
      url: item.url || `${SITE_URL}${item.path}`,
      alt: item.alt,
      title: item.title,
      width: item.width,
      height: item.height,
    },
  ],
}));

const EXISTING_PERSONAL_POSTS = [
  {
    id: "existing-golconda-1",
    tab: "portraits-travel",
    category: "Travel & Locations",
    title: "Shanmukha Penta at Golconda Fort Overlook, Hyderabad",
    caption:
      "Exploring the historic vibes of Golconda Fort — travel, heritage, and perspective above Hyderabad.",
    photos: [
      {
        src: "/gallery/golconda1.jpg",
        url: `${SITE_URL}/gallery/golconda1.jpg`,
        alt: "Shanmukha Penta leaning against a weathered stone battlement wall at Golconda Fort overlooking Hyderabad at sunset.",
        title: "Shanmukha Penta at Golconda Fort Overlook, Hyderabad",
        width: 720,
        height: 1280,
      },
    ],
  },
  {
    id: "existing-golconda-2",
    tab: "portraits-travel",
    category: "Travel & Locations",
    title: "Shanmukha Penta in Golconda Fort Arched Corridor",
    caption:
      "Walking through history along the arched corridors of Golconda Fort, Hyderabad.",
    photos: [
      {
        src: "/gallery/golconda2.jpg",
        url: `${SITE_URL}/gallery/golconda2.jpg`,
        alt: "Shanmukha Penta standing beside a weathered pillar inside an arched corridor at Golconda Fort.",
        title: "Shanmukha Penta in Golconda Fort Arched Corridor",
        width: 720,
        height: 1280,
      },
    ],
  },
  {
    id: "existing-golconda-3",
    tab: "portraits-travel",
    category: "Travel & Locations",
    title: "Shanmukha Penta Walking Along Golconda Fort Colonnade",
    caption:
      "Golden hour along the stone colonnade at Golconda Fort, Hyderabad.",
    photos: [
      {
        src: "/gallery/golconda3.jpg",
        url: `${SITE_URL}/gallery/golconda3.jpg`,
        alt: "Shanmukha Penta standing along the historic arched stone colonnade of Golconda Fort during evening light.",
        title: "Shanmukha Penta Walking Along Golconda Fort Colonnade",
        width: 853,
        height: 1280,
      },
    ],
  },
  {
    id: "existing-rameswaram-2",
    tab: "portraits-travel",
    category: "Travel & Locations",
    title: "Shanmukha Penta Outside Rameswaram Temple Gopuram",
    caption:
      "Standing outside the golden gopuram of Rameswaram Temple during a spiritual trip.",
    photos: [
      {
        src: "/gallery/rameswaram2.jpg",
        url: `${SITE_URL}/gallery/rameswaram2.jpg`,
        alt: "Shanmukha Penta in a white linen shirt standing before the golden Rameswaram temple gopuram tower.",
        title: "Shanmukha Penta Outside Rameswaram Temple Gopuram",
        width: 853,
        height: 1280,
      },
    ],
  },
  {
    id: "existing-rameswaram-1",
    tab: "portraits-travel",
    category: "Travel & Locations",
    title: "Shanmukha Penta Inside Rameswaram Temple Corridor",
    caption:
      "Inside the colorful carved-pillar corridor of Rameswaram Temple.",
    photos: [
      {
        src: "/gallery/rameswaram1.jpg",
        url: `${SITE_URL}/gallery/rameswaram1.jpg`,
        alt: "Shanmukha Penta standing inside the colorful carved-pillar corridor of Rameswaram Temple.",
        title: "Shanmukha Penta Inside Rameswaram Temple Corridor",
        width: 853,
        height: 1280,
      },
    ],
  },
  {
    id: "existing-rameswaram-3",
    tab: "portraits-travel",
    category: "Travel & Locations",
    title: "Shanmukha Penta Outside a Twin-Towered Historic Church",
    caption:
      "Standing outside a grand two-towered historic church facade during coastal travel.",
    photos: [
      {
        src: "/gallery/rameswaram3.jpg",
        url: `${SITE_URL}/gallery/rameswaram3.jpg`,
        alt: "Shanmukha Penta standing before a grand two-towered white and brown historic church facade.",
        title: "Shanmukha Penta Outside a Twin-Towered Historic Church",
        width: 961,
        height: 1280,
      },
    ],
  },
  {
    id: "existing-ncc-1",
    tab: "ncc-achievements",
    category: "NCC & Achievements",
    title: "Shanmukha Penta Seated Portrait in NCC Khaki Uniform",
    caption:
      "Seated portrait in NCC khaki uniform with medals and green beret, reflecting leadership and discipline.",
    photos: [
      {
        src: "/gallery/ncc1.jpg",
        url: `${SITE_URL}/gallery/ncc1.jpg`,
        alt: "Shanmukha Penta seated in National Cadet Corps khaki uniform with chest medals and beret beside him.",
        title: "Shanmukha Penta Seated Portrait in NCC Khaki Uniform",
        width: 960,
        height: 1280,
      },
    ],
  },
  {
    id: "existing-ncc-camp",
    tab: "ncc-achievements",
    category: "NCC & Achievements",
    title: "Shanmukha Penta at NCC Training Camp Hall",
    caption:
      "Leading and training with fellow cadets inside the NCC camp auditorium.",
    photos: [
      {
        src: "/gallery/ncc-camp.jpeg",
        url: `${SITE_URL}/gallery/ncc-camp.jpeg`,
        alt: "Shanmukha Penta standing in NCC uniform and green beret with red hackle inside a drill hall filled with cadets.",
        title: "Shanmukha Penta at NCC Training Camp Hall",
        width: 1024,
        height: 1536,
      },
    ],
  },
  {
    id: "existing-friends-unity",
    tab: "ncc-achievements",
    category: "NCC & Achievements",
    title: "NCC Cadets Ceremonial Parade Lineup",
    caption:
      "Nine NCC cadets in ceremonial uniforms with red sashes and white spats before parade duties.",
    photos: [
      {
        src: "/gallery/friends-unity.jpeg",
        url: `${SITE_URL}/gallery/friends-unity.jpeg`,
        alt: "Nine NCC cadets including Shanmukha Penta standing in ceremonial uniforms with red sashes outdoors.",
        title: "NCC Cadets Ceremonial Parade Lineup",
        width: 848,
        height: 565,
      },
    ],
  },
];

const EXISTING_ACHIEVEMENT_POSTS = [
  {
    id: "existing-webathon",
    tab: "ncc-achievements",
    category: "NCC & Achievements",
    title: "10000Coders Web-o-thon 2025 Winner Certificate",
    caption:
      "Won 2nd Prize in the Web-o-thon 2025 full-stack web development challenge hosted by 10000Coders.",
    photos: [
      {
        src: "/gallery/webathon.jpg",
        url: `${SITE_URL}/gallery/webathon.jpg`,
        alt: "Certificate of Participation awarded to P. Shanmuka as winner in WEB-O-THON 2025 workshop hosted by 10000Coders.",
        title: "10000Coders Web-o-thon 2025 Winner Certificate",
        width: 1066,
        height: 776,
      },
    ],
  },
  {
    id: "existing-coding-challenge",
    tab: "ncc-achievements",
    category: "NCC & Achievements",
    title: "10000Coders Coding Challenge Rank 2 Certificate",
    caption:
      "Secured Rank 2 in the December 2025 Coding Challenge hosted by 10000Coders.",
    photos: [
      {
        src: "/gallery/codingchallenge.png",
        url: `${SITE_URL}/gallery/codingchallenge.png`,
        alt: "Certificate of Achievement awarded to Penta Shanmukha for achieving Rank 2 in the Coding Challenge December 2025 by 10000Coders.",
        title: "10000Coders Coding Challenge Rank 2 Certificate",
        width: 3456,
        height: 2445,
      },
    ],
  },
];

const EXISTING_PROJECT_POSTS = [
  {
    id: "project-mca-study-hub",
    tab: "projects",
    category: "Projects",
    title: "MCA Study Hub Full-Stack Academic Platform",
    caption:
      "MCA Study Hub — Full-stack academic platform built with Django, REST API, React, and MySQL for semester notes, PDFs, authentication, and admin management.",
    photos: [
      {
        src: "/gallery/mcastudy1.png",
        url: `${SITE_URL}/gallery/mcastudy1.png`,
        alt: "MCA Study Hub landing page showing Smart Learning for MCA Students hero and feature cards.",
        title: "MCA Study Hub Landing Page — Shanmukha Penta",
        width: 1920,
        height: 918,
      },
      {
        src: "/gallery/mcastudy2.png",
        url: `${SITE_URL}/gallery/mcastudy2.png`,
        alt: "MCA Study Hub login modal displayed over a university building backdrop.",
        title: "MCA Study Hub Login Screen — Shanmukha Penta",
        width: 1920,
        height: 966,
      },
      {
        src: "/gallery/mcastudy3.png",
        url: `${SITE_URL}/gallery/mcastudy3.png`,
        alt: "MCA Study Hub student dashboard displaying notes statistics and quick navigation links.",
        title: "MCA Study Hub Student Dashboard — Shanmukha Penta",
        width: 1920,
        height: 904,
      },
      {
        src: "/gallery/mcastudy4.png",
        url: `${SITE_URL}/gallery/mcastudy4.png`,
        alt: "MCA Study Hub browseable notes catalog with year, semester, subject filters, and PDF cards.",
        title: "MCA Study Hub Notes Catalog — Shanmukha Penta",
        width: 1920,
        height: 908,
      },
    ],
  },
  {
    id: "project-smart-ev",
    tab: "projects",
    category: "Projects",
    title: "Smart EV Station Locator & Slot Booking",
    caption:
      "Smart EV Station Locator — Interactive charging station locator, live slot booking interface, and availability cards.",
    photos: [
      {
        src: "/gallery/ev1.jpg",
        url: `${SITE_URL}/gallery/ev1.jpg`,
        alt: "Smart EV Station Locator hero section showing Find EV Charging Stations Near You banner.",
        title: "Smart EV Station Locator Hero View — Shanmukha Penta",
        width: 1920,
        height: 904,
      },
      {
        src: "/gallery/ev2.jpg",
        url: `${SITE_URL}/gallery/ev2.jpg`,
        alt: "VoltSlot EV charging slot booking screen showing illuminated green charging stations and station stats.",
        title: "Smart EV Station Locator Booking Interface — Shanmukha Penta",
        width: 1920,
        height: 916,
      },
      {
        src: "/gallery/ev3.jpg",
        url: `${SITE_URL}/gallery/ev3.jpg`,
        alt: "Smart EV Station Locator charger showcase gallery and driver review cards.",
        title: "Smart EV Station Locator Charger Gallery — Shanmukha Penta",
        width: 1920,
        height: 908,
      },
      {
        src: "/gallery/ev4.jpg",
        url: `${SITE_URL}/gallery/ev4.jpg`,
        alt: "Available EV charging stations grid displaying Hyderabad and Warangal hubs, connector types, pricing, and free slots.",
        title: "Smart EV Station Locator Available Stations — Shanmukha Penta",
        width: 1920,
        height: 916,
      },
    ],
  },
  {
    id: "project-smart-canteen",
    tab: "projects",
    category: "Projects",
    title: "Smart Canteen Menu & Admin Analytics System",
    caption:
      "Smart Canteen Menu System — Django full-stack ordering platform with cart, authentication, admin analytics charts, and CRUD item management.",
    photos: [
      {
        src: "/gallery/canteen1.jpg",
        url: `${SITE_URL}/gallery/canteen1.jpg`,
        alt: "Smart Canteen food ordering menu page with search input, category pills, and recommended dish cards.",
        title: "Smart Canteen Ordering Menu — Shanmukha Penta",
        width: 1920,
        height: 911,
      },
      {
        src: "/gallery/canteen2.jpg",
        url: `${SITE_URL}/gallery/canteen2.jpg`,
        alt: "Smart Canteen Admin Dashboard displaying total orders, revenue, sales per day line graph, and top selling items chart.",
        title: "Smart Canteen Admin Analytics Dashboard — Shanmukha Penta",
        width: 1920,
        height: 916,
      },
      {
        src: "/gallery/canteen3.jpg",
        url: `${SITE_URL}/gallery/canteen3.jpg`,
        alt: "Smart Canteen recent orders table with status selectors and top items count breakdown.",
        title: "Smart Canteen Order Management View — Shanmukha Penta",
        width: 1920,
        height: 906,
      },
      {
        src: "/gallery/canteen4.jpg",
        url: `${SITE_URL}/gallery/canteen4.jpg`,
        alt: "Smart Canteen Manage Items table displaying dish images, categories, prices, and availability.",
        title: "Smart Canteen Manage Items Table — Shanmukha Penta",
        width: 1920,
        height: 916,
      },
    ],
  },
  {
    id: "project-portfolio-v1",
    tab: "projects",
    category: "Projects",
    title: "Shanmukha Penta Portfolio Showcase",
    caption:
      "Personal Portfolio — Responsive developer portfolio featuring home intro, projects, interactive skills view, and visual gallery.",
    photos: [
      {
        src: "/gallery/portfolio1.png",
        url: `${SITE_URL}/gallery/portfolio1.png`,
        alt: "Shanmukha Penta developer portfolio homepage with portrait badge, role tags, location, and contact card.",
        title: "Shanmukha Penta Portfolio Homepage Showcase",
        width: 1920,
        height: 881,
      },
      {
        src: "/gallery/portfolio2.png",
        url: `${SITE_URL}/gallery/portfolio2.png`,
        alt: "Shanmukha Penta portfolio projects view featuring Personal Portfolio, MCA Study Hub, and Smart EV Locator cards.",
        title: "Shanmukha Penta Portfolio Projects Showcase",
        width: 1920,
        height: 912,
      },
      {
        src: "/gallery/portfolio3.png",
        url: `${SITE_URL}/gallery/portfolio3.png`,
        alt: "Interactive floating skills canvas displaying Python, Django, React, MySQL, Git, and JavaScript badges.",
        title: "Shanmukha Penta Portfolio Skills Showcase",
        width: 1920,
        height: 916,
      },
      {
        src: "/gallery/portfolio4.png",
        url: `${SITE_URL}/gallery/portfolio4.png`,
        alt: "Dark-themed photo gallery interface displaying travel photography cards from Golconda Fort and Rameswaram.",
        title: "Shanmukha Penta Portfolio Gallery Showcase",
        width: 1920,
        height: 908,
      },
    ],
  },
];

// Curated ordering places signature portraits & tech events first,
// followed by travel, NCC & awards, and full-stack project screenshots.
export const GALLERY_TABS = [
  { id: "all", label: "All" },
  { id: "portraits-travel", label: "Portraits & Travel" },
  { id: "tech-events", label: "Tech & Events" },
  { id: "ncc-achievements", label: "NCC & Achievements" },
  { id: "projects", label: "Projects" },
];

const FEATURED_ORDER = [
  "new-13",
  "new-15",
  "new-16",
  "new-12",
  "new-17",
  "new-11",
  "new-18",
  "new-2",
  "new-4",
  "new-14",
  "new-1",
  "new-3",
  "new-5",
  "existing-golconda-1",
  "existing-golconda-2",
  "existing-golconda-3",
  "existing-rameswaram-2",
  "existing-rameswaram-1",
  "existing-rameswaram-3",
  "new-10",
  "new-6",
  "new-7",
  "new-8",
  "new-9",
  "existing-ncc-1",
  "existing-ncc-camp",
  "existing-friends-unity",
  "existing-webathon",
  "existing-coding-challenge",
];

const PERSONAL_AND_ACHIEVEMENTS_BY_ID = new Map(
  [
    ...NEW_PERSONAL_POSTS,
    ...EXISTING_PERSONAL_POSTS,
    ...EXISTING_ACHIEVEMENT_POSTS,
  ].map((post) => [post.id, post])
);

const RAW_GALLERY_POSTS = [
  ...FEATURED_ORDER.map((id) => PERSONAL_AND_ACHIEVEMENTS_BY_ID.get(id)).filter(
    Boolean
  ),
  ...EXISTING_PROJECT_POSTS,
];

export const GALLERY_POSTS = RAW_GALLERY_POSTS.map((post) => ({
  ...post,
  photos: post.photos.map(withOptimizedSources),
}));

export const ALL_GALLERY_IMAGES = GALLERY_POSTS.flatMap((post) =>
  post.photos.map((photo) => ({
    ...photo,
    postId: post.id,
    postTitle: post.title,
    caption: post.caption,
    category: post.category,
  }))
);
