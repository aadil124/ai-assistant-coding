'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { MdAccountBalance, MdSportsEsports, MdWork } from 'react-icons/md';
import SectionHeader from '@/components/SectionHeader';
import Timeline, { TimelineItemData } from '@/components/Timeline';

export default function Experience() {
  const experienceItems: TimelineItemData[] = [
    {
      title: 'Full Stack Developer',
      company: 'NeoSoft Pvt. Ltd.',
      location: 'Navi Mumbai, India',
      period: 'Sep 2025 – Present',
      link: 'https://www.neosofttech.com',
      icon: <MdAccountBalance size={16} />,
      description: [
        'Public Sector Bank – HRMS Portal: Developed enterprise HRMS modules for Appraisal, Promotion, Talent Management, Reward & Recognition, and People Survey workflows with reusable UI, dynamic forms, pagination, filtering, and REST APIs.',
        'Loan Application / Credit Operating System: Contributing to a multi-role lending platform (borrower, credit officer, tenant admin, platform admin) using React.js, TypeScript, Redux Toolkit, React Router, Material UI, Ant Design, and Vite.',
        'Naveo – US Dealer Portal: Built responsive dealer management screens translating Figma designs into reusable React components and integrated REST APIs for authentication, login, and password recovery with full loading and error handling.',
      ],
      skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux Toolkit', 'React Router', 'Material UI', 'Ant Design', 'Bootstrap', 'Axios', 'Recharts', 'Vite', 'Figma'],
    },
    {
      title: 'Frontend Developer',
      company: 'HKB Development Pvt. Ltd.',
      location: 'Navi Mumbai, India',
      period: 'Mar 2024 – Mar 2025',
      icon: <MdSportsEsports size={16} />,
      description: [
        'Designed and developed responsive web and mobile interfaces for White Label 2.0 (HorasBet Gaming Platform) supporting more than 4,000 games.',
        'Built Admin and Master Admin dashboards and integrated backend APIs with frontend modules.',
        'Improved application performance by approximately 30% through code-level optimization and resolved 20+ production issues across UI and API integration.',
        'Delivered UI/UX improvements that contributed to a 15% increase in user engagement.',
      ],
      skills: ['React.js', 'Redux', 'Redux Saga', 'Bootstrap', 'Axios', 'JavaScript'],
    },
    {
      title: 'MERN Stack Developer',
      company: 'Wow InfoBiz Pvt. Ltd.',
      location: 'Thane, Mumbai, India',
      period: 'Dec 2021 – Mar 2024',
      icon: <MdWork size={16} />,
      description: [
        'Edjobster – Job Portal: Built and shipped a full-stack job portal supporting candidate, recruiter, and administrator workflows with authentication flows, protected routes, dynamic routing, and role-based access control.',
        'Improved application performance by approximately 30% using lazy loading, memoization, and code optimization.',
        'Enterprise Healthcare Platform: Designed MongoDB schemas and developed Node.js/Express.js REST API functionality with JWT authentication, tested with Postman and integrated with React.js.',
        'Private Sector Bank – Client Admin Panel: Developed reusable data tables with sorting, filtering, and pagination using React Table for the bank\'s client admin dashboard.',
      ],
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Redux', 'Axios', 'JWT', 'React Table', 'Postman'],
    },
  ];

  return (
    <Box id="experience" sx={{ py: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          label="Career"
          title="Work Experience"
          subtitle="A history of building scalable solutions, banking modules, and high-performance applications."
        />
        <Timeline items={experienceItems} />
      </Container>
    </Box>
  );
}
