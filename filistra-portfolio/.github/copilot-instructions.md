# Photography Studio — Project Instructions

## Project Overview

Build and maintain a premium photography studio website for a professional photographer.

The website serves as a photography portfolio and client acquisition platform.

The primary objectives are:
- Showcase professional photography.
- Present photography services.
- Display pricing packages.
- Generate client inquiries through a contact form.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React

Follow the existing project structure and dependencies. Do not introduce additional libraries without a clear reason.

## Design System

The website follows a light, elegant and editorial visual direction.

### Colors
- Primary background: #F8F6F1
- Secondary background: #EAE5DC
- Accent: #C7B9A5
- Primary text: #34332F
- Secondary text: #888477
- Borders: #D8D1C6

### Typography
- Headings: Cormorant Garamond
- Body: Manrope

### Design Principles
- Elegant editorial layouts.
- Generous whitespace.
- Large photography sections.
- Asymmetrical image grids.
- Minimal navigation.
- Subtle transitions and animations.
- Consistent spacing and typography.
- Responsive desktop and mobile layouts.

Avoid generic templates, excessive rounded cards, unnecessary gradients and decorative UI elements.

## Architecture

Use reusable components and clear separation of concerns.

Organize the application into:
- Components
- Pages
- Layouts
- Data
- Hooks
- Types
- Assets

Keep components modular and maintainable.

Use TypeScript interfaces for structured data.

Avoid unnecessarily large components and duplicated code.

## Website Pages

1. Home
2. Portfolio
3. Individual Photography Galleries
4. About
5. Pricing
6. Contact

## Functional Requirements

- Responsive navigation.
- Portfolio category filtering.
- Interactive image galleries.
- Full-screen image lightbox.
- Previous/next gallery navigation.
- Pricing package presentation.
- Contact form with validation.
- React Router navigation.

## Development Rules

1. Always inspect the existing code before modifying it.
2. Preserve the established design system.
3. Do not redesign existing components without authorization.
4. Reuse components wherever practical.
5. Maintain responsive behavior.
6. Use semantic HTML and accessible controls.
7. Avoid unnecessary dependencies.
8. Do not introduce backend functionality until requested.
9. Run TypeScript checks and resolve errors after significant changes.
10. Test the application after implementing major features.

## Development Workflow

Work incrementally.

Before implementing a feature:
- Understand its requirements.
- Inspect relevant components.
- Identify dependencies.
- Plan the implementation.

After implementation:
- Check for errors.
- Verify responsive behavior.
- Compare the result with the Google Stitch references.
- Fix visual inconsistencies.

## Important

Google Stitch exports and screenshots are the primary design references.

Preserve their visual identity and translate them into clean, reusable React components.

Do not substitute the approved design with generic UI patterns.