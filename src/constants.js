// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import sassLogo from "./assets/tech_logo/sass.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import angularLogo from "./assets/tech_logo/angular.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import gsapLogo from "./assets/tech_logo/gsap.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import springbootLogo from "./assets/tech_logo/springboot.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import firebaseLogo from "./assets/tech_logo/firebase.png";
import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import mcLogo from "./assets/tech_logo/mc.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import postgreLogo from "./assets/tech_logo/postgre.png";
import csharpLogo from "./assets/tech_logo/csharp.png";

// Experience Section Logo's
import webverseLogo from "./assets/company_logo/webverse_logo.png";
import agcLogo from "./assets/company_logo/agc_logo.png";
import newtonschoolLogo from "./assets/company_logo/newtonschool_logo.png";

// Education Section Logo's
import ZealLogo from "./assets/education_logo/Zeal_Logo.png";
import SarhadLogo from "./assets/education_logo/Sarhad_Logo.png";
import AmritaLogo from "./assets/education_logo/Amrita_Logo.png";
import VMALogo from "./assets/education_logo/VMA_Logo.png";

// Project Section Logo's
import MusiumLogo from "./assets/work_logo/MusiumLogo.png";
import EventOrgLogo from "./assets/work_logo/EventOrgLogo.png";
import EBookLogo from "./assets/work_logo/EBookLogo.png";
import travelLogo from "./assets/work_logo/travelLogo.png";
import DisneyLogo from "./assets/work_logo/DisneyLogo.png";
import zomatoLogo from "./assets/work_logo/zomatoLogo.png";


export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      // { name: 'SASS', logo: sassLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      // { name: 'Angular', logo: angularLogo },
      // { name: 'Redux', logo: reduxLogo },
      // { name: 'Next JS', logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      // { name: 'GSAP', logo: gsapLogo },
      // { name: 'Material UI', logo: materialuiLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Springboot", logo: springbootLogo },
      // { name: 'Node JS', logo: nodejsLogo },
      // { name: 'Express JS', logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      // { name: 'Firebase', logo: firebaseLogo },
      { name: "PostgreSQL", logo: postgreLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      // { name: 'C', logo: cLogo },
      // { name: 'C++', logo: cppLogo },
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      // { name: 'C-Sharp', logo: csharpLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Compass", logo: mcLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: webverseLogo, // replace with your company logo
    role: "Frontend Developer Intern",
    company: "PI Software & Institute",
    date: "Aug 2023 - Oct 2023",
    desc: "Worked as a Frontend Developer Intern where I developed a customized e-commerce website. Improved inventory management functionality and enhanced customer engagement through responsive UI design.",
    skills: ["HTML", "CSS", "JavaScript", "React JS", "Bootstrap", "PHP"],
  },

  {
    id: 1,
    img: agcLogo, // replace with wallet logo if available
    role: "Full Stack Developer Intern",
    company: "Digital Wallet System",
    date: "2025 - Present",
    desc: "Currently working on a Digital Wallet System using React.js, Spring Boot, and MySQL. Developing features like authentication, wallet management, notifications, transactions, APIs, and responsive user interfaces.",
    skills: [
      "React JS",
      "Spring Boot",
      "Java",
      "MySQL",
      "REST API",
      "Git",
      "GitHub",
      "Bootstrap",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: ZealLogo,
    school: "Zeal Institute, Pune (SPPU)",
    date: "2024 - Present",
    grade: "8.16 CGPA",
    desc: "Currently pursuing Master of Computer Applications (MCA) from Zeal Institute, Pune under SPPU University. Learning advanced concepts in Full Stack Development, Java, Spring Boot, Database Management Systems, and Software Engineering while working on real-world projects.",
    degree: "Master of Computer Applications - MCA",
  },

  {
    id: 1,
    img: SarhadLogo,
    school: "Sarhad College, Pune (SPPU)",
    date: "2021 - 2024",
    grade: "8.39 CGPA",
    desc: "Completed Bachelor of Computer Science (BCS) from Sarhad College, Pune under SPPU University. Built strong foundations in programming, web development, databases, and software development through academic projects and practical learning.",
    degree: "Bachelor of Computer Science - BCS",
  },

  {
    id: 2,
    img: AmritaLogo,
    school: "Amrita Vidyalayam, Baneshwar",
    date: "2020 - 2021",
    grade: "76%",
    desc: "Completed Higher Secondary Certificate (HSC) with focus on Science and Computer-related subjects.",
    degree: "Higher Secondary Certificate (HSC)",
  },

  {
    id: 3,
    img: VMALogo,
    school: "V.M.Athawale High School Malegaon",
    date: "2018 - 2019",
    grade: "69%",
    desc: "Completed Secondary School Certificate (SSC) with a strong academic foundation and interest in computer science and technology.",
    degree: "Secondary School Certificate (SSC)",
  },
];

