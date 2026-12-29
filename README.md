# My Portfolio

A personal portfolio website by **Fernandev (Fernando B Sebastião)**, built to showcase my background, technical skills, learning journey, and software development projects.

The repository contains the Next.js application, technical documentation, and learning records related to the development process.

## Project Overview

This portfolio represents my journey as a technology student and software developer. It was developed to establish my professional presence, present projects I have worked on, and document my progress in software development.

The application provides an overview of my background, technical skills, learning experience, and selected projects through a responsive and interactive interface.

## Live Demo

[View Live Portfolio](https://fernandev.vercel.app/)

## Features

- **Personal Introduction:** Overview of my professional profile and background.
- **About Me:** Information about my interests and development journey.
- **Learning Timeline:** A chronological presentation of my learning experience.
- **Technical Skills:** Technologies and tools organized by category.
- **Project Showcase:** Selected projects with descriptions, technologies, and additional details.
- **Project Details:** Interactive modal displaying project information, features, and relevant links.
- **Contact Section:** A dedicated section with contact information and a contact form interface.
- **Animations:** Interface animations and scroll-based visual effects.
- **Responsive Design:** Layout adapted to different screen sizes.

## Tech Stack

The project is built using the following technologies and tools:

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application structure |
| React 19 | User interface development |
| TypeScript 5 | Static typing |
| Tailwind CSS 4 | Styling and responsive layouts |
| Motion 14 | Animations and transitions |
| Lucide React | Icon library |
| React Icons | Additional icon library |
| ESLint 9 | Code quality and linting |

## Project Architecture

The repository is organized into three main areas:

```text
My-Portfolio/
│
├── docs/                  # Technical documentation
│
├── Learning-log/          # Learning records and development notes
│
├── portfolio/             # Next.js application
│   │
│   ├── public/
│   │   └── Projects/      # Project assets
│   │
│   ├── src/
│   │   ├── app/           # Application entry points and global styles
│   │   │
│   │   ├── components/    # Reusable UI components
│   │   │   ├── AboutMe/
│   │   │   ├── Contacts/
│   │   │   ├── Footer/
│   │   │   ├── Header/
│   │   │   ├── Hero/
│   │   │   ├── Projects/
│   │   │   ├── Skills/
│   │   │   ├── TimeLine/
│   │   │   └── ui/
│   │   │
│   │   ├── hooks/         # Custom React hooks
│   │   │
│   │   └── lib/           # Shared utilities and project data
│   │
│   ├── package.json
│   └── ...
│
└── README.md
```

### Application Structure

- `app/`: Application pages, layout, and global styles.
- `components/`: UI components organized by section and responsibility.
- `hooks/`: Custom hooks for reusable interface behavior.
- `lib/`: Shared utilities, animation configurations, and project data.
- `public/`: Static assets used by the application.

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/fernandev-tech/My-Portfolio.git
```

2. Navigate to the application directory:

```bash
cd My-Portfolio/portfolio
```

3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and visit:

```text
http://localhost:3000
```

## Available Scripts

Run these commands from the `portfolio/` directory.

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint to check code quality |

## Repository Organization

Besides the application source code, this repository includes resources that support the development process:

- **`docs/`** — Technical documentation and project-related decisions.
- **`Learning-log/`** — Notes and records of the learning and development process.
- **`portfolio/`** — The actual Next.js application.

This organization keeps the application code separate from its supporting documentation and learning records.

## Author

**Fernandev**

Developer identity of **Fernando B Sebastião**.

- GitHub: [@fernandev-tech](https://github.com/fernandev-tech)
- Portfolio: [Live Website](https://fernandev.vercel.app/)

---

This project is continuously evolving as I develop my skills and explore new technologies.