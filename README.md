# Minerva - AI-Driven Life Cycle Assessment Platform

<div align="center">
  <img src="public/icon-dark.png" alt="Minerva Logo" width="80" height="80">
  <h3>AI-Powered Sustainability Platform for Metallurgy and Mining Industries</h3>
</div>

## Overview

Minerva is a cutting-edge AI-driven platform designed to revolutionize sustainability practices in metallurgy and mining industries. Our platform combines advanced machine learning algorithms with deep metallurgy expertise to deliver unprecedented insights into sustainable manufacturing and circular economy adoption.

## Key Features

- **AI-Powered Analysis**
- **Circular Economy Focus**
- **Comprehensive Reporting**
- **Analytics Dashboard**

### Prerequisites

- Node.js (version 20 or higher)
- npm (version 8 or higher) or nvm (version 4 or higher)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/theprayasmitra/sih-lca-website.git
   cd sih-lca-website
   ```

2. **Install dependencies**
   ```bash
   npm install or npm i
   ```
   
   If you encounter dependency conflicts, try:
   ```bash
   npm install --legacy-peer-deps
   ```
   
   ⚠️ **Note**: Use `npm install --force` only as a last resort, as it may break packages in production.

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   ```
   ➜  Local:   http://localhost:8080/
   ➜  Network: http://192.168.56.1:8080/
   ➜  Network: http://10.165.194.140:8080/
   ```

## 📁 Project Structure

```
sih25069/
├── public/                 # Static assets
│   ├── icon-dark.png      # Dark theme logo
│   └── icon-white.png     # Light theme logo
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── InsightsSection.tsx
│   │   └── ...
│   ├── pages/            # Page components
│   │   ├── Index.tsx     # Homepage
│   │   ├── Features.tsx
│   │   ├── Process.tsx
│   │   ├── Insights.tsx
│   │   ├── Reports.tsx
│   │   ├── Standards.tsx
│   │   └── Compliance.tsx
│   ├── contexts/         # React contexts
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Utility functions
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Application entry point
├── package.json
├── tailwind.config.ts
├── vite.config.ts
└── README.md
```

<div align="center">
  <p>© 2024 Minerva. All rights reserved.</p>
</div>