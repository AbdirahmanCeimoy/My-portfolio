export const technologies = [
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "PHP",
  "Java Spring Boot",
  "Node.js",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Git",
  "GitHub",
]

export const projects = [
  {
    title: "E-Commerce Website",
    description:
      "An e-commerce website project showcasing products and basic online ordering, built during Week 4 of the Hamiskills internship.",
    image: "/E-Commerce Website.jpg",
    liveUrl: "https://hamiskills-internship-web-dev-proje.vercel.app/",
    repoUrl: "https://github.com/AbdirahmanCeimoy/hamiskills-internship-Web-dev-projects-week-Four",
  },

  {
   title: "Caalami_group",
    description:
      "Showcasing Caalami-Group’s business ventures, services, and achievements through a clean, modern, and interactive online platform.",
    image: "/caalami-group.png",
    liveUrl: "https://caalamigroup.com/",
    repoUrl: "https://github.com/AbdirahmanCeimoy/Caalami_group",
  },
  
  {
   title: "Innvandrerforum i Østfold",
    description:
    "Innvandrerforum i Østfold supports immigrants and their families by promoting inclusion and community engagement in Norway.",    
    image: "/invoc-web.png",
    liveUrl: "https://innvandrerforumiostfold.no/",
    repoUrl: "https://github.com/AbdirahmanCeimoy/innvandrerforum-web-main",
  },
  //  {
  //   title: "Doctor-Apointments-System",
  //   description:
  //   " Digital system automating patient registration, doctor scheduling, and reminders. Patients can register online, search doctors, view real-time schedules, book, reschedule, or cancel. Doctors/admins manage schedules, patient lists, notes, and reports. Notifications sent via SMS/Email.",
  //   image: "/Doctor-Apointment.png",
  //   liveUrl: "https://vercel.com/abdirahmanceimoys-projects/hamiskills-internship-web-dev-projects-week-four",
  //   repoUrl: "https://github.com/AbdirahmanCeimoy/Doctor-Apointments-System",
  // },
]

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export const socialLinks = [
  { href: "https://github.com/AbdirahmanCeimoy", label: "GitHub", icon: "Github" },
  {
    href: "https://www.linkedin.com/in/abdirahman-bashiir-abdullahi-18800838b",
    label: "LinkedIn",
    icon: "Linkedin",
  },
  { href: "https://www.facebook.com/share/17p5U3ufSg/", label: "Facebook", icon: "Facebook" },
]

export const contactInfo = {
  whatsapp: "+252612074218",
  email: "Apdirahmanbashirapdullahi@gmail.com",
}

export const experiences = [
  {
    id: "ieee-competition",
    title: "International Coding Competition with IEEE",
    badge: "Participant",
    badgeType: "blue" as const,
    role: "24-Hour Coding Challenge Participant",
    description:
      "Participated in an international 24-hour coding competition organized by IEEE, competing against developers from around the world. This intensive challenge tested problem-solving skills, coding proficiency, and the ability to work under pressure. The competition provided valuable experience in competitive programming, algorithm optimization, and collaborative development in a high-stakes environment. This experience strengthened my technical abilities and demonstrated my commitment to continuous learning and professional growth in the global tech community.",
    images: [
      "/ieee-face.jpg",
      "/ieee-brand.jpg",
      "/ieee-maan.jpg",
    ],
  },
  {
    id: "ai-somalia",
    title: "AI Somalia - 7-Day AI Bootcamp",
    badge: "Participant",
    badgeType: "gold" as const,
    role: "First Place Winner & Organizer",
    description:
      "We have successfully completed the 7-Day AI Bootcamp, a milestone initiative organized by the AI Somalia Community. This bootcamp provided participants with a strong foundation in Artificial Intelligence and Machine Learning, bringing together students and young professionals from over 10 universities in Mogadishu and 8+ additional institutions. The diversity, engagement, and passion shown throughout the program truly reflected the growing strength of Somalia's tech ecosystem. This bootcamp is not just an end, but a beginning. We look forward to seeing how participants apply their knowledge to real-world challenges and continue building the future of AI in Somalia.",
    images: [
      "/ai-somalia.jpg",
      "/ai-somalia-brand.jpg",
      "/ai-me.jpg",
      
    ],
  },
  {
    id: "somnog-8",
    title: "SOMNOG 8",
    badge: "Participant",
    badgeType: "silver" as const,
    role: "Software Development Track Participant",
    description:
      "The SomNOG 8 training program officially kicked off at Jazeera University, with Day One running smoothly across three parallel tracks: Network Infrastructure, Systems and Services, and Software Development. I am honored to be among the 110 selected participants who passed a highly competitive selection process. I am specifically participating in the Software Development track, where the focus is on hands-on learning, skill building, and solving real-world ICT challenges. The training emphasizes practical workshops, collaborative learning, and applied problem-solving, providing a strong foundation in modern software development practices. This experience is a valuable opportunity to strengthen my technical skills and contribute to the growth of Somalia's digital ecosystem.",
    images: [
      "/somnog-8-shahaado-3.jpg",
      "/somnog-8-brand.jpg",
      "/somnog-8-shahaado-2.jpg",
    ],
  },
  {
    id: "hami-skills",
    title: "HamiSkills Internship Program",
    badge: "Internship",
    badgeType: "blue" as const,
    role: "Web Development Intern",
    description:
      "Selected for the HamiSkills Internship Program, a 4-week remote internship focused on web development. The program includes weekly assignments and projects, mentor-led sessions, professional portfolio building, and comprehensive feedback. This structured program provides valuable industry experience, enhances professional skills, and culminates in a verified completion certificate. The position started on December 18, 2025, and emphasizes practical learning and real-world application of web development skills.",
    images: [
      "/aqbalitan-hemis.jpg",
      "/certifiate-hemis.jpg",
      "/recomendation-hemis.jpg",
    ],
  },
  // {
  //   id: "bina-somalia",
  //   title: "Bina Somalia - Youth Empowerment Program",
  //   badge: "Partner",
  //   badgeType: "green" as const,
  //   role: "Web & Odoo Skills Trainer",
  //   description:
  //     "I am currently involved in an ongoing initiative titled 'Empowering Youth with Web and Odoo Skills for the Digital Economy.' We have successfully completed Session One, where participants were introduced to core concepts in web technologies and Odoo, with a strong focus on practical skills and real-world applications. This session highlighted how digital skills can create meaningful pathways to modern career opportunities. Being part of this program allows me to actively contribute to youth empowerment, skill development, and capacity building. The enthusiasm, engagement, and commitment shown so far reflect the strong potential of our youth and the importance of investing in digital education.",
  //   images: [
  //     "/bina-somalia-partnership-meeting.jpg",
  //     "/bina-somalia-project-collaboration.jpg",
  //     "/bina-somalia-team-workshop.jpg",
  //   ],
  // },
]
