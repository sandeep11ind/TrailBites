# Outdoor Adventure Meal Planner - Design Guidelines

## Design Approach
**System-Based with Adventure Personality**: Material Design 3 principles adapted for outdoor enthusiasts, prioritizing clarity and accessibility while incorporating nature-inspired visual elements.

## Typography System
- **Primary Font**: Inter (Google Fonts) - clean, highly legible for data-heavy interfaces
- **Display Font**: Outfit (Google Fonts) - for headings and emphasis
- **Hierarchy**:
  - Page Titles: Outfit, 2.5rem (text-4xl), font-bold
  - Section Headers: Outfit, 1.875rem (text-3xl), font-semibold
  - Card Titles: Inter, 1.25rem (text-xl), font-semibold
  - Body Text: Inter, 1rem (text-base), font-normal
  - Small Text/Labels: Inter, 0.875rem (text-sm), font-medium
  - Minimum text size: 14px for accessibility

## Layout & Spacing System
**Tailwind Units**: Consistent use of 4, 6, 8, 12, 16, 20 for spacing
- Section padding: py-16 (desktop), py-12 (mobile)
- Card padding: p-6
- Element spacing: gap-4 between components, gap-6 between sections
- Container: max-w-7xl for main content areas
- Forms/reading content: max-w-2xl

## Component Library

### Navigation
- Sticky header with adventure logo, primary navigation links, and accessibility controls
- Hamburger menu for mobile with full-screen overlay
- Quick access buttons: "New Trip", "My Plans", accessibility toggle
- Breadcrumb navigation for multi-step planning flow

### Core Planning Interface
**Trip Configuration Card**:
- Large, touch-friendly form inputs (minimum 44x44px tap targets)
- Number steppers for days/people count with +/- buttons
- Activity level slider (Light/Moderate/Strenuous) with visual indicators
- Dietary preference multi-select chips with clear selected states

**Meal Plan Grid**:
- Day-by-day timeline view with expandable meal cards
- Each day shows: Breakfast, Lunch, Dinner, Snacks sections
- Meal cards display: dish name, prep time, calories, difficulty badge
- Swap/regenerate button per meal for quick adjustments
- Collapse/expand all functionality

**Shopping List Panel**:
- Categorized by food type (Proteins, Grains, Produce, Snacks, Condiments)
- Checkbox items with strikethrough on completion
- Quantity badges prominently displayed
- Print and share actions in header
- Ingredient grouping with visual separators

### Accessibility Controls (Persistent)
- High contrast toggle in header (switches to WCAG AAA compliant palette)
- Font size controls: Small/Medium/Large/Extra Large
- Keyboard shortcut reference modal (? key)
- Focus indicators: 3px solid outline with 2px offset
- Skip to main content link

### Data Display
- Nutritional info cards with icon + value pairs
- Progress indicators for trip preparation checklist
- Activity badges (vegetarian, vegan, gluten-free icons)
- Calorie/macro charts using simple bar visualizations

### Forms & Inputs
- Large label text above each input
- Helper text below inputs in muted text
- Error states with icons and descriptive messages
- Autocomplete for common ingredients
- All inputs support keyboard navigation and screen readers

### Interactive Elements
- Primary CTA: Large pill-shaped buttons with 48px height
- Secondary actions: Ghost buttons with borders
- Icon buttons: 44x44px minimum, with tooltips on hover
- Loading states: Skeleton screens for meal generation

## Accessibility Implementation (WCAG 2.1 AA+)
- Semantic HTML5: `<main>`, `<nav>`, `<article>`, `<section>`, proper heading hierarchy
- ARIA labels on all interactive elements and dynamic content
- ARIA live regions for meal generation status and shopping list updates
- Keyboard navigation: Tab order follows visual flow, Escape closes modals
- Focus trap in modals and overlays
- Screen reader announcements for state changes
- Alt text for all images with descriptive context
- Form inputs paired with `<label>` elements using `for` attribute
- Color never sole indicator (use icons + text)

## Images
**Hero Section**: Full-width scenic outdoor cooking image (campfire meal prep, mountain vista background) - 1920x600px
**Meal Cards**: Optional thumbnail images for featured recipes (400x300px)
**Empty States**: Illustrated graphics for "No trips yet" and "Generate your first meal plan"
**Dietary Badges**: Icon set for dietary preferences (not photos, use icon library)

## Icons
**Library**: Heroicons (via CDN)
- Navigation: home, calendar, list, settings, user
- Actions: plus, trash, swap-horizontal, download, print
- Status: check-circle, exclamation, info
- Food categories: custom placeholders for protein, grain, produce icons

## Animation Guidelines
Minimal, purpose-driven motion:
- Page transitions: 200ms fade
- Accordion expand/collapse: 300ms ease-out
- Button press: subtle scale (0.98) feedback
- Loading: Gentle pulse on skeleton screens
- No autoplay animations

## Responsive Behavior
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile: Single-column stacked layout, bottom sheet for filters
- Tablet: Two-column meal plan grid
- Desktop: Three-column layout (config + meal plan + shopping list)
- Touch targets maintained across all breakpoints