import { BsBricks, BsStack } from 'react-icons/bs';
import { FaRegMessage, FaUsers } from 'react-icons/fa6';
import { GiPocketBow } from 'react-icons/gi';
import { GrProjects, GrUserWorker } from 'react-icons/gr';
import { IoConstructOutline } from 'react-icons/io5';
import { TbBulb } from 'react-icons/tb';
import { TiArrowMoveOutline } from 'react-icons/ti';

export const navLinks = [
  { name: 'Home', href: '/', current: true },
  { name: 'About Us', href: '/about-us', current: false },
  { name: 'Gallery', href: '/gallery', current: false },
  { name: 'Contact Us', href: '/contact-us', current: false },
];

export const servicesLinks = [
  {
    id: crypto.randomUUID(),
    name: 'Aerial & Satellite Mapping',
    href: '/services/aerial-satellite-mapping',
  },
  {
    id: crypto.randomUUID(),
    name: 'Aerial & Lidar Mapping',
    href: '/services/aerial-lidar-mapping',
  },
  {
    id: crypto.randomUUID(),
    name: 'Mobile Mapping',
    href: '/services/mobile-mapping',
  },
  {
    id: crypto.randomUUID(),
    name: 'Laser Scanning and 3D Modelling',
    href: '/services/laser-scanning-and-3d-modelling',
  },

  {
    id: crypto.randomUUID(),
    name: 'PLS (Power Line System)',
    href: '/services/pls-power-line-system',
  },
  // {
  //   id: crypto.randomUUID(),
  //   name: "Ortho Photo",
  //   href: "/services/ortho-photo",
  // },
  // {
  //   id: crypto.randomUUID(),
  //   name: "BIM Modelling",
  //   href: "/services/bim-modelling",
  // },
  {
    id: crypto.randomUUID(),
    name: 'UAV Services',
    href: '/services/uav-services',
  },
];

export const heroCarouselImages = [
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1576767798470-53d52f75d921?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/three-construction-workers-sitting-on-concrete-at-construction-site-discussing-building-plans.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1578589385589-c94a956e2450?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/roofing-construction-job.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1576768110388-c2cc54e9de4b?q=80&w=1786&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/construction-concept-of-engineer-and-architect-working-at-construction-site.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1576768199566-8e894301ede5?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/three-construction-workers-sitting-on-concrete-at-construction-site-discussing-building-plans.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1578589303030-841b2dd7d249?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/roofing-construction-job.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1576767798376-c6c5221cd9ec?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/construction-concept-of-engineer-and-architect-working-at-construction-site.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1576767798376-c6c5221cd9ec?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/three-construction-workers-sitting-on-concrete-at-construction-site-discussing-building-plans.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1576767798376-c6c5221cd9ec?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/roofing-construction-job.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.unsplash.com/photo-1576767798376-c6c5221cd9ec?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image1:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/construction-concept-of-engineer-and-architect-working-at-construction-site.jpg',
  },
];

