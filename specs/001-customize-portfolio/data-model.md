# Data Model: Portfolio Content Structure

**Date**: 2026-02-02  
**Feature**: Customize Portfolio with Personal Experience

## Content Entities

### Project
Represents a professional work project showcased in the portfolio.

**Fields:**
- `title`: string - Project name (e.g., "Filmate AI Movie Finder")
- `description`: string - 2-3 sentence project summary highlighting key features and technologies
- `imageUrl`: string - Path to optimized project image (WebP format, max 200KB)
- `imageAlt`: string - Accessibility description of project image
- `projectUrl`: string (optional) - Link to live project, demo, or repository
- `technologies`: string[] - Array of key technologies used (e.g., ["React", "Node.js", "OpenAI"])

**Validation Rules:**
- Title: Required, max 50 characters
- Description: Required, max 200 characters
- ImageUrl: Required, must be valid path in src/assets/images/
- ProjectUrl: Optional, must be valid HTTPS URL if provided
- Technologies: Optional, max 5 technologies per project

**State Transitions:**
- Draft → Published (when all required fields completed)
- Published → Updated (when content modifications made)

### Social Link
Represents professional networking profile connections.

**Fields:**
- `platform`: string - Social media platform ("linkedin" | "github")
- `url`: string - Complete profile URL
- `displayText`: string - Text shown to users (e.g., "Gustavo Pelayo")
- `iconClass`: string - FontAwesome CSS class for platform icon

**Validation Rules:**
- Platform: Required, must be supported platform type
- URL: Required, must match platform's URL pattern
- DisplayText: Required, max 30 characters
- IconClass: Required, must be valid FontAwesome class

### Timeline Entry
Represents a career milestone or professional experience.

**Fields:**
- `dateRange`: string - Formatted date range (e.g., "2022 - Present", "Jan 2020 - Dec 2021")
- `position`: string - Job title or role
- `company`: string - Organization name
- `description`: string - 1-2 sentence achievement or responsibility summary
- `isHighlight`: boolean - Whether to emphasize this entry visually

**Validation Rules:**
- DateRange: Required, must follow consistent format pattern
- Position: Required, max 40 characters
- Company: Required, max 30 characters
- Description: Required, max 150 characters

### Personal Interest
Represents individual hobbies or passions for About Me section.

**Fields:**
- `category`: string - Interest type ("books" | "gaming" | "cycling")
- `title`: string - Specific interest or activity name
- `description`: string - Brief explanation of involvement or passion
- `connectionToProfessional`: string - Optional link to professional development

**Validation Rules:**
- Category: Required, must be supported interest type
- Title: Required, max 30 characters
- Description: Required, max 100 characters
- ConnectionToProfessional: Optional, max 80 characters

### Advocacy Project
Represents community involvement activities related to cycling advocacy.

**Fields:**
- `name`: string - Project or initiative name
- `description`: string - Summary of advocacy work and impact
- `dateRange`: string - When involvement occurred
- `role`: string - Gustavo's role in the initiative
- `impact`: string - Measurable outcome or community benefit

**Validation Rules:**
- Name: Required, max 40 characters
- Description: Required, max 120 characters
- DateRange: Required, consistent format with timeline entries
- Role: Required, max 30 characters
- Impact: Optional, max 100 characters

### Image Asset
Represents optimized visual content for projects and sections.

**Fields:**
- `filename`: string - File name in assets directory
- `path`: string - Complete path from src root
- `altText`: string - Accessibility description
- `optimizedFormat`: string - File format ("webp" | "jpg" | "png")
- `fileSizeKB`: number - File size for performance tracking

**Validation Rules:**
- Filename: Required, must follow naming convention
- Path: Required, must exist in project structure
- AltText: Required, max 100 characters
- FileSizeKB: Required, must be ≤ 200KB per performance standards

## Relationships

### Project → Image Asset
- One-to-one relationship
- Each project must have exactly one optimized image
- Image deletion requires project update

### Social Link → Platform Configuration
- Many-to-one relationship  
- Multiple links can exist for same platform (different accounts)
- Platform configuration defines URL patterns and icons

### Timeline Entry → Career Progression
- Ordered collection relationship
- Entries sorted chronologically (most recent first)
- Gaps in employment should be handled gracefully

### Personal Interest → Advocacy Project
- One-to-many relationship for cycling category
- Cycling interests can reference specific advocacy projects
- Other interests remain independent

## Data Integrity Constraints

### Performance Constraints
- Total image assets must maintain <5MB bundle size
- All external links must be validated during build
- Timeline entries limited to 10 most recent/relevant

### Content Quality Constraints
- All descriptions must pass basic grammar/spell check
- Professional tone maintained across all content
- Technology names must follow standard conventions

### Accessibility Constraints
- All images require alt text descriptions
- Color contrast ratios maintained for all text
- Keyboard navigation supported for interactive elements

## Migration Strategy

### From Template Data
1. Replace existing mock projects with real project data
2. Update social links from template author to Gustavo's profiles  
3. Replace timeline entries with actual career progression
4. Add new About Me section with structured personal content

### Content Validation
- Verify all external URLs are accessible
- Confirm image optimization meets performance targets
- Validate responsive behavior across all device types
- Test accessibility compliance for new content