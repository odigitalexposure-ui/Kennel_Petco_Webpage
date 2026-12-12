import logoImg from "../assets/images/logo.png";
import bannerImg from "../assets/images/banner.png";

// Dynamically import all numbered pet & kennel images from src/assets/images/
const imageModules = import.meta.glob(
  "../assets/images/img*.{jpeg,jpg,png,webp}",
  {
    eager: true,
    import: "default",
  },
);

// Also check for any images placed in src/assets/videos/ (e.g. vid49.jpeg)
const videoFolderImageModules = import.meta.glob(
  "../assets/videos/*.{jpeg,jpg,png,webp}",
  { eager: true, import: "default" },
);

// Dynamically import all videos from src/assets/videos/
const videoModules = import.meta.glob("../assets/videos/*.{mp4,webm,mov}", {
  eager: true,
  import: "default",
});

function extractMediaNumber(path) {
  const match = path.match(/(?:img|vid)(\d+)\./i);
  return match ? parseInt(match[1], 10) : 9999;
}

const sortedImageEntries = [
  ...Object.entries(imageModules),
  ...Object.entries(videoFolderImageModules),
].sort(
  ([pathA], [pathB]) => extractMediaNumber(pathA) - extractMediaNumber(pathB),
);

const sortedVideoEntries = Object.entries(videoModules).sort(
  ([pathA], [pathB]) => extractMediaNumber(pathA) - extractMediaNumber(pathB),
);

const GALLERY_CATEGORIES = [
  "Puppies",
  "Breeds",
  "Care & Grooming",
  "Kennel Life",
];

export const DYNAMIC_GALLERY_IMAGES = sortedImageEntries.map(
  ([path, src], index) => {
    const num = extractMediaNumber(path);
    const category = GALLERY_CATEGORIES[index % GALLERY_CATEGORIES.length];
    const fileName = path.split("/").pop() || `pet-${num}.jpeg`;

    return {
      id: `kennel-img-${num}-${index}`,
      mediaType: "image",
      num,
      src,
      fileName,
      category,
      alt: `Kennel Petco ${category.toLowerCase()} photograph ${num}`,
      caption:
        category === "Puppies"
          ? "Healthy, socialized puppy raised with attentive daily care"
          : category === "Breeds"
            ? "Purebred companion showcase at Kennel Petco"
            : category === "Care & Grooming"
              ? "Gentle hygiene, coat care, and wellness routine"
              : "Warm, clean kennel environment at Pailan, D H Road, Kolkata",
    };
  },
);

export const DYNAMIC_GALLERY_VIDEOS = sortedVideoEntries.map(
  ([path, src], index) => {
    const num = extractMediaNumber(path);
    const fileName = path.split("/").pop() || `vid-${num}.mp4`;

    return {
      id: `kennel-vid-${num}-${index}`,
      mediaType: "video",
      num,
      src,
      fileName,
      category: "Videos",
      alt: `Kennel Petco video showcase ${num}`,
    };
  },
);

function getImageByNum(num) {
  return (
    DYNAMIC_GALLERY_IMAGES.find((img) => img.num === num)?.src || bannerImg
  );
}

// Banner first, followed by clear dog & puppy images for the Hero slider
export const HERO_SLIDES = [
  {
    src: bannerImg,
    alt: "Kennel Petco — Complete Pet Care Services Banner",
    label: "Kennel Petco Services",
    isBanner: true,
  },
  {
    src: getImageByNum(75),
    alt: "Two Rottweiler puppies at Kennel Petco",
    label: "Healthy Puppies & Companions",
  },
  {
    src: getImageByNum(11),
    alt: "Two Boxer puppies at Kennel Petco",
    label: "Loving Care & Socialization",
  },
  {
    src: getImageByNum(74),
    alt: "Rottweiler puppies cared for at Kennel Petco",
    label: "Small, Medium & Large Breeds",
  },
  {
    src: getImageByNum(50),
    alt: "Black Labrador puppy at Kennel Petco",
    label: "Complete Pet Wellness & Training",
  },
];

export const BRAND_ASSETS = {
  logo: logoImg,
  banner: bannerImg,
};

