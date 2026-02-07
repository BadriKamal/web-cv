import {
  Contact,
  db,
  Education,
  Experience,
  Profile,
  Project,
  Skill,
  User,
} from "astro:db";
import bcrypt from "bcryptjs";

export default async function seed() {
  const hashedPassword = await bcrypt.hash("tempCV2026!", 10);

  await db.insert(User).values({
    username: "admincv",
    password: hashedPassword,
  });

  await db.insert(Profile).values({
    name: "Nama Lengkap Anda",
    headlineId: "Frontend Developer | UI Engineer",
    headlineEn: "Frontend Developer | UI Engineer",
    aboutId:
      "Saya membangun antarmuka web yang cepat, rapi, dan berfokus pada pengalaman pengguna serta kualitas kode yang konsisten.",
    aboutEn:
      "I build fast, polished web interfaces with strong focus on user experience and consistent engineering quality.",
    avatarUrl: "",
    location: "Jakarta, Indonesia",
    email: "",
    phone: "",
    githubUrl: "https://github.com/username",
    linkedinUrl: "https://linkedin.com/in/username",
    websiteUrl: "https://yourwebsite.com",
  });

  await db.insert(Experience).values([
    {
      roleId: "Frontend Engineer",
      roleEn: "Frontend Engineer",
      company: "PT Contoh Teknologi",
      startDate: "2023-01",
      endDate: "",
      isCurrent: true,
      descriptionId:
        "Membangun dashboard internal, meningkatkan performa halaman utama, dan merapikan design system.",
      descriptionEn:
        "Built internal dashboard, improved landing page performance, and refined design system.",
      sortOrder: 1,
    },
    {
      roleId: "Web Developer",
      roleEn: "Web Developer",
      company: "Studio Digital Nusantara",
      startDate: "2021-06",
      endDate: "2022-12",
      isCurrent: false,
      descriptionId:
        "Mengembangkan website company profile dan e-commerce dengan kolaborasi lintas tim.",
      descriptionEn:
        "Developed company profile and e-commerce websites in cross-functional teams.",
      sortOrder: 2,
    },
  ]);

  await db.insert(Project).values([
    {
      title: "SaaS Analytics Dashboard",
      summaryId:
        "Dashboard analitik untuk memantau funnel, retensi, dan kinerja kampanye.",
      summaryEn:
        "Analytics dashboard to track funnel, retention, and campaign performance.",
      stack: "Astro, TypeScript, Tailwind, SQLite",
      repoUrl: "https://github.com/username/analytics-dashboard",
      demoUrl: "https://demo.example.com",
      featured: true,
      sortOrder: 1,
    },
    {
      title: "Portfolio CMS",
      summaryId:
        "CMS sederhana untuk mengelola konten portofolio developer secara real-time.",
      summaryEn:
        "Simple CMS to manage developer portfolio content in real time.",
      stack: "Astro, Alpine.js, Astro DB",
      repoUrl: "https://github.com/username/portfolio-cms",
      demoUrl: "",
      featured: false,
      sortOrder: 2,
    },
  ]);

  await db.insert(Skill).values([
    {
      name: "TypeScript",
      category: "Frontend",
      level: "Advanced",
      sortOrder: 1,
    },
    { name: "Astro", category: "Frontend", level: "Advanced", sortOrder: 2 },
    {
      name: "Tailwind CSS",
      category: "Styling",
      level: "Advanced",
      sortOrder: 3,
    },
    {
      name: "Node.js",
      category: "Backend",
      level: "Intermediate",
      sortOrder: 4,
    },
  ]);

  await db.insert(Education).values([
    {
      school: "Universitas Contoh Indonesia",
      degreeId: "S1 Teknik Informatika",
      degreeEn: "Bachelor's Degree in Informatics Engineering",
      startYear: "2018",
      endYear: "2022",
      descriptionId:
        "Fokus pada rekayasa perangkat lunak dan interaksi manusia-komputer.",
      descriptionEn:
        "Focused on software engineering and human-computer interaction.",
      sortOrder: 1,
    },
  ]);

  await db.insert(Contact).values([
    {
      platform: "GitHub",
      label: "@username",
      url: "https://github.com/username",
      sortOrder: 1,
    },
    {
      platform: "LinkedIn",
      label: "linkedin.com/in/username",
      url: "https://linkedin.com/in/username",
      sortOrder: 2,
    },
    {
      platform: "Instagram",
      label: "@username",
      url: "https://instagram.com/username",
      sortOrder: 3,
    },
    {
      platform: "Facebook",
      label: "facebook.com/username",
      url: "https://facebook.com/username",
      sortOrder: 4,
    },
    {
      platform: "X",
      label: "x.com/username",
      url: "https://x.com/username",
      sortOrder: 5,
    },
  ]);
}