export const heroCarousels = [
  {
    id: crypto.randomUUID(),
    heading: 'WELCOME TO SKYVIEWGEOSOLUTION',
    subHeading: 'Innovative LiDAR Solutions for Every Industry.',
    description:
      'LiDAR technology is revolutionizing the way we collect and analyze data. Our team of experts is dedicated to providing the highest quality LiDAR solutions for every industry. From agriculture to construction, we have the tools and expertise to help you succeed. Contact us today to learn more about our LiDAR services and how we can help you achieve your goals.',
    href: '/aerial-lidar-mapping',
    image: '/hero-carousel-1.jpg',
  },
  {
    id: crypto.randomUUID(),
    heading: 'WELCOME TO SKYVIEWGEOSOLUTION',
    subHeading: 'High-Resolution Aerial Surveys.',
    description:
      'At SkyView GeoSolutions, we specialize in high-resolution aerial surveys for a wide range of industries. Our team of experts uses the latest technology to capture detailed images and data that can be used for a variety of applications. Whether you need aerial surveys for mapping, construction, or environmental monitoring, we have the tools and expertise to help you succeed. Contact us today to learn more about our aerial survey services and how we can help you achieve your goals.',
    href: '/aerial-satellite-mapping',
    image: '/hero-carousel-2.jpg',
  },
  {
    id: crypto.randomUUID(),
    heading: 'WELCOME TO SKYVIEWGEOSOLUTION',
    subHeading: 'Next-Gen Geospatial Intelligence.',
    description:
      'Geospatial intelligence is a critical tool for a wide range of industries, from agriculture to defense. At SkyView GeoSolutions, we specialize in providing next-gen geospatial intelligence solutions that help our clients make informed decisions and achieve their goals. Our team of experts uses the latest technology to collect and analyze data, providing you with the insights you need to succeed. Contact us today to learn more about our geospatial intelligence services and how we can help you achieve your goals.',
    href: '/aerial-satellite-mapping',
    image: '/hero-carousel-3.jpg',
  },
  {
    id: crypto.randomUUID(),
    heading: 'WELCOME TO SKYVIEWGEOSOLUTION',
    subHeading: 'Navigate the Future with Mobile Mapping',
    description:
      'Mobile mapping is revolutionizing the way we collect and analyze data. At SkyView GeoSolutions, we specialize in providing high-quality mobile mapping solutions for a wide range of industries. Our team of experts uses the latest technology to collect detailed data that can be used for a variety of applications. Whether you need mobile mapping for transportation planning, asset management, or environmental monitoring, we have the tools and expertise to help you succeed. Contact us today to learn more about our mobile mapping services and how we can help you achieve your goals.',
    href: '/mobile-mapping',
    image: '/hero-carousel-4.jpg',
  },
  {
    id: crypto.randomUUID(),
    heading: 'WELCOME TO SKYVIEWGEOSOLUTION',
    subHeading: 'Enhance Accuracy with Laser Scanning',
    description:
      'Laser scanning is revolutionizing the way we collect and analyze data. At SkyView GeoSolutions, we specialize in providing high-quality laser scanning solutions for a wide range of industries. Our team of experts uses the latest technology to capture detailed data that can be used for a variety of applications. Whether you need laser scanning for construction, engineering, or environmental monitoring, we have the tools and expertise to help you succeed. Contact us today to learn more about our laser scanning services and how we can help you achieve your goals.',
    href: '/laser-scanning-and-3d-modelling',
    image: '/hero-carousel-5.jpg',
  },
  {
    id: crypto.randomUUID(),
    heading: 'WELCOME TO SKYVIEWGEOSOLUTION',
    subHeading: 'Transforming Connectivity: Power Line Innovations',
    description:
      'At SkyView GeoSolutions, we specialize in providing innovative solutions for the power line industry. Our team of experts uses the latest technology to collect detailed data that can be used for a variety of applications. Whether you need power line inspections, vegetation management, or asset monitoring, we have the tools and expertise to help you succeed. Contact us today to learn more about our power line solutions and how we can help you achieve your goals.',
    href: '/pls-power-line-system',
    image: '/hero-carousel-6.jpg',
  },
];

export const clientLogos = [
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/1.png',
  },
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/2.png',
  },
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/5.png',
  },
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/6.png',
  },
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/3.png',
  },
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/4.png',
  },
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/7.png',
  },
  {
    id: crypto.randomUUID(),
    logo: 'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/8.png',
  },
];

export const ourServices = [
  {
    id: crypto.randomUUID(),
    title: 'Consultation',
    description:
      'SkySkyView Geo Solutions offers cutting-edge geospatial analysis to enhance decision-making across various sectors. Our expertise ensures accurate, reliable data for optimizing land use and resource management.',
    icon: FaRegMessage,
  },
  {
    id: crypto.randomUUID(),
    title: 'Building',
    description:
      'Precision-engineered facility equipped with state-of-the-art technology for accurate geospatial data collection and analysis. Designed to support comprehensive surveying, mapping, and remote sensing operations, ensuring high-quality results for diverse projects.',
    icon: IoConstructOutline,
  },
  {
    id: crypto.randomUUID(),
    title: 'Renovations',
    description:
      'Skyview Geosolutions recently underwent a comprehensive renovation, enhancing both functionality and aesthetics. Upgrades include modernized office spaces, state-of-the-art equipment installations, and improved workflow layouts. The renovations aim to boost efficiency, foster innovation, and provide a more comfortable environment for employees and clients.',
    icon: BsBricks,
  },
  {
    id: crypto.randomUUID(),
    title: 'Interior',
    description:
      'Modern, sleek design with state-of-the-art technology. Open workspaces enhance collaboration, while private offices offer quiet focus areas. Natural light floods the space through large windows, creating an inviting atmosphere. Stylish furnishings and minimalist decor reflect innovation and professionalism.',
    icon: TiArrowMoveOutline,
  },
];

