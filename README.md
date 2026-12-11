# Mohsin Ansari - Developer Portfolio

<p align="center">
  <img src="./public/banner.png" alt="Mohsin Ansari developer portfolio banner" width="100%">
</p>

<p align="center">
  <a href="https://github.com/mohsinansari0705/My-Portfolio">
    <img src="https://img.shields.io/badge/Repository-My--Portfolio-00d072?style=for-the-badge&logo=github&logoColor=white" alt="Repository">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8">
  </a>
  <a href="https://workers.cloudflare.com/">
    <img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Workers">
  </a>
</p>

<p align="center">
  A modern, responsive developer portfolio focused on backend engineering, mobile development, and practical software products.
</p>

---

## Overview

This repository contains the source code for my personal portfolio website. It uses a terminal-inspired interface, a responsive card-based layout, and content-driven sections so project details can be updated without changing the React components.

The portfolio highlights my work as a software engineer, including MedQuel, mobile and backend projects, technical skills, professional experience, and contact links.

## Highlights

- Interactive terminal with quick commands and navigation
- Responsive portfolio layout for desktop and mobile
- MedQuel product overview, architecture flow, and engineering decisions
- Project showcase with technologies and source-code links
- Recently active GitHub repositories fetched from the GitHub API
- Professional journey and technical skills sections
- Web3Forms contact form
- Dark, high-contrast visual theme with subtle hover effects

## Tech Stack

| Area            | Technology         |
| --------------- | ------------------ |
| UI              | React 19           |
| Build tool      | Vite 8             |
| Styling         | CSS                |
| Content         | JSON               |
| API integration | GitHub REST API    |
| Contact form    | Web3Forms          |
| Deployment      | Cloudflare Workers |

## Project Structure

```text
My-Portfolio/
├── public/
│   └── banner.png             # README and portfolio banner asset
├── src/
│   ├── content.json           # Portfolio content and project data
│   ├── main.jsx               # React components and application logic
│   └── style.css              # Responsive layout and visual styling
├── index.html                 # Vite HTML entry point
├── package.json               # Dependencies and npm scripts
├── vite.config.js             # React/Vite configuration
└── wrangler.jsonc             # Cloudflare Workers asset deployment config
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

```bash
git clone https://github.com/mohsinansari0705/My-Portfolio.git
cd My-Portfolio
npm install
```

### Run Locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal. (http://localhost:5173/)

### Build for Production

```bash
npm run build
```

The production-ready files are generated in the `dist/` directory.

## Customize the Portfolio

Most portfolio information lives in [`src/content.json`](./src/content.json).

Update this file to change:

- Name, email, headline, and introduction
- Social and resume links
- MedQuel details and architecture decisions
- Project names, descriptions, tags, and links
- Experience and education timeline
- Skills

The optional Web3Forms access key is stored in the `web3formsKey` field:

```json
"web3formsKey": "YOUR_WEB3FORMS_ACCESS_KEY"
```

Leave it empty to display only the email contact option.

## Content and Contributions

This repository is primarily my personal portfolio, but improvements to accessibility, responsiveness, performance, or documentation are welcome.

When contributing:

1. Create a focused branch.
2. Keep content changes in `src/content.json`.
3. Run `npm run build` before opening a pull request.
4. Confirm the layout on desktop and mobile sizes.

## Contact

- Email: [mohsinansari0705@gmail.com](mailto:mohsinansari0705@gmail.com)
- GitHub: [@mohsinansari0705](https://github.com/mohsinansari0705)
- LinkedIn: [Mohsin Ansari](https://www.linkedin.com/in/mohsinansari0705)
- X: [@MohsinAnsari\_](https://x.com/MohsinAnsari_)

---

<p align="center">
  Built with React + Vite and deployed with Cloudflare Workers.
</p>
