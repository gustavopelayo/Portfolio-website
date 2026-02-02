# Quick Start Guide: Portfolio Customization

**Date**: 2026-02-02  
**Feature**: Customize Portfolio with Personal Experience

## Overview

This guide provides the essential steps to customize the React portfolio template with Gustavo Pelayo's professional experience, replacing template content while maintaining the existing design and performance standards.

## Prerequisites

- Node.js 16+ installed
- Project repository cloned and dependencies installed (`npm install`)
- Development server running (`npm start`)
- Access to Gustavo's CV/resume and professional project information

## Phase 1: Content Preparation (30 minutes)

### 1.1 Extract Professional Projects
From Gustavo's CV, identify 6-8 strongest professional projects:
```markdown
For each project, gather:
- Project name and brief description (2-3 sentences)
- Technologies/frameworks used
- GitHub repository or live demo link (if available)
- Project type/domain (web app, mobile, data science, etc.)
```

### 1.2 Prepare Career Timeline
Extract career progression information:
```markdown
For each position:
- Date range (Month/Year format)
- Job title
- Company name  
- Key achievement or responsibility (1-2 sentences)
```

### 1.3 Source Topic-Relevant Images
For each project, find appropriate images from copyright-free sources:
- **Recommended sources**: Unsplash.com, Pexels.com, Iconify.design
- **Image specs**: 1200x800px max, WebP format preferred, <200KB file size
- **Naming convention**: Use descriptive names (e.g., `web-development-project.webp`)

## Phase 2: Content Integration (45 minutes)

### 2.1 Update Projects Section
**File**: `src/components/Project.tsx`

1. **Update section heading**: Change "Personal Projects" to "Projects"
   ```tsx
   <h1>Projects</h1>
   ```

2. **Replace project entries**: Update each project div with real content:
   ```tsx
   <div className="project">
     <a href="[PROJECT_URL]" target="_blank" rel="noreferrer">
       <img src={[NEW_IMAGE]} className="zoom" alt="[DESCRIPTIVE_ALT_TEXT]" width="100%"/>
     </a>
     <a href="[PROJECT_URL]" target="_blank" rel="noreferrer">
       <h2>[PROJECT_TITLE]</h2>
     </a>
     <p>[PROJECT_DESCRIPTION]</p>
   </div>
   ```

3. **Add new project images**: 
   - Place optimized images in `src/assets/images/`
   - Import at top of component: `import newProject from '../assets/images/new-project.webp';`

### 2.2 Update Social Media Links
**Files**: Look for existing social media link locations in template

1. **Find current social links**: Search for "yuji" or existing LinkedIn/GitHub references
2. **Update LinkedIn link**: Replace with `https://www.linkedin.com/in/gustavo-pelayo/`
3. **Update GitHub link**: Replace with `https://github.com/gustavopelayo`
4. **Update display text**: Replace author name references with "Gustavo Pelayo"

### 2.3 Update Timeline Component
**File**: `src/components/Timeline.tsx`

1. **Replace timeline entries** with Gustavo's career progression:
   ```tsx
   {
     date: "[DATE_RANGE]",
     title: "[JOB_TITLE]",
     company: "[COMPANY_NAME]", 
     description: "[ACHIEVEMENT_DESCRIPTION]"
   }
   ```

2. **Maintain chronological order**: Most recent positions first

## Phase 3: Personal Section Creation (30 minutes)

### 3.1 Create About Me Component
**File**: `src/components/AboutMe.tsx` (new file)

```tsx
import React from 'react';
import '../assets/styles/AboutMe.scss';

function AboutMe() {
    return (
        <div className="about-container" id="about">
            <h1>About Me & Other Projects</h1>
            <div className="about-content">
                <div className="personal-interests">
                    <h2>Personal Interests</h2>
                    <div className="interest-grid">
                        <div className="interest">
                            <h3>📚 Books & Learning</h3>
                            <p>[Content about reading habits and favorite books]</p>
                        </div>
                        <div className="interest">
                            <h3>🎮 Gaming</h3>
                            <p>[Content about gaming interests and problem-solving]</p>
                        </div>
                        <div className="interest">
                            <h3>🚴 Cycling</h3>
                            <p>[Content about cycling passion and activities]</p>
                        </div>
                    </div>
                </div>
                <div className="advocacy-projects">
                    <h2>Cycling Advocacy</h2>
                    <p>[Content about community involvement and advocacy work]</p>
                </div>
            </div>
        </div>
    );
}

export default AboutMe;
```

### 3.2 Create About Me Styles
**File**: `src/assets/styles/AboutMe.scss` (new file)

```scss
.about-container {
    // Follow existing component styling patterns
    // Use mobile-first responsive approach
    // Maintain consistency with other sections
}
```

### 3.3 Integrate About Me Section
**File**: `src/App.tsx`

1. Import the new component: `import AboutMe from './components/AboutMe';`
2. Add to component tree between appropriate sections
3. Update navigation if needed to include About Me link

## Phase 4: Testing & Optimization (15 minutes)

### 4.1 Performance Validation
```bash
# Run Lighthouse audit
npm run build
# Test with Chrome DevTools Lighthouse
# Ensure 90+ performance score maintained
```

### 4.2 Responsive Testing
- Test on mobile (320px width minimum)
- Test on tablet (768px width)
- Test on desktop (1024px+ width)
- Verify no horizontal scrolling on any device

### 4.3 Accessibility Check
- Verify all images have descriptive alt text
- Test keyboard navigation through all sections
- Check color contrast ratios for new content

## Common Issues & Solutions

### Image Loading Issues
- **Problem**: Images not displaying
- **Solution**: Check file paths and import statements, ensure images are in `src/assets/images/`

### Performance Degradation  
- **Problem**: Lighthouse score drops below 90
- **Solution**: Compress images further, implement lazy loading for below-fold content

### Mobile Layout Problems
- **Problem**: Content overflows on mobile devices
- **Solution**: Review SCSS breakpoints, use existing responsive patterns from other components

### Broken Links
- **Problem**: External project links return 404 errors
- **Solution**: Use GitHub repository links as fallback, remove href for projects without public links

## Final Checklist

- [ ] All 10 projects updated with real content and working links
- [ ] Social media links updated to Gustavo's profiles  
- [ ] Timeline reflects accurate career progression
- [ ] About Me section created and integrated
- [ ] All images optimized and loading properly
- [ ] Responsive design working across devices
- [ ] Performance score maintained above 90
- [ ] Accessibility standards met
- [ ] No console errors or warnings

## Next Steps

After completing this customization:
1. **Content Review**: Have Gustavo review all content for accuracy and tone
2. **Professional Feedback**: Get input from peers on portfolio effectiveness
3. **SEO Optimization**: Consider meta tags and structured data for better discoverability
4. **Analytics Setup**: Implement basic analytics to track portfolio performance

## Support Resources

- **React Documentation**: https://react.dev/
- **SCSS Guidelines**: Follow existing patterns in `src/assets/styles/`
- **Accessibility Testing**: Use Chrome DevTools Lighthouse and axe extension
- **Image Optimization**: Use tools like Squoosh.app for web-optimized formats