# McDonald's REx Campaign Planning Tool - Code Sample
[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR-BADGE-ID/deploy-status)](https://app.netlify.com/sites/your-site-name/deploys)

## Overview

This is a simplified, portfolio-focused recreation of the McDonald's REx (Restaurant Experience) Campaign Planning Tool I helped build during my contract work with McDonald's. The REx tool is used by marketing and account teams across McDonald's North America markets to plan, schedule, and coordinate restaurant campaigns across multiple touchpoints (digital displays, print materials, exterior signage, etc.).

**Note:** The original REx application had a backend built on Java/Gradle. The front-end used Tailwind. This recreation uses mock data and focuses on demonstrating React/TypeScript expertise, component architecture, and the comments system I contributed to the production application.

**Github:** [github.com/BluePraise/mcd-rex-demo](https://github.com/BluePraise)

---

## What It Does

This application demonstrates a campaign planning workflow with a robust commenting system:

Demonstrates Fueled's core requirements:
- **React:** Modern React 18 with hooks, custom hook development, type-safe state management
- **CSS craftsmanship without frameworks:** Pure CSS with BEM methodology, custom properties, responsive design
- **Component architecture:** Modular, reusable components with clear separation of concerns
- **Semantic HTML:** Accessible markup with proper ARIA labels and keyboard navigation
- **Design & QA aesthetic:** Clean, professional UI that balances form and function

This represents the type of work I delivered for McDonald's: enterprise-scale applications with complex data structures, user interaction patterns, and maintainable architecture.

---

## What To Look For

- **Custom CSS with BEM methodology** — No frameworks; demonstrates deep understanding of cascade, specificity, and layout
- **TypeScript interfaces & type safety** — Comprehensive typing across components, hooks, and data structures
- **Custom React hook (`useComments`)** — Encapsulates all comment CRUD operations with localStorage persistence
- **Threaded comment system** — Nested replies with recursive rendering and context-aware filtering
- **React Router v6 navigation** — Clean routing between landing page and detail views
- **Component composition patterns** — Small, reusable components composed together (not props drilling)
- **Accessibility implementation** — ARIA labels, semantic HTML, keyboard navigation, focus indicators
- **State management without libraries** — Efficient use of `useState`, `useEffect`, `useCallback`
- **Real-world data structures** — Complex nested objects (campaigns → touchpoints → places → rotation boxes)
- **Professional development practices** — Clean code organization, proper file structure, documentation

---

## Technical Highlights

### Component Architecture
```
src/
├── components/
│   ├── SchematicsLanding.tsx      # Landing page table view
│   ├── schematicView.tsx          # Detail view container
│   └── comments/
│       ├── CommentsList.tsx       # Comments container
│       ├── CommentItem.tsx        # Individual comment with replies
│       └── CommentForm.tsx        # Create/edit form
├── hooks/
│   └── useComments.ts             # Comment CRUD operations
├── types/
│   └── index.ts                   # TypeScript definitions
├── utils/
│   └── dateHelpers.tsx            # Date formatting utilities
└── data/
    ├── mockData.ts                # Mock users & schematics
    └── mock-visual-schematic.json # Campaign data structure
```

### Key Features Implemented
- **Routing**: React Router v6 for navigation
- **Local Storage**: Persistent comments across sessions
- **Threaded Comments**: Nested reply structure with recursion
- **Real-time Updates**: Immediate UI feedback on all actions
- **Status Management**: Draft, approval, approved, published workflow
- **Date Handling**: Relative dates, status calculations based on campaign dates

---

## How to Run Locally

### Prerequisites
- Node.js 18+
- npm 9+

### Installation & Setup
```bash
# Clone or download this repository
git clone [repository-url]

# Navigate to project directory
cd mcd-rex-demo

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

### Build for Production
```bash
npm run build
# Output in /dist folder
```

## Project Context

### Original REx Tool Scope
The REx tool is a full-stack retail planning platform that includes:
- **Backend:** Java/Spring Boot with Gradle build system
- **Frontend:** React.js with TypeScript
- **Database:** Relational database for campaigns, placements, and touchpoints
- **Core Features:**
  - Campaign and placement management across multiple touchpoints
  - Date validation and conflict detection (REX-141)
  - Plan lifecycle management (Planning → Submitted → Approved → Expired)
  - Visual schematic and message map views
  - Integration with McDonald's asset management systems
  - Multi-user collaboration and commenting

### My Contributions to REx
- Implemented placement-campaign modification limits (REX-141)
- Built date validation logic for campaign statuses (Future/Active/Past)
- Created conflict detection for overlapping placements
- Added new comment component which is showcased here
- Developed UI restrictions based on plan stages
- Regression testing across Message Maps and Visual Schematic views
- AWS Cognito user migration from database

### This Portfolio Sample Scope
This demo focuses specifically on:
- React component architecture
- TypeScript implementation
- Custom CSS without frameworks
- Comments functionality (my primary contribution)
- Clean, maintainable code structure