export const BUSINESS_INFO = {
  name: "KENNEL PETCO",
  tagline: "Healthy Pets • Happy Homes • Better Lives",
  subTagline: "Your Pet’s Happiness, Our Priority",
  address: "Pailan, D H Road, Kolkata",
  phones: ["9903475280", "7980658911"],
  whatsappPrimary: "919903475280",
  whatsappSecondary: "917980658911",
  socials: [
    {
      id: "facebook",
      name: "Facebook",
      url: "https://www.facebook.com/share/1FKutVD2sG/",
    },
    {
      id: "youtube",
      name: "YouTube",
      url: "https://youtube.com/@sankardas-km3iv?si=vxdzBYoask4gudXK",
    },
    {
      id: "instagram",
      name: "Instagram",
      url: "https://www.instagram.com/sankardas5230?lqvp=NXJ6cDR3djlzNDc5",
    },
  ],
};

export const CORE_SERVICES = [
  {
    id: "puppies-and-cats",
    number: "01",
    title: "All Types of Dog Puppies & Cats Available",
    category: "Companions",
    accent: "red",
    description:
      "Find healthy, well-cared-for puppies across small, medium, and large dog breeds as well as affectionate cats—matched thoughtfully to your home and lifestyle.",
    highlights: [
      "Small, Medium & Large Breeds",
      "Cats & Kittens",
      "Guidance for First-Time Pet Parents",
    ],
  },
  {
    id: "saline-therapy",
    number: "02",
    title: "Saline (Fluid Therapy) for Dogs",
    category: "Supportive Care",
    accent: "green",
    description:
      "Supportive hydration and fluid care for dogs experiencing dehydration, weakness, or recovery needs, delivered calmly under attentive supervision and veterinary guidance.",
    highlights: [
      "Supportive Hydration",
      "Calm Handling",
      "Carefully Monitored Sessions",
    ],
  },
  {
    id: "vaccination",
    number: "03",
    title: "Vaccination for Dogs",
    category: "Preventive Wellness",
    accent: "red",
    description:
      "Scheduled puppy and adult dog immunization support to help protect your companion against common canine illnesses, following recommended veterinary timelines.",
    highlights: [
      "Puppy & Booster Schedules",
      "Health Record Tracking",
      "Veterinary-Aligned Care",
    ],
  },
  {
    id: "nail-trimming",
    number: "04",
    title: "Nail Trimming for Dogs",
    category: "Hygiene & Grooming",
    accent: "green",
    description:
      "Stress-free, precise nail clipping and paw checkups that keep your dog comfortable while walking, prevent painful snagging, and support healthy posture.",
    highlights: [
      "Gentle Restraint-Free Approach",
      "Paw Pad Check",
      "Quick & Clean Finish",
    ],
  },
  {
    id: "anal-gland-cleaning",
    number: "05",
    title: "Anal Gland Cleaning for Dogs",
    category: "Hygiene & Comfort",
    accent: "red",
    description:
      "Hygienic, gentle anal sac expression to relieve discomfort, scooting, and irritation—performed with patience and cleanliness.",
    highlights: [
      "Discomfort Relief",
      "Sanitized Care",
      "Routine Hygiene Support",
    ],
  },
  {
    id: "training-and-walking",
    number: "06",
    title: "Dog Training & Walking",
    category: "Behavior & Fitness",
    accent: "green",
    description:
      "Structured obedience training, leash manners, and daily exercise walks tailored to your dog’s breed energy, age, and temperament.",
    highlights: [
      "Basic & Leash Obedience",
      "Structured Daily Walks",
      "Positive Socialization",
    ],
  },
];

export const HOME_VISIT_SERVICE = {
  id: "home-visit",
  number: "07",
  title: "Home Visit Services for Both Dogs & Cats",
  category: "Doorstep Pet Care",
  description:
    "Prefer care in the comfort of your home? Kennel Petco also provides dedicated home visit services for both dogs and cats — delivering gentle hygiene, routine checkups, and attentive care right at your doorstep.",
  highlights: [
    "Available for Both Dogs & Cats",
    "Stress-Free Doorstep Care",
    "Flexible Home Appointments",
  ],
};

function getBreedImage(index) {
  if (DYNAMIC_GALLERY_IMAGES.length === 0) return bannerImg;
  return DYNAMIC_GALLERY_IMAGES[(index * 3) % DYNAMIC_GALLERY_IMAGES.length]
    .src;
}

