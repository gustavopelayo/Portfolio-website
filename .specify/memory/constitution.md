<!--
  Sync Impact Report:
  Version change: [initial] → 1.0.0
  New project constitution for Developer Portfolio Website
  Added sections: Component-First Architecture, Responsive Design, Performance Standards, Tech Stack Standards, Development Workflow
  Templates requiring updates: ✅ updated
  Follow-up TODOs: None
-->

# Developer Portfolio Website Constitution

## Core Principles

### I. Component-First Architecture
All features must be implemented as modular React components with clear separation of concerns. Each component must be self-contained, independently testable, and follow single responsibility principle. Components should accept props for configuration and emit events for communication, ensuring reusability across different contexts.

### II. Responsive Design (NON-NEGOTIABLE)
Every component and feature must be responsive and mobile-friendly by default. SCSS must use mobile-first approach with progressive enhancement for larger screens. All layouts must work seamlessly across mobile phones, tablets, and desktop devices without horizontal scrolling or broken layouts.

### III. Performance First
Performance is paramount for portfolio websites. All images must be optimized, code must be split appropriately, and bundle size must be monitored. Lazy loading must be implemented for non-critical content. Lighthouse performance score must maintain 90+ on mobile and desktop.

### IV. Accessibility Standards
All components must meet WCAG 2.1 AA accessibility standards. Semantic HTML must be used, proper ARIA labels applied, keyboard navigation supported, and color contrast ratios maintained. Screen reader compatibility is mandatory for all interactive elements.

### V. Style Consistency
SCSS architecture must follow existing component-based organization in `src/assets/styles/`. New styles should extend existing patterns and variables. Dark/light mode compatibility must be maintained. BEM methodology should be followed for CSS class naming when appropriate.

## Tech Stack Standards

The project maintains a modern, well-supported technology stack:

- **Frontend**: React 18+ with TypeScript for type safety and better developer experience
- **Styling**: SCSS with component-scoped styles following existing architecture
- **Icons**: FontAwesome and Material UI icons for consistency
- **Testing**: React Testing Library and Jest for component testing
- **Build**: Create React App with standard configurations
- **Deployment**: Static site deployment (GitHub Pages compatible)

No major technology changes should be introduced without strong justification and compatibility assessment.

## Development Workflow

All feature development must follow the spec-driven approach using the `.specify` framework:

1. **Specification Phase**: Document user stories with acceptance criteria in spec templates
2. **Planning Phase**: Create detailed implementation plans with constitution compliance checks  
3. **Implementation Phase**: Build features incrementally with component-first approach
4. **Testing Phase**: Validate against user acceptance criteria and accessibility standards
5. **Review Phase**: Ensure responsive design, performance metrics, and style consistency

## Performance Standards

- **Lighthouse Performance**: 90+ (mobile and desktop)
- **Bundle Size**: Monitor and justify any increases
- **Image Optimization**: WebP format preferred, appropriate sizing for responsive breakpoints
- **Loading Time**: First Contentful Paint < 2 seconds on 3G networks
- **Core Web Vitals**: Meet Google's recommended thresholds

## Governance

This constitution supersedes all other development practices and guidelines. All feature implementations must pass constitution compliance checks before proceeding to development phases.

Amendments require documentation in sync impact reports, assessment of template consistency, and version bumping following semantic versioning. Use `.specify/templates/` guidance for runtime development workflow adherence.

**Version**: 1.0.0 | **Ratified**: 2026-02-02 | **Last Amended**: 2026-02-02
