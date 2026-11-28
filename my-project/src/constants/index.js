import docport from "./docport-card.jpg";
import lena from "./lena-card.jpg";
import molocart from "./molocart-card.jpg";
import drivio from "./drivio-card.jpg";

export const HERO_CONTENT = `I am a passionate full stack developer with a knack for crafting robust and scalable web applications. With 5 years of hands-on experience, I have honed my skills in front-end technologies like React and Next.js, as well as back-end technologies like Node.js, MySQL, PostgreSQL, and MongoDB. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile full stack developer with a passion for creating efficient and user-friendly web applications. With 5 years of professional experience, I have worked with a variety of technologies, including React, Next.js, Node.js, MySQL, PostgreSQL, and MongoDB. My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;

export const PROJECTS = [
  {
    title: "DocPort",
    image: docport,
    tone: "#dceee8",
    description:
      "DocPort is a full-stack medical appointment booking platform built for patients, doctors, and clinic admins. It combines race-condition-safe slot scheduling, server-verified Paystack payments, and role-based dashboards across three independently deployed apps.",
    features: [
      "Atomic appointment booking with automatic 15-minute hold expiry for abandoned online checkouts",
      "Server-verified Paystack online payments alongside a pay-at-visit cash option",
      "Role-scoped JWT auth (Patient, Doctor, Admin) with 6-digit OTP password reset and rate limiting",
      "Dedicated Admin and Doctor portals for onboarding doctors, toggling availability, and tracking earnings",
      "Cloudinary profile image uploads and Vitest + Supertest backend integration tests",
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Paystack"],
    vercel: "https://docport-eta.vercel.app/",
  },

  {
    title: "Lena",
    image: lena,
    tone: "#e6e3f5",
    description:
      "Lena is a full-stack learning management system (LMS) that connects educators and learners through structured video courses. It features secure Firebase authentication, Paystack payments, and dedicated experiences for both students and educators.",
    features: [
      "Role-based student and educator portals with invite-gated tutor access",
      "Paystack payment integration with webhook verification and instant free enrollment",
      "Interactive course player with YouTube lessons and lecture progress tracking",
      "Educator dashboard for creating, editing, and publishing courses while tracking earnings",
      "Course search, free lesson previews, and enrolled student ratings",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "Firebase", "Paystack"],
    vercel: "https://lena-one.vercel.app/",
  },

  {
    title: "MoloCart",
    image: molocart,
    tone: "#e5f0dc",
    description:
      "MoloCart is a full-stack online grocery shopping platform that makes browsing, ordering, and managing fresh groceries seamless. It features a responsive storefront, Korapay and Cash on Delivery checkout, and a dedicated seller dashboard for inventory and order management.",
    features: [
      "Category browsing, live search, and persistent shopping cart",
      "Korapay online payment and Cash on Delivery (COD) checkout",
      "Seller dashboard for adding products, stock control, and order tracking",
      "Cloudinary image uploads and optimized media delivery",
      "Secure JWT authentication with 6-digit OTP password reset",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Korapay"],
    vercel: "https://molocart.vercel.app",
  },

  {
    title: "Drivio",
    image: drivio,
    tone: "#f0e4d2",
    description:
      "Drivio is a peer-to-peer car rental platform that streamlines how renters discover, book, and pay for vehicles across African cities. It offers verified listings, Flutterwave payments with automated refunds, and dedicated portals for both car owners and administrators.",
    features: [
      "Date-range availability search and secure online car booking",
      "Flutterwave payment integration with 15-minute booking holds and auto-refunds",
      "Owner dashboard for multi-photo listings, availability, bookings, and monthly revenue",
      "Admin verification portal for reviewing vehicle registration and insurance documents",
      "JWT authentication with 6-digit OTP password recovery and ImageKit media hosting",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Flutterwave"],
    vercel: "https://drivio-one.vercel.app/",
  },
];

export const CONTACT = {
  address: "767 Fifth Avenue, New York, NY 10153 ",
  phoneNo: "+12 4555 666 00 ",
  email: "me@example.com",
};