export const ourValues = [
  {
    id: crypto.randomUUID(),
    title: 'Vision',
    description:
      'We are committed to providing the best services to our clients and partners.',
    icon: TbBulb,
  },
  {
    id: crypto.randomUUID(),
    title: 'Mission',
    description:
      'We strive to deliver high-quality work and ensure customer satisfaction.',
    icon: GiPocketBow,
  },
  {
    id: crypto.randomUUID(),
    title: 'Motto',
    description:
      'We believe in excellence and are dedicated to providing the best services to our clients.',
    icon: BsStack,
  },
];

export const aboutStats = [
  {
    id: crypto.randomUUID(),
    title: 'Happy Clients',
    count: 14721,
    icon: FaUsers,
  },
  {
    id: crypto.randomUUID(),
    title: 'Projects Done',
    count: 15771,
    icon: GrProjects,
  },
  {
    id: crypto.randomUUID(),
    title: 'Professional Worker',
    count: 714,
    icon: GrUserWorker,
  },
];

export const featureProjects = [
  {
    id: crypto.randomUUID(),
    title: 'Project 4',
    category: 'Architecture',
    image:
      'https://images.unsplash.com/photo-1578589303256-5675a36857c8?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/walt-disney-concert-hall-in-usa-e1629117709162.jpg',
    image2: '/project1.jpg',
    heading: 'Aerial & Satellite Mapping',
    description:
      'We provide high-quality aerial & satellite mapping services for all types of projects. Our team of experts uses the latest technology to deliver accurate and detailed maps that meet your specific needs. Whether you need mapping for construction, agriculture, or any other industry, we can help. Contact us today to learn more about our services and how we can help you with your project.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Project 2',
    category: 'Architecture',
    image:
      'https://images.unsplash.com/photo-1576158114131-f211996e9137?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/businesswoman-walking-outside-public-transportation-station-businesswoman-traveler-with-suitcase-e1629117634757.jpg',
    image2: '/project2.jpg',
    heading: 'Aerial & LiDAR Mapping',
    description:
      'LiDAR (Light Detection and Ranging) is a revolutionary aerial laser scanning technology that enables height data from the land to be captured quicker, accurately and cost-effectively.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Project 3',
    category: 'Architecture',
    image:
      'https://images.unsplash.com/photo-1576158129961-d4543d5d40ec?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/modern-urban-architecture-e1629117860430.jpg',
    image2: '/project3.jpg',
    heading: 'Mobile Mapping',
    description:
      'Mobile mapping is an innovative mapping system, using vehicle-mounted LiDAR sensors, cameras and position/navigation to collect survey quality point data.',
  },

  {
    id: crypto.randomUUID(),
    title: 'Project 1',
    category: 'Architecture',
    image:
      'https://images.unsplash.com/photo-1578309756213-4ae60733ad6f?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/donau-city-office-buildings-in-vienna-austria-e1629117569523.jpg',
    image2: '/project4.jpg',
    heading: 'Laser Scanning & 3D Modelling',
    description:
      '3D Laser Scanning combines controlled steering of laser beams with a laser rangefinder. By taking a distance measurement in every direction the scanner rapidly captures the surface shape of objects, buildings and landscapes.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Project 6',
    category: 'Architecture',
    image:
      'https://images.unsplash.com/photo-1579818276426-2f2bca600658?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/modern-glass-building-e1629117763385.jpg',
    image2: '/project5.png',
    heading: 'PLS (Power Line System)',
    description:
      'Power Line System (PLS-CADD) is a software for the structural and electrical modeling of overhead power lines. It performs structural analysis of the line route, and the design of the structures and foundations. The software is used by power line engineers and designers to optimize the design of new power lines and to retrofit existing ones.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Project 5',
    category: 'Architecture',
    image:
      'https://images.unsplash.com/photo-1578589318250-729f1a53b9b9?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt:
      'https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/abstract-exterior-of-a-university-sports-club-e1629117733858.jpg',
    image2: '/project6.jpg',
    heading: 'UAV Services',
    description:
      'UAV images are used to generate high-quality DTM, DSM, contour, volumetric calculation and 3D modelling through drone surveying.',
  },
];