export const BREED_CATEGORIES = [
  {
    id: "medium",
    label: "Medium Breeds",
    badge: "11 Breeds",
    tagline:
      "Balanced energy, loyal companionship, and versatile family adaptability.",
    accentColor: "#267A49",
    breeds: [
      { name: "Labrador", trait: "Friendly & Family-Oriented" },
      { name: "German Shepherd", trait: "Intelligent & Protective" },
      { name: "Golden Retriever", trait: "Gentle & Affectionate" },
      { name: "Husky", trait: "Spirited & Expressive" },
      { name: "Doberman", trait: "Alert & Loyal" },
      { name: "Boxer", trait: "Playful & Energetic" },
      { name: "Dalmatian", trait: "Active & Distinctive" },
      { name: "Border Collie", trait: "Agile & Sharp-Minded" },
      { name: "Akita", trait: "Dignified & Devoted" },
      { name: "Chow Chow", trait: "Independent & Plush-Coated" },
      { name: "American Bully", trait: "Confident & Gentle-Hearted" },
    ].map((b, idx) => ({ ...b, image: getBreedImage(idx + 1) })),
  },
  {
    id: "small",
    label: "Small Breeds",
    badge: "15 Breeds",
    tagline:
      "Apartment-friendly charmers with lively personalities and big hearts.",
    accentColor: "#A80F1D",
    breeds: [
      { name: "Bulldog", trait: "Calm & Courageous" },
      { name: "Poodle", trait: "Clever & Low-Shedding" },
      { name: "Beagle", trait: "Curious & Cheerful" },
      { name: "Dachshund", trait: "Bold & Affectionate" },
      { name: "German Spitz", trait: "Lively & Devoted" },
      { name: "Pomeranian", trait: "Fluffy & Vivacious" },
      { name: "Shih Tzu", trait: "Sweet & Indoor-Loving" },
      { name: "Chihuahua", trait: "Compact & Spirited" },
      { name: "Pug", trait: "Charming & Playful" },
      { name: "Cocker Spaniel", trait: "Gentle & Merry" },
      { name: "Bull Terrier", trait: "Energetic & Comical" },
      { name: "Lhasa", trait: "Regal & Watchful" },
      { name: "French Bulldog", trait: "Easygoing & Sociable" },
      { name: "Samoyed", trait: "Smiling & Fluffy" },
      { name: "Toy Pom", trait: "Tiny & Expressive" },
    ].map((b, idx) => ({ ...b, image: getBreedImage(idx + 14) })),
  },
  {
    id: "large",
    label: "Large Breeds",
    badge: "14 Breeds",
    tagline:
      "Noble guardians and gentle giants built for strength and deep loyalty.",
    accentColor: "#211B1A",
    breeds: [
      { name: "Great Dane", trait: "Gentle Giant & Noble" },
      { name: "Saint Bernard", trait: "Warm-Hearted & Patient" },
      { name: "Rottweiler", trait: "Steadfast & Confident" },
      { name: "Cane Corso", trait: "Commanding & Loyal" },
      { name: "All Types of Hound", trait: "Athletic & Keen-Scented" },
      { name: "Tibetan Mastiff", trait: "Majestic & Guardian-Bred" },
      { name: "Alaskan Malamute", trait: "Powerful & Affectionate" },
      { name: "Bull Mastiff", trait: "Calm & Fearless" },
      { name: "Neapolitan Mastiff", trait: "Devoted & Imposing" },
      { name: "French Mastiff", trait: "Tender & Protective" },
      { name: "English Mastiff", trait: "Docile & Dignified" },
      { name: "Pitbull", trait: "Athletic & People-Loving" },
      { name: "Harlequin", trait: "Striking & Graceful" },
      { name: "Kangal", trait: "Watchful & Steadfast" },
    ].map((b, idx) => ({ ...b, image: getBreedImage(idx + 32) })),
  },
];

export const ALL_BREED_NAMES = BREED_CATEGORIES.flatMap((cat) =>
  cat.breeds.map((b) => b.name),
);

export function buildWhatsAppUrl({
  phone = BUSINESS_INFO.whatsappPrimary,
  message,
}) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}
