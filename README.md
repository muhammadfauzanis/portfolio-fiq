# Personal Portfolio Website

A modern, fully responsive personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, dark mode toggle, and optimized performance.

## 🚀 Features

- **Responsive Design**: Fully responsive across all devices
- **Dark Mode**: Toggle between light and dark themes with localStorage persistence
- **Smooth Animations**: Framer Motion animations with scroll-triggered effects
- **SEO Optimized**: Complete meta tags, Open Graph, and Twitter cards
- **Performance Optimized**: Next.js Image optimization and lazy loading
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean, professional design with Tailwind CSS

## 📋 Sections

1. **Hero**: Profile photo, name, role, and contact buttons
2. **About**: Personal bio and introduction
3. **Experience**: Timeline of work experience and education
4. **Projects**: Showcase of projects with images and tech stacks
5. **Skills**: Grid of technical skills with icons
6. **Contact**: Social media links and contact information

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Radix UI primitives
- **Font**: Inter (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd portfolio-website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## ✏️ Customization

### Personal Information

Edit the data arrays in `app/page.tsx`:

\`\`\`typescript
// Update experiences
const experiences: Experience[] = [
  {
    title: "Your Job Title",
    company: "Company Name",
    period: "Start Date - End Date",
    description: "Job description...",
    current: true // for current position
  }
]

// Update projects
const projects: Project[] = [
  {
    title: "Project Name",
    description: "Project description...",
    image: "/path-to-image.jpg",
    technologies: ["Tech1", "Tech2"],
    liveUrl: "https://project-url.com",
    period: "Project Period"
  }
]

// Update skills
const skills: Skill[] = [
  { name: "Skill Name", icon: "🔥" }
]
\`\`\`

### Images

Replace placeholder images:
- Profile photo: Update the `src` in the Hero section
- Project images: Add your project screenshots to `/public` folder

### Styling

- **Colors**: Modify Tailwind classes throughout the components
- **Fonts**: Change the font in `app/layout.tsx`
- **Animations**: Adjust Framer Motion settings in component props

### SEO & Metadata

Update metadata in `app/layout.tsx`:

\`\`\`typescript
export const metadata: Metadata = {
  title: 'Your Name - Your Title',
  description: 'Your description...',
  // ... other metadata
}
\`\`\`

## 📱 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

Build the application:
\`\`\`bash
npm run build
\`\`\`

The `out` folder contains the static files ready for deployment.

## 🎨 Design System

- **Primary Color**: Blue (#2563eb)
- **Background**: White/Gray-900 (dark mode)
- **Text**: Gray-900/White (dark mode)
- **Accent**: Gray-50/Gray-800 (dark mode)
- **Font**: Inter
- **Spacing**: Consistent 4px grid system

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out!
