import React from 'react';
import {
  FaGoogle,
  FaMoneyBillWave,
  FaChartLine,
  FaProjectDiagram,
  FaBalanceScale,
  FaBriefcase,
} from 'react-icons/fa';
import { SiGoogleads } from 'react-icons/si';
import { RiBankFill, RiLineChartFill, RiFileExcel2Line } from 'react-icons/ri';
import { MdOutlineAccountBalance } from 'react-icons/md';

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  current?: boolean;
}

export interface Certificate {
  title: string;
  description: string;
  image: string;
  skills: string[];
  credentialUrl?: string;
  issuer: string;
  date: string;
}

// Ubah tipe 'icon' untuk menerima komponen React
export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const experiences: Experience[] = [
  {
    title: 'PIC (Person In Charge)',
    company: 'SenyumAsa Volunteer (Bandung & Jakarta)',
    period: 'Present',
    description:
      'Led the planning and execution of project activities, ensuring all processes were completed on schedule and in line with established success indicators. Managed cross-team coordination and maintained strategic communication with external partners to support smooth project operations. Compiled and analyzed activity data to produce evaluative reports and support data-driven decision-making.',
    current: true,
  },
  {
    title: 'Administrative Selection Committee Team',
    company: 'Dinas Pendidikan Provinsi Jawa Barat Internship',
    period: '2023',
    description:
      'Verified the completeness of application documents, including academic transcripts, recommendation letters, and cover letters. Ensured that the administrative selection process adhered to established ethics and policies. Collaborated closely with the scholarship selection team to validate necessary information.',
  },
  {
    title: 'Public Relations & finance Management',
    company:
      'Jabar Future Leaders Scholarship Internship JFLS EXPO 2022 & 2023',
    period: '2022 - 2023',
    description:
      'Managed consistent public communication and developed strategies to enhance program visibility. Built a positive image of the scholarship program through effective interaction and communication. Prepared event budgets and planned event agendas aligned with program objectives.',
  },
  {
    title: 'Administration and Legal Business Desk',
    company: 'Bank Jabar Banten Syariah Head Office',
    period: '2022',
    description:
      'Assisted in digitizing and archiving important legal and financing documents. Supported the financing team by analyzing client eligibility for Sharia-compliant financing. Helped evaluate the performance of over 70 notaries affiliated with the bank.',
  },
];

export const certificates: Certificate[] = [
  {
    title: 'Microsoft Office Specialist (Excel)',
    description:
      'Earned international certification by demonstrating advanced proficiency in Microsoft Excel, including data management, data analysis, and complex formula creation. Selected among hundreds of candidates for the advanced Microsoft Office Specialist (Excel) qualification.',
    image: '/excel.jpeg',
    skills: ['Microsoft Excel', 'Data Analysis', 'Data Management'],
    issuer: 'Certiport',
    date: '2022',
    credentialUrl: '#',
  },
  {
    title: 'ICT Training – Microsoft Office Specialist (Excel)',
    description:
      'Successfully completed intensive training in Microsoft Excel, covering data processing, financial modeling, and reporting automation. Achieved a final score of 960 out of 1000, reflecting a advance level of competence and attention to detail.',
    image: '/Sertifikat ICT.jpeg',
    skills: ['Microsoft Excel', 'Financial Modeling', 'Reporting Automation'],
    issuer: 'PTIPD UIN Sunan Gunung Djati Bandung & PT. Quadra Luminari',
    date: 'Nov 2022',
  },
  {
    title: 'Google Ads Optimization and Remarketing Techniques',
    description:
      'Acquired skills in designing comprehensive advertising plans and developing creative strategies for digital campaigns. Gained expertise in preparing digital content and conducting marketing effectiveness measurements to optimize campaign performance.',
    image: '/google ads.jpeg',
    skills: ['Google Ads', 'Digital Marketing', 'Campaign Optimization'],
    issuer: 'GIMB Foundation (Karier.mu)',
    date: '2023',
  },
  {
    title: 'Creating Google Ads and Remarketing Strategy',
    description:
      'Developed digital advertising optimization strategies and creative concepts to enhance brand visibility. Executed brand promotion activities and analyzed campaign results to measure marketing success.',
    image: '/Membuat iklan.jpeg',
    skills: ['Google Ads', 'Remarketing', 'Brand Promotion'],
    issuer: 'GIMB Foundation (Karier.mu)',
    date: '2023',
  },
];

// Ganti semua emoji dengan komponen ikon dari react-icons
export const skills: Skill[] = [
  { name: 'Google Workspace', icon: FaGoogle },
  { name: 'Microsoft Excel', icon: RiFileExcel2Line },
  { name: 'Google Ads', icon: SiGoogleads },
  { name: 'Financial Analysis', icon: FaChartLine },
  { name: 'Digital Marketing', icon: FaMoneyBillWave },
  { name: 'Project Management', icon: FaProjectDiagram },
  { name: 'Data Analysis', icon: RiLineChartFill },
  { name: 'ACCURATE', icon: MdOutlineAccountBalance },
  { name: 'Economic Analysis', icon: FaBalanceScale },
  { name: 'Banking & Finance', icon: RiBankFill },
  { name: 'Sharia Finance', icon: RiBankFill }, // Anda bisa mencari ikon yang lebih spesifik jika perlu
  { name: 'Business Management', icon: FaBriefcase },
];