export const testimonials = [
  {
    id: crypto.randomUUID(),
    name: 'John Doe',
    title: 'Project Manager',
    message:
      'Skyview Geo Solution Services provided exceptional service and expertise. Their team was professional and delivered beyond our expectations.',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Jane Smith',
    title: 'Senior Engineer',
    message:
      'The accuracy and detail in the geospatial data provided by Skyview were outstanding. It greatly improved our project outcomes.',
    image: 'https://randomuser.me/api/portraits/women/75.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Alice Johnson',
    title: 'GIS Specialist',
    message:
      'Working with Skyview was a game changer for our GIS projects. Their data is top-notch and their support is unparalleled.',
    image: 'https://randomuser.me/api/portraits/women/71.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Michael Brown',
    title: 'Survey Coordinator',
    message:
      "Skyview's geospatial services are reliable and highly accurate. They are our go-to partner for all surveying needs.",
    image: 'https://randomuser.me/api/portraits/women/69.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Emily Davis',
    title: 'Construction Manager',
    message:
      'The team at Skyview Geo Solution Services is knowledgeable and responsive. Their data helped us complete our project on time.',
    image: 'https://randomuser.me/api/portraits/women/79.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'David Wilson',
    title: 'Urban Planner',
    message:
      "Skyview's geospatial data and analysis were crucial in the planning phase of our urban development project.",
    image: 'https://randomuser.me/api/portraits/men/52.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Sophia Martinez',
    title: 'Environmental Consultant',
    message:
      "The precision and clarity of Skyview's data significantly enhanced our environmental impact assessments.",
    image: 'https://randomuser.me/api/portraits/women/85.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Liam Garcia',
    title: 'Real Estate Developer',
    message:
      'Skyview Geo Solution Services provided invaluable insights that helped us make informed decisions in our real estate projects.',
    image: 'https://randomuser.me/api/portraits/men/65.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Olivia Anderson',
    title: 'Hydrologist',
    message:
      'Their hydrological data was incredibly detailed and accurate, which was critical for our water management studies.',
    image: 'https://randomuser.me/api/portraits/women/52.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Ethan Thomas',
    title: 'Transport Engineer',
    message:
      'The geospatial solutions provided by Skyview were essential for optimizing our transportation planning.',
    image: 'https://randomuser.me/api/portraits/men/42.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Ava Lee',
    title: 'Geologist',
    message:
      "Skyview's geospatial data was critical in our geological surveys, providing us with precise and actionable information.",
    image: 'https://randomuser.me/api/portraits/women/84.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Noah King',
    title: 'Cartographer',
    message:
      'Their mapping services are exceptional. Skyview Geo Solution Services has set a new standard in the industry.',
    image: 'https://randomuser.me/api/portraits/men/86.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Mia Perez',
    title: 'Civil Engineer',
    message:
      'The data accuracy and customer support from Skyview are outstanding. They are an integral part of our civil engineering projects.',
    image: 'https://randomuser.me/api/portraits/women/46.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Lucas Scott',
    title: 'Agricultural Scientist',
    message:
      "Skyview's geospatial data played a key role in our agricultural research, providing us with precise and useful information.",
    image: 'https://randomuser.me/api/portraits/men/48.jpg',
  },
  {
    id: crypto.randomUUID(),
    name: 'Charlotte Green',
    title: 'Marine Biologist',
    message:
      'The detailed marine geospatial data from Skyview significantly improved the accuracy of our marine habitat studies.',
    image: 'https://randomuser.me/api/portraits/women/41.jpg',
  },
];

export const footerLinks = [
  {
    id: crypto.randomUUID(),
    name: 'Aerial & Satellite Mapping',
    link: '/services/aerial-satellite-mapping',
  },
  {
    id: crypto.randomUUID(),
    name: 'Aerial LiDAR Mapping',
    link: '/services/aerial-lidar-mapping',
  },
  {
    id: crypto.randomUUID(),
    name: 'Mobile Mapping',
    link: '/services/mobile-mapping',
  },
  {
    id: crypto.randomUUID(),
    name: 'Laser Scanning & 3D Modelling',
    link: '/services/laser-scanning-and-3d-modelling',
  },

  {
    id: crypto.randomUUID(),
    name: 'PLS (Power Line System)',
    link: '/services/pls-power-line-system',
  },
  // {
  //   id: crypto.randomUUID(),
  //   name: "Ortho Photo",
  //   link: "/services/ortho-photo",
  // },
  // {
  //   id: crypto.randomUUID(),
  //   name: "BIM Modelling",
  //   link: "/services/bim-modelling",
  // },
  {
    id: crypto.randomUUID(),
    name: 'UAV Services',
    link: '/services/uav-services',
  },
];

