# Premium Interactive Developer Portfolio

A state-of-the-art, fully interactive, and responsive developer portfolio showcasing advanced frontend animations, custom micro-interactions, and secure contact integration. Built using React 19, TypeScript, Vite, Framer Motion, and Tailwind CSS.

---

## ✨ Features

- **Glassmorphic UI**: Harmonious HSL color palettes with modern typography, smooth gradients, and clean borders.
- **Dynamic Animations**: Custom float circles, micro-animations on interactive elements, and a particle canvas background.
- **Terminal Emulator**: An interactive terminal simulation that runs directly in the hero section.
- **Smart Contact Form**: Client-side submission proxying to bypass Cloudflare bot challenges, ensuring 100% successful delivery of submissions to `saksham.132611@gmail.com`.
- **Responsive Layout**: Designed for seamless accessibility across mobile, tablet, and desktop screens.
- **Workspace Monorepo**: Structured clean workspace utilizing `pnpm` workspaces for modules.

---

## 🛠️ Tech Stack

- **Frontend Core**: React 19, TypeScript, Vite, Tailwind CSS
- **Animations**: Framer Motion, Lucide React
- **API Spec & Codegen**: OpenAPI, Orval, Zod
- **Backend API Server**: Node.js, Express 5
- **Database**: PostgreSQL (via Drizzle ORM)

---

## 📂 Project Structure

```text
├── artifacts/
│   ├── portfolio/         # React frontend application (Vite + Tailwind)
│   ├── api-server/        # Express API server for local contact routing
│   └── mockup-sandbox/    # Sandbox folder for testing mocks
├── lib/
│   ├── api-client-react/  # Generated react-query client hooks
│   ├── api-spec/          # OpenAPI specifications
│   ├── api-zod/           # OpenAPI-to-Zod schema models
│   └── db/                # Drizzle schema and DB configuration
├── api/                   # Root serverless endpoints (Vercel routes)
└── scripts/               # Helper utility scripts
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [pnpm](https://pnpm.io/) (v10+ recommended)

### Installation

Clone the repository and install workspace dependencies:

```bash
pnpm install
```

### Running Locally

1. **Start the Express API Server**:
   ```bash
   pnpm --filter @workspace/api-server run dev
   ```
   *Runs the backend server on `http://localhost:5000`.*

2. **Start the Frontend Application**:
   ```bash
   pnpm --filter @workspace/portfolio run dev
   ```
   *Runs the Vite development server on `http://localhost:5173`.*

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory based on the `.env.example` template:

```ini
# Contact Form Endpoint (Leave blank to use direct client-side fallback)
VITE_CONTACT_FORM_ENDPOINT=

# Private Email Setup (For backend routing)
RESEND_API_KEY=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

---

## ☁️ Deployment

The project is configured for deployment to **Vercel** via `vercel.json`. 

To deploy to production:
```bash
npx vercel --prod
```
