import sakshiSharmaImage from "@/assets/more/_DSC0528.webp";
import pankajSharmaImage from "@/assets/more/pankaj-sir.webp";
import sdfLogo from "@/logo/SDF-mark-light.svg";

const imageSizes: Record<string, { width: number; height: number }> = {
  "_DSC0525.webp": { width: 2200, height: 1468 },
  "_DSC0528.webp": { width: 2135, height: 3200 },
  "_DSC0534.webp": { width: 2135, height: 3200 },
  "_DSC0691.webp": { width: 2200, height: 1468 },
  "_DSC0792.webp": { width: 2135, height: 3200 },
  "_DSC0843.webp": { width: 2200, height: 1468 },
  "_DSC0982.webp": { width: 2200, height: 1468 },
  "pankaj-sir.webp": { width: 596, height: 814 },
  "santosh-sir-image.webp": { width: 1280, height: 854 },
  "santosh-sir-speaker.webp": { width: 853, height: 1280 },
  "SAH00050.webp": { width: 2200, height: 1467 },
  "SAH00062.webp": { width: 2200, height: 1467 },
  "SAH00066.webp": { width: 2200, height: 1467 },
  "SAH00091.webp": { width: 2200, height: 1467 },
  "SAH00094.webp": { width: 2200, height: 1467 },
  "SAH00116.webp": { width: 2200, height: 1467 },
};

const moreImages = Object.entries(
  import.meta.glob<string>("@/assets/more/*.webp", {
    eager: true,
    import: "default",
  }),
)
  .map(([path, src]) => {
    const fileName = path.split("/").pop()!;
    const size = imageSizes[fileName];

    if (!size) {
      throw new Error(`Missing intrinsic dimensions for ${fileName}`);
    }

    return { src, ...size, fileName };
  })
  .sort((a, b) => {
    const priority = (fileName: string) =>
      fileName === "_DSC0982.webp"
        ? 0
        : fileName === "santosh-sir-image.webp"
          ? 1
          : fileName === "santosh-sir-speaker.webp"
            ? 2
            : 3;
    const priorityDifference = priority(a.fileName) - priority(b.fileName);
    if (priorityDifference !== 0) return priorityDifference;
    return a.src > b.src ? 1 : a.src < b.src ? -1 : 0;
  })
  .map(({ fileName, ...image }) => image);

const galleryMeta = [
  { title: "", location: "Grand Hall" },
  { title: "", location: "Forum Hall" },
  { title: "", location: "Studio B" },
  { title: "", location: "Main Stage" },
  { title: "", location: "Atrium" },
  { title: "", location: "Ops Center" },
  { title: "", location: "Innovation Lab" },
  { title: "", location: "Gallery Hall" },
  { title: "", location: "Ops Center" },
  { title: "", location: "Forum Hall" },
  { title: "", location: "Main Stage" },
  { title: "", location: "Grand Hall" },
];

export const images = {
  confStage: moreImages[0]?.src ?? sdfLogo,
  ctf: moreImages[1]?.src ?? sdfLogo,
  workshopImg: moreImages[2]?.src ?? sdfLogo,
  keynote: moreImages[3]?.src ?? sdfLogo,
  networking: moreImages[4]?.src ?? sdfLogo,
  soc: moreImages[5]?.src ?? sdfLogo,
};

export const gallery = moreImages.slice(0, 12).map((src, index) => ({
  ...src,
  title: galleryMeta[index]?.title ?? `Session ${index + 1}`,
  location: galleryMeta[index]?.location ?? "Conference Hall",
  year: "2025",
}));


export const speakers = [
  {
    name: "Dr. Gaurav Gupta",
    role: "Scientist F, Meity",
    org: "MeitY / Ministry of Electronics & Information Technology",
    img: "/drgauravgupta.webp",
    topic: "CHAIRMAN",
    accent: "primary" as const,
    socialLinks: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/gauravggupta/" },
      { label: "X", href: "https://x.com/tweetsofgauravg?lang=en" },
      { label: "YouTube", href: "https://www.youtube.com/c/CyberUnSafe" },
      { label: "Email", href: "mailto:gauravg@iiitd.ac.in" },
    ],
  },
  {
    name: "Lt. Col Santosh Khadsare",
    role: "iDefence",
    org: "Government Cyber Security Division",
    img: "/santosh-sir.webp",
    topic: "VICE CHAIRMAN",
    accent: "accent" as const,
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/santosh-khadsare/?isSelfProfile=false",
      },
      { label: "Website", href: "https://www.santoshkhadsare.com/" },
    ],
  },
  {
    name: "Dr. Pankaj Sharma",
    role: "Academia",
    org: "Digital Evidence Lab",
    img: pankajSharmaImage,
    topic: "TREASURER",
    accent: "violet" as const,
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/dr-pankaj-sharma-96ba2265/",
      },
    ],
  },
  {
    name: "Dr. Sakshi Sharma",
    role: "Academia",
    org: "Government Digital Forensic",
    img: sakshiSharmaImage,
    topic: "SECRETARY",
    accent: "primary" as const,
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/dr-sakshi-sharma-5555216a/",
      },
    ],
  },
];

export const committeeMembers = [
  {
    name: "Sample name 1",
    appointment: "Chairperson",
    image: "/drgauravgupta.webp",
  },
  {
    name: "Sample name 2",
    appointment: "Vice Chairperson",
    image: "/santosh-sir.webp",
  },
  {
    name: "Sample name 3",
    appointment: "Secretary",
    image: sakshiSharmaImage,
  },
  {
    name: "Sample name 4",
    appointment: "Treasurer",
    image: pankajSharmaImage,
  },
];

export const workshops = [
  {
    title: "Promotion of Digital Forensics in India",
    desc: "To advance education, research, training, and awareness in the field of digital forensics, cyber investigation, and cybercrime prevention.",
  },
  {
    title: "Educational Conferences and Workshops",
    desc: "To organize national and international conferences, workshops, seminars, and symposia on digital forensics and allied domains.",
  },
  {
    title: "Industry-Academia Collaboration",
    desc: "To foster collaboration between academia, industry, and government bodies for innovation and capacity building in digital forensic science.",
  },
  {
    title: "Publications & Knowledge Dissemination",
    desc: "To publish journals, proceedings, newsletters, and digital resources on emerging trends in cyber forensics.",
  },
  {
    title: "Standards & Policy Development",
    desc: "To contribute towards creating frameworks, policies, and standards for forensic investigation and cyber security practices.",
  },
  {
    title: "Skill Development & Certification",
    desc: "To develop certification programs and professional training courses for students, researchers, law enforcement, and industry professionals.",
  },
];

export const agenda = [
  { time: "09:00", title: "Registration & Welcome", tag: "Atrium" },
  { time: "10:00", title: "Opening Keynote — The Next Decade of Defense", tag: "Main Stage" },
  { time: "12:30", title: "Research & Policy Roundtables", tag: "Forum Hall" },
  { time: "15:00", title: "Industry & Research Conversations", tag: "Ops Center" },
  { time: "19:00", title: "Leadership Networking Session", tag: "Grand Hall" },
];

export const sponsors = [
  "LAB SYSTEMS",
  "3RD EYE",
  "MH SERVICES",
  "SKILLSDA",
  "CYETHACK SOLUTIONS",
  "FORENSIC CYBERTECH",
  "KWICK FORENSIC",
  "GGSQR SOLUTIONS"
];

export const partners = [
  "GGSQR SOLUTIONS",
  "iDefence",
];