export const aerialSateliteMappingLists = [
  {
    id: crypto.randomUUID(),
    title: 'Aerial Mapping',
    description:
      'We provide high-quality aerial mapping services for all types of projects. Our team of experts uses the latest technology to deliver accurate and detailed maps that meet your specific needs.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Satellite Mapping',
    description:
      'We offer satellite mapping services that provide detailed and accurate maps for a wide range of projects. Our team of experts uses the latest technology to deliver high-quality maps that meet your specific needs.',
  },
  {
    id: crypto.randomUUID(),
    title: '3D Mapping',
    description:
      'We provide 3D mapping services that allow you to create detailed and accurate maps of your project area. Our team of experts uses the latest technology to deliver high-quality maps that meet your specific needs.',
  },
  {
    id: crypto.randomUUID(),
    title: 'GIS Mapping',
    description:
      'We offer GIS mapping services that provide detailed and accurate maps for a wide range of projects. Our team of experts uses the latest technology to deliver high-quality maps that meet your specific needs.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Orthophoto Mapping',
    description:
      'We provide orthophoto mapping services that allow you to create detailed and accurate maps of your project area. Our team of experts uses the latest technology to deliver high-quality maps that meet your specific needs.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Topographic Mapping',
    description:
      'We offer topographic mapping services that provide detailed and accurate maps for a wide range of projects. Our team of experts uses the latest technology to deliver high-quality maps that meet your specific needs.',
  },
];

export const aerialSateliteMappingSlides = [
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/pho4.jpg',
  },
];

export const threeDModelingLists = [
  {
    id: crypto.randomUUID(),
    title: '2D & 3D As-built documentation',
    description:
      'We provide 2D & 3D As-built documentation for construction projects.',
  },
  {
    id: crypto.randomUUID(),
    title: '3D Modeling Services',
    description:
      'We offer 3D modeling services for a wide range of industries and applications.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Clash Detections',
    description:
      'Our team can help you identify and resolve clashes in your 3D models.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Aid in inspections',
    description:
      'We can help you with inspections by providing detailed 3D models of your assets.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Deformation analysis',
    description:
      'We can help you analyze deformations in your structures using 3D models.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Tank Calibrations',
    description:
      'We provide tank calibration services using 3D models for accurate measurements.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Volume Calculations',
    description:
      'We offer volume calculation services using 3D models for accurate measurements.',
  },
];

export const threeDModelingSlides = [
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://www.sintechs.com/wp-content/uploads/2022/11/3d-model.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://www.sintechs.com/wp-content/uploads/2022/11/3d-model.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://www.sintechs.com/wp-content/uploads/2022/11/3d-model.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://www.sintechs.com/wp-content/uploads/2022/11/3d-model.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://www.sintechs.com/wp-content/uploads/2022/11/3d-model.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://vmapstech.com/wp-content/uploads/2020/06/City-Model2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://www.sintechs.com/wp-content/uploads/2022/11/3d-model.jpg',
  },
];

export const aerialLiderMappingLists = [
  {
    id: crypto.randomUUID(),
    title: 'DTM & DEM Extractions – Ground & Topographical classifications',
  },
  {
    id: crypto.randomUUID(),
    title: 'Power Line feature coding and catenary stringing',
  },
  {
    id: crypto.randomUUID(),
    title: 'Feature Extractions –Building, Moving features,Vegetation, etc.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Contour generation',
  },
  {
    id: crypto.randomUUID(),
    title: 'Orthophoto generation using Terraphoto application',
  },
  {
    id: crypto.randomUUID(),
    title: 'Advance classification',
  },
  {
    id: crypto.randomUUID(),
    title: 'Power line classification',
  },
  {
    id: crypto.randomUUID(),
    title: 'DTM, DSM and Hydro flattening',
  },
];

export const aerialLiderMappingSlides = [
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/12/lidar3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/LIDAR1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar1.0.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/12/lidar2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/12/lidar3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/LIDAR1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar1.0.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/12/lidar2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/12/lidar3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/LIDAR1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar1.0.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/12/lidar2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/lidar2.jpg',
  },
];

export const laserScanninglists = [
  {
    id: crypto.randomUUID(),
    title: 'BIM modelling (LOD100 to LOD500)',
  },
  {
    id: crypto.randomUUID(),
    title: '3D Model From 2D Drawings',
  },
  {
    id: crypto.randomUUID(),
    title: '2D/3D Plant Extraction & 2D Elevation',
  },
  {
    id: crypto.randomUUID(),
    title: 'MEP, HVAC, Architecture, Structure',
  },
  {
    id: crypto.randomUUID(),
    title: 'Design & Drafting Service',
  },
  {
    id: crypto.randomUUID(),
    title: '3D Modelling& Design',
  },
  {
    id: crypto.randomUUID(),
    title: 'Oil Plant Modelling',
  },
];

