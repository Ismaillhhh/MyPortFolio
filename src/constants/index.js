
import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  detection,
  project3,
  // mysql,
  // express,
  // aws,
  // mui,

  // gsap,
  // framer,
  // figma,
  // git,
  html,
  javascript,
  // mongodb,
  // nodejs,
  reactjs,
  // redux,
  // tailwind,
  // threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
} from '../assets'

import screenshot2025 from "../assets/Screenshot 2025-09-29 014747.png";
import superbikeWallpaper from "../assets/WhatsApp Image 2025-09-29 at 02.22.53_a29d3fa0.jpg";


// Import Tekisky separately
import tekisky from "../assets/company/tekisky.png";


export const navLinks = [


  {
    id: "about",
    title: "About",
    
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Ui UX Designer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
 
  
 
 
  

 

 

];

const experiences = [
  {
    title: "Full-Stack Developer",
    company_name: "Tekisky",
    icon: tekisky,
    iconBg: "#383E56",
    date: "Jan 2023 - present",
    points: [
      "Developing and maintaining web applications using MERN technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Huzaif proved me wrong.",
    name: "MD Mustaqeem",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Huzaif does.",
    name: "Abdul Raheman",
    designation: "Ecommerce Business",
    company: "justbuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      "After Huzaif optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "James Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: thirdTestimonial,
  },
];

const projects = [
  {
    name: "Sign Language Detection",
    description:
      "Sign Language Detection is an AI-powered application that uses computer vision to recognize and translate sign language gestures into text or speech in real-time, promoting accessibility for the deaf community.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "opencv",
        color: "white-text-gradient",
      },
      {
        name: "tensorflow",
        color: "pink-text-gradient",
      },
      {
        name: "react",
        color: "green-text-gradient",
      },

    ],
    image: detection,
    source_code_link: "https://github.com/",
  },
  {
    name: "Superbikes Wallpaper Website",
    description:
      "A website dedicated to high-quality wallpapers of superbikes, built with React for a smooth user experience, featuring categories, downloads, and responsive design.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "white-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: superbikeWallpaper,
    source_code_link: "https://github.com/",
  },
  {
    name: "Portfolio Website",
    description:
      "Personal portfolio website built with React, Three.js, and GSAP to showcase skills, projects, and experience as a full-stack developer, featuring interactive 3D elements and responsive design.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "threejs",
        color: "green-text-gradient",
      },
      {
        name: "gsap",
        color: "pink-text-gradient",
      },
      {
        name: "tailwind",
        color: "white-text-gradient",
      },
    ],
    image: screenshot2025,
    source_code_link: "https://github.com/Ismaillhhh",
  },
];

export { services, technologies, experiences, testimonials, projects };