export const projects = [
  {
    id: 0,
    title: "TheMuseumSpot - Museum Website",
    description:
      "Developed a museum website with a clean and user-friendly interface to showcase museum exhibits and collections. Worked as an individual Full Stack Developer using HTML, CSS, Bootstrap, MySQL, and basic PHP to create responsive pages and manage museum-related data efficiently.",
    image: MusiumLogo,
    tags: ["HTML", "CSS", "Bootstrap", "MySQL", "PHP"],
    github: "https://github.com/AnushkaDhumal1/Musium.git",
    // webapp: "YOUR_LIVE_LINK",
  },
  {
    id: 1,
    title: "SpotlightEvents - Event Organization Website",
    description:
      "Built a dynamic event organization website that allows users to view, register, and manage various events online. Developed as an individual Full Stack Developer using HTML, CSS, JavaScript, Bootstrap, PHP, and MySQL with responsive design and user-friendly functionality.",
    image: EventOrgLogo, // replace with your event project image
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    github: "https://github.com/AnushkaDhumal1/EventOrg.git",
    webapp: "YOUR_LIVE_LINK",
  },
  {
    id: 2,
    title: "BookVibe - Ebook Store",
    description:
      "Created an online ebook store platform for browsing, searching, and ordering ebooks with a user-friendly interface. Developed as an individual Full Stack Developer using HTML, CSS, JavaScript, Java, JSP, Servlet, JDBC, and MySQL.",
    image: EBookLogo, // replace with your ebook project image
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Java",
      "JSP",
      "Servlet",
      "JDBC",
      "MySQL",
    ],
    github: "https://github.com/AnushkaDhumal1/EbookStore.git",
    webapp: "YOUR_LIVE_LINK",
  },
  {
    id: 3,
    title: "Staybnb - Travel & Booking Website",
    description:
      "A simple and responsive travel booking website UI developed using HTML, CSS, Bootstrap, and JavaScript. The website allows users to explore popular travel destinations, trending places, booking packages, traveller stories, and stay options through an attractive and user-friendly interface.",
    image: travelLogo,
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "Responsive Design"],
    github: "https://github.com/AnushkaDhumal1/Travelling.git",
    webapp: "YOUR_LIVE_LINK",
  },
  {
    id: 4,
    title: "Disney+ Hotstar Clone",
    description:
      "A responsive Disney+ Hotstar clone developed using HTML, CSS, JavaScript, and Bootstrap. The project replicates the UI of the Disney+ Hotstar platform, including movie sections, banners, navigation bar, and responsive layouts for a smooth streaming-platform experience.",
    image: DisneyLogo,
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/AnushkaDhumal1/Disnye_Hotstar_Clone.git",
    webapp: "YOUR_LIVE_LINK",
  },
 {
  id: 5,
  title: "Zomato Clone",
  description:
    "A responsive Zomato clone website developed using HTML, CSS, JavaScript, and Bootstrap. The project replicates the modern UI of Zomato, featuring restaurant listings, food categories, search functionality, attractive banners, and responsive design for a seamless food ordering experience.",
  image: zomatoLogo,
  tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  github: "https://github.com/AnushkaDhumal1/ZomatoClone.git",
  webapp: "YOUR_LIVE_LINK",
},
];