export const laserScanningslides = [
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-e.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-b.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-d.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/LaserScan-a.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-c.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-e.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-b.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-d.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/LaserScan-a.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-c.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-e.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-b.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-d.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/LaserScan-a.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-c.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-e.jpg',
  },
];

export const mobileMappingLists = [
  {
    id: crypto.randomUUID(),
    title: '2D & 3D Mapping',
  },
  {
    id: crypto.randomUUID(),
    title: 'Railway corridor 3D Modelling',
  },
  {
    id: crypto.randomUUID(),
    title: 'Substation 3D Modelling',
  },
  {
    id: crypto.randomUUID(),
    title: 'Contour & Tin Generation',
  },
  {
    id: crypto.randomUUID(),
    title: 'Bridge Modelling',
  },
  {
    id: crypto.randomUUID(),
    title: 'Quarry modelling',
  },
];

export const mobileMappingSlides = [
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/Mobile-Mapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/MM2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping-a.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/MM5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/Mobile-Mapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/Mobile-Mapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/MM1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/MM2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping-a.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/MM5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/Mobile-Mapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/Mobile-Mapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/12/mobilemapping2.jpg',
  },
];

export const powerLineSystemLists = [
  {
    id: crypto.randomUUID(),
    title: '3D Engineering Model',
  },
  {
    id: crypto.randomUUID(),
    title: 'Terrain Model',
  },
  {
    id: crypto.randomUUID(),
    title: 'Engineering Standards & Calculations',
  },
  {
    id: crypto.randomUUID(),
    title: 'Advanced Sag-Tension',
  },
  {
    id: crypto.randomUUID(),
    title: 'Structure Modeling',
  },
  {
    id: crypto.randomUUID(),
    title: 'Material Subsystem',
  },
];

export const powerLineSystemSlides = [
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959878444-5A8WIUPCQX3OALGGSFHK/1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959877761-YZPX9NTH8NMQWM4Q4YHV/2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959878981-4K91CE52SB4TGNRCA11C/3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959880409-85BYU4S8KHSTAMWPQW4Q/4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959924538-35W9CI95FSNBPIO41NS6/5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959929175-UFRQ8VPGZHSB9CYIVOYE/6.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959933154-K16FQW97WM6294XT5QV4/8.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539187809746-OR1QK6YCM91M9XS5BQR6/advanced-sag-tension.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539960004547-RWZNN4FWCL6UBUKYBGPR/9.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539960004675-ZZFLBBHY0494Q02X4X89/10.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959878444-5A8WIUPCQX3OALGGSFHK/1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959877761-YZPX9NTH8NMQWM4Q4YHV/2.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959878981-4K91CE52SB4TGNRCA11C/3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959880409-85BYU4S8KHSTAMWPQW4Q/4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959924538-35W9CI95FSNBPIO41NS6/5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959929175-UFRQ8VPGZHSB9CYIVOYE/6.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539959933154-K16FQW97WM6294XT5QV4/8.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539187809746-OR1QK6YCM91M9XS5BQR6/advanced-sag-tension.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539960004547-RWZNN4FWCL6UBUKYBGPR/9.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://images.squarespace-cdn.com/content/v1/5bbbb0c334c4e2de3151f686/1539960004675-ZZFLBBHY0494Q02X4X89/10.jpg',
  },
];

export const uavServicesLists = [
  {
    id: crypto.randomUUID(),
    title: 'Drone Survey',
  },
  {
    id: crypto.randomUUID(),
    title: 'Aerial triangulation',
  },
  {
    id: crypto.randomUUID(),
    title: 'Orthomosaic',
  },
  {
    id: crypto.randomUUID(),
    title: 'DEM Generation',
  },
  {
    id: crypto.randomUUID(),
    title: 'DTM Generation',
  },
  {
    id: crypto.randomUUID(),
    title: 'DSM Generation',
  },
  {
    id: crypto.randomUUID(),
    title: 'Contour generation',
  },
  {
    id: crypto.randomUUID(),
    title: 'UAV to photogrammetry',
  },
];

export const uavServicesSlides = [
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV3.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV4.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV5.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV-Services1-1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image:
      'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV-Services1-1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV1.jpg',
  },
  {
    id: crypto.randomUUID(),
    image: 'https://astrogeoservice.com/wp-content/uploads/2021/11/UAV2.jpg',
  },
];
