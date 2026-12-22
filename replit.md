# Naval Kishore Personal Branding Website

## Project Overview
A stunning, responsive personal branding website showcasing Naval Kishore's 18+ years of product leadership experience across B2B, B2C, and Gaming industries. Built with React, Tailwind CSS, and Framer Motion for engaging animations and smooth storytelling.

## Key Features Implemented

### 1. Dynamic Experience Calculation
- **File**: `client/src/lib/experience.ts`
- Years of experience automatically calculated from June 2006 start date
- Updates dynamically every time the user visits the website
- Currently displays correct years based on current date

### 2. Leadership Timeline with Company Journey (2x2 Grid Layout)
- **Component**: `client/src/components/StoryTimeline.tsx`
- Responsive 2-column grid layout that expands to multiple rows as more roles are added
- Five career stages with company logos and affiliations:
  - **Stage 1 (2006-2013)**: Gameloft - Game Tester → QA Lead → QA Manager
  - **Stage 2 (2013-2019)**: Twist Mobile India Pvt. Ltd. - "The Scaling Innovator" - Game Producer → Product Head
  - **Stage 3 (2019-2021)**: Encora (Google Pay) - Program Manager
  - **Stage 4 (2021-2026)**: Qentelli - Senior Product Manager, de facto Head of Products (Enterprise AI & Governance)
  - **Stage 5 (2026-Present)**: Quest Global - Delivery Manager (AI Programs & P&L)
- Company logos displayed with proper sizing (16x16 pixels) and padding (p-4)
- Logos imported from assets:
  - Gameloft: `@assets/gameloft_1773221256285.png`
  - Twist Mobile India: `@assets/image_1773221425397.png`
  - Encora: `@assets/encora-logo-square_1773221256286.png`
  - Qentelli: `@assets/qentelli-original_1773221256285.webp`

### 3. Hero Section
- Dynamic years calculation integrated (shows accurate experience since June 2006)
- Gradient background (Deep Navy → Royal Purple → Electric Cyan)
- Smooth Framer Motion animations
- Dual CTA buttons with glow effects

### 4. About Naval Section (3-Column Layout)
- **Component**: `client/src/components/AboutSection.tsx`
- **Column 1**: Professional profile picture with gradient glow effect
- **Columns 2-3**: Personal introduction and key achievements
- **Dynamic Experience**: Uses `getYearsOfExperience()` function to always show accurate years from June 2006
- **Career Growth Timeline**: Horizontal timeline showing:
  - Gameloft (2006) - Gaming, eSports
  - Twist Mobile India (2013) - Gaming, B2C
  - Encora & Google (2019) - B2B Enterprise, Fintech
  - Qentelli (2021) - B2B Enterprise, AI & Governance
- All metrics are dynamically calculated, never hardcoded

### 5. Product Portfolio Section
- **Component**: `client/src/components/PortfolioSection.tsx`
- Interactive product cards with category filtering
- Updated product categories:
  - **B2B**: TED, FinTech | B2B Lending Platform, FlexCount, autoMagiQ
  - **B2C**: Crypto Trading Platform
  - **Gaming**: VR & eSports Applications, HD Mobile & iPad Games
- FinTech | B2B Lending Platform features updated with specific metrics:
  - Built loan pricing & eligibility engine
  - Enabled secure borrower data workflows
  - Automated compliance & documentation checks
  - 60% reduction in onboarding time, 40% improved loan processing
- Removed: Data Visualization Framework, VR & eSports Applications (from B2C), HD Mobile & iPad Games (from B2C)
- Reorganized: autoMagiQ moved to B2B, Crypto Trading Platform moved to B2C

### 5. Complete Landing Page Sections
1. **Hero Section** - Eye-catching introduction with dynamic experience
2. **Story Timeline** - Four-stage career journey in 2x2 grid with company logos
3. **Portfolio Section** - Interactive product cards with category filtering (B2B, B2C, Gaming)
4. **Expertise Grid** - 3-column layout showcasing domain expertise
5. **Stats Counter** - Animated counters for key metrics
6. **Thought Leadership** - Blog articles with category filtering
7. **Contact Section** - Call-to-action with social links and meeting booking
8. **Navigation & Footer** - Responsive navbar with theme toggle and footer

## Design System

### Color Palette
- **Deep Navy**: #0B1B32 (215 56% 13%)
- **Royal Purple**: #6C63FF (243 100% 69%)
- **Electric Cyan**: #00E0FF (189 100% 50%)
- **Light Gray**: #F5F5F5 (0 0% 96%)

### Typography
- **Headings**: Poppins Bold
- **Body**: Inter
- **Taglines**: Raleway Italic

### Components Used
- Shadcn UI components (Button, Badge, Card, Form)
- Lucide React icons
- Framer Motion for animations
- React Hook Form for form handling
- TanStack React Query for data management

## File Structure
```
client/src/
├── components/
│   ├── HeroSection.tsx
│   ├── StoryTimeline.tsx
│   ├── ProductCard.tsx
│   ├── PortfolioSection.tsx
│   ├── ExpertiseGrid.tsx
│   ├── StatsCounter.tsx
│   ├── ThoughtLeadership.tsx
│   ├── ContactSection.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeToggle.tsx
│   └── examples/ (component examples for testing)
├── lib/
│   └── experience.ts (dynamic experience calculation & timeline data)
├── pages/
│   └── home.tsx (main landing page)
└── App.tsx (routing)
```

## How It Works

### Dynamic Years Calculation
```typescript
// Automatically calculates years since June 2006
const yearsOfExperience = getYearsOfExperience();
// Returns correct number based on current date
```

### Timeline Data Structure
Located in `client/src/lib/experience.ts`:
- Company names for each stage
- Leadership roles with start/end years
- Expertise and impact metrics
- Gradient styling for visual hierarchy

## Features Ready for Future Enhancement

1. **Company Logo Integration** - Ready to add Gameloft, Twist Mobile, Encora, Google, and Qentelli logos
2. **Lottie Animations** - Placeholder for animated icons and success states
3. **Spline 3D Graphics** - Ready for hero section 3D graphics
4. **Blog Integration** - Thought leadership section can connect to actual blog platform
5. **Meeting Booking** - Contact section ready for Calendly integration
6. **Resume Download** - CTA buttons ready for PDF download functionality

## How to Rollback (If Needed)
The system maintains automatic checkpoints. To revert changes:
1. Use Replit's checkpoint system to roll back to the previous version
2. The checkpoint was created before the dynamic years and timeline updates

## Testing the Updates
1. The dynamic years calculation updates automatically on page load
2. Timeline displays correct leadership roles and date ranges
3. All animations and interactions work smoothly with Framer Motion
4. Dark/Light theme toggle preserves user preference
5. Responsive design works across mobile, tablet, and desktop

## Next Steps for Development
1. Add company logos to each timeline stage
2. Connect blog articles to actual Medium or custom blog platform
3. Integrate Calendly for "Book a Meeting" functionality
4. Add PDF download for resume
5. Connect social media links to actual profiles
6. Implement Spline 3D hero graphics
7. Add Lottie animation effects
8. Setup email subscription for thought leadership
