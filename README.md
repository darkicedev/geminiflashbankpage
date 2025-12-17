# AlT BANK - Premium Sovereign Banking Infrastructure

![AlT BANK](https://img.shields.io/badge/Aesthetic-Swiss%20Minimalist-black?style=for-the-badge)
![React](https://img.shields.io/badge/React-2025-61DAFB?style=for-the-badge&logo=react)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker)

AlT BANK is a high-end, minimalist banking web application designed for RP (Roleplay) universes. It features a strict Swiss-inspired aesthetic, high-contrast typography, and smooth, premium animations.

> [!IMPORTANT]
> This is a fictional financial institution created for roleplay purposes. It does not handle real currency or banking operations.

## ✨ Features

- **Swiss Design System**: No gradients, no shadows—just pure monochrome precision.
- **Premium Motion**: Advanced animations using `framer-motion` (blur transitions, staggered entry).
- **Identity Portal**: Terminal-style registration for new citizens.
- **Core Terminal (Admin)**: A sophisticated dark-mode command center for staff to approve/deny applications.
- **Wealth & Private Sections**: Fictional portfolio tracking and elite service previews.
- **Dockerized**: Deploy anywhere with a single command.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+)
- [Docker](https://www.docker.com/) (Optional, for containerized deployment)

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/alt-bank.git
   cd alt-bank
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

### Docker Deployment

To run the application in a production-ready environment via Docker:

```bash
docker compose up --build
```
The app will be accessible at `http://localhost:8080`.

## 🛠 Tech Stack

- **Frontend**: React (Vite)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Nginx + Docker
- **Styling**: Vanilla CSS (CSS Variables & Grid)

## 📁 Structure

- `/src/App.jsx` - Core application logic and routing.
- `/src/index.css` - Global Swiss design tokens and variables.
- `/Dockerfile` - Multi-stage production build.
- `/docker-compose.yml` - Orchestration for easy deployment.