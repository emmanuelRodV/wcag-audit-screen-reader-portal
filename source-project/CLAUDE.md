# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an interactive educational platform for learning web accessibility through hands-on examples. It demonstrates accessible vs inaccessible UI patterns with real-time screen reader simulation and WCAG guidance.

## Development Commands

### Core Development
- `npm run dev` - Start development server on localhost:3000
- `npm run build` - Build production version
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Testing
- `npm test` - Run all tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run test:a11y` - Run accessibility-specific tests
- `npm run test:patterns` - Run pattern-specific tests

## Architecture

### App Structure (Next.js App Router)
- `src/app/` - Route-based pages for each UI pattern
- `src/app/[pattern]/page.tsx` - Dynamic routes for patterns (modal, accordion, tabs, forms, navigation, carousel)
- `src/app/layout.tsx` - Root layout with accessibility metadata

### Component Architecture
- `src/components/patterns/` - Good vs bad implementations of UI patterns
- `src/components/common/` - Reusable UI primitives (Button, Layout, Tabs, Toggle)
- `src/components/simulations/` - Screen reader simulation components
- `src/components/accessibility-inspector/` - A11y debugging tools

### State Management
- **Zustand Store**: `src/context/A11yContext.tsx` - Global accessibility state
- **Persisted State**: User preferences saved to localStorage
- **State Slices**: ViewMode (good/bad), EmulationMode, UI preferences, Speech simulation, Inspector settings

### Key Utilities
- `src/utils/accessibility.ts` - axe-core integration for automated testing
- `src/utils/speech.ts` - Web Speech API utilities for TTS simulation
- `src/utils/focus.ts` - Focus tracking and management
- `src/utils/wcag.ts` - WCAG success criteria mapping
- `src/utils/cn.ts` - Tailwind class name utility

## Accessibility Standards

### Core Principles
- Progressive enhancement starting with semantic HTML
- Keyboard-first navigation for all functionality
- Proper ARIA attributes and announcements
- Focus management and visual indicators
- WCAG 2.1 AA compliance target

### Pattern Implementation
Each pattern has good/bad variants demonstrating:
- **Modal**: Focus trap, ARIA attributes, escape key handling
- **Accordion**: aria-expanded, heading structure, keyboard navigation
- **Tabs**: role="tab", aria-selected, arrow key navigation
- **Forms**: Labels, fieldset, error announcements, validation
- **Navigation**: Skip links, ARIA landmarks, keyboard support
- **Carousel**: Pause controls, navigation announcements, reduced motion

### Testing Requirements
- **Automated**: axe-core integration via jest-axe
- **Unit Tests**: Component behavior and accessibility
- **Manual Testing**: Keyboard navigation and screen reader testing
- **Coverage**: Excludes layout files but includes all components

## Technology Stack

- **Framework**: Next.js 15 with App Router and TypeScript
- **Styling**: Tailwind CSS with dark mode and high contrast support
- **Accessibility Libraries**: axe-core, React Aria, Headless UI, Radix UI
- **State**: Zustand with persistence middleware
- **Testing**: Jest + Testing Library + jest-axe
- **Speech**: Web Speech API for screen reader simulation

## Development Guidelines

### Code Style
- TypeScript strict mode enabled
- ESLint with Next.js and accessibility rules
- Module alias `@/` points to `src/`
- Semantic HTML preferred over div soup

### Accessibility Testing
Before submitting changes:
1. Test keyboard navigation (Tab, Arrow keys, Escape, Enter/Space)
2. Verify screen reader announcements
3. Run `npm run test:a11y` for automated accessibility tests
4. Check color contrast ratios meet WCAG AA standards
5. Test with high contrast mode enabled

### Component Development
- Look at existing patterns in `src/components/patterns/` for conventions
- Use established accessibility libraries (React Aria, Headless UI, Radix UI)
- Follow the good/bad pattern implementation structure
- Add corresponding test files in `src/tests/patterns/`

## Common Tasks

### Adding New Patterns
1. Create pattern page in `src/app/[pattern]/page.tsx`
2. Implement good/bad variants in `src/components/patterns/`
3. Add WCAG mapping in `src/utils/wcag.ts`
4. Create tests in `src/tests/patterns/`
5. Update navigation in main layout

### Debugging Accessibility
- Use the built-in accessibility inspector
- Enable screen reader simulation for testing
- Check axe-core results in test output
- Verify focus management with keyboard navigation