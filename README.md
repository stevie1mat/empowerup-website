# MahaCura - Period Tracker Website

MahaCura is a modern, AI-powered hormonal health ecosystem designed to synchronize daily life with biological rhythms. Beyond standard cycle tracking, MahaCura integrates physiological insights with practical life management, offering location-based essential services and smart inventory tracking.

---

## Screenshot

![MahaCura Dashboard](public/git-screenshot.png)

---

## Key Features

- **Cycle Intelligence**: Advanced AI-driven predictions for energy levels and physiological shifts, enabling seamless integration of biological rhythms with daily scheduling.
- **Emergency Essentials**: Real-time geolocation services to identify verified retailers with period products in stock.
- **Smart Inventory Management**: Automated tracking of personal supplies with proactive depletion alerts.
- **Privacy-First Notifications**: Secure, discrete reminders and insights designed with a commitment to user data sovereignty and privacy.
- **Luna AI Companion**: A specialized assistant providing daily hormonal health insights and personalized recommendations.

---

## Technical Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Typography**: [Urbanist](https://fonts.google.com/specimen/Urbanist) (Primary Heading), Geist (Sans)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Architecture**: Custom-engineered components utilizing glassmorphism and premium design principles.

---

## Getting Started

### Maintenance mode

Maintenance mode is currently enabled by default for all website pages and API routes.
Visitors receive a branded maintenance page with HTTP 503, `Retry-After`, and no-cache headers.
Waitlist submissions return HTTP 503 without saving data.
Set `MAINTENANCE_MODE=false` in the server environment and restart or redeploy to reopen the site.

### Prerequisites

- Node.js 18.0 or higher
- Package Manager: npm, yarn, or pnpm

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Launch the development server:
   ```bash
   npm run dev
   ```

3. Access the application:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Architecture

- `app/`: Application routing, layouts, and page-level components.
- `components/`: Modular UI system including core sections like Hero, Features, and Science.
- `public/`: Static resources, including high-resolution assets and iconography.
- `lib/`: Core utilities, shared logic, and helper functions.

---

## License

This software is proprietary and intended for internal use only.


