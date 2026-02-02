# Tasks: Customize Portfolio with Personal Experience

**Input**: Design documents from `/specs/001-customize-portfolio/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL and NOT included per user specification - no testing framework setup required.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `src/components/`, `src/assets/` at repository root
- Paths assume React SPA structure based on plan.md technical context

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and image asset preparation

- [ ] T001 Create image assets directory structure in src/assets/images/projects/
- [ ] T002 [P] Source and optimize topic-relevant project images (WebP format, <200KB each)
- [ ] T003 [P] Extract professional project data from CV including AI/ML applications, web development work, data analysis tools, and software engineering projects with titles, descriptions, technologies, and timeframes
- [ ] T004 [P] Extract career timeline from CV including Software Engineer roles, data science positions, AI/ML engineering experience, and educational milestones with specific dates and achievements

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Update project heading from "Personal Projects" to "Projects" in src/components/Project.tsx
- [ ] T006 [P] Import new optimized project images in src/components/Project.tsx
- [ ] T007 [P] Create SCSS styling foundation for AboutMe component in src/assets/styles/AboutMe.scss

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Display Professional Projects (Priority: P1) 🎯 MVP

**Goal**: Replace template projects with Gustavo's real professional projects with topic-relevant images and descriptions

**Independent Test**: Navigate to projects section and verify all projects display with appropriate images, titles, descriptions, and working links

### Implementation for User Story 1

- [ ] T008 [P] [US1] Replace project 1 content (title, description, image, link) in src/components/Project.tsx
- [ ] T009 [P] [US1] Replace project 2 content (title, description, image, link) in src/components/Project.tsx  
- [ ] T010 [P] [US1] Replace project 3 content (title, description, image, link) in src/components/Project.tsx
- [ ] T011 [P] [US1] Replace project 4 content (title, description, image, link) in src/components/Project.tsx
- [ ] T012 [P] [US1] Replace project 5 content (title, description, image, link) in src/components/Project.tsx
- [ ] T013 [P] [US1] Replace project 6 content (title, description, image, link) in src/components/Project.tsx
- [ ] T014 [P] [US1] Replace project 7 content (title, description, image, link) in src/components/Project.tsx
- [ ] T015 [P] [US1] Replace project 8 content (title, description, image, link) in src/components/Project.tsx
- [ ] T016 [P] [US1] Replace project 9 content (title, description, image, link) in src/components/Project.tsx
- [ ] T017 [P] [US1] Replace project 10 content (title, description, image, link) in src/components/Project.tsx
- [ ] T018 [US1] Add alt text descriptions for accessibility compliance to all project images
- [ ] T019 [US1] Validate responsive design for all project cards across mobile, tablet, desktop

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Access Professional Social Links (Priority: P2)

**Goal**: Update social media links to Gustavo's LinkedIn and GitHub profiles in existing template locations

**Independent Test**: Locate and click social media links to verify they lead to correct profiles (https://www.linkedin.com/in/gustavo-pelayo/, https://github.com/gustavopelayo)

### Implementation for User Story 2

- [ ] T020 [P] [US2] Find existing LinkedIn link references in template (search for "yuji" or "linkedin")
- [ ] T021 [P] [US2] Find existing GitHub link references in template (search for "github" or "yujisatojr")
- [ ] T022 [US2] Replace LinkedIn URL with https://www.linkedin.com/in/gustavo-pelayo/ in found locations
- [ ] T023 [US2] Replace GitHub URL with https://github.com/gustavopelayo in found locations  
- [ ] T024 [US2] Update display text from "yuji sato" to "gustavo pelayo" in social link sections
- [ ] T025 [US2] Verify all external links open in new tabs with proper security attributes (target="_blank" rel="noreferrer")

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Review Professional Timeline (Priority: P3)

**Goal**: Update timeline component with Gustavo's actual career dates and professional experience

**Independent Test**: View timeline section and verify it displays real career milestones with correct dates and descriptions

### Implementation for User Story 3

- [ ] T026 [P] [US3] Locate Timeline component file (likely src/components/Timeline.tsx)
- [ ] T027 [P] [US3] Extract timeline data structure and format from existing implementation
- [ ] T028 [US3] Replace timeline entries with Gustavo's career progression (most recent first)
- [ ] T029 [US3] Update timeline entry 1 with current Software Engineer position including company, role, key technologies, and notable achievements
- [ ] T030 [US3] Update timeline entry 2 with previous data science or AI/ML role including position details and technical accomplishments
- [ ] T031 [US3] Update timeline entry 3 with earlier software development experience highlighting career progression and skill development
- [ ] T032 [US3] Update timeline entry 4 with educational milestone or relevant early career experience showing professional foundation
- [ ] T033 [US3] Validate timeline responsive design and animation behavior
- [ ] T034 [US3] Ensure timeline maintains chronological order and professional formatting

**Checkpoint**: User Stories 1, 2, AND 3 should now be independently functional

---

## Phase 6: User Story 4 - Explore Personal Interests and Advocacy (Priority: P4)

**Goal**: Create "About Me and Other Projects" section showcasing books, video games, cycling, and advocacy activities

**Independent Test**: Locate and view personal section to verify content about interests and advocacy activities displays appropriately

### Implementation for User Story 4

- [ ] T035 [P] [US4] Create AboutMe component file src/components/AboutMe.tsx
- [ ] T036 [P] [US4] Implement personal interests section structure (books, gaming, cycling)
- [ ] T037 [P] [US4] Add books & learning content highlighting passion for literature, favorite genres that enhance analytical thinking, and how reading contributes to professional development and continuous learning
- [ ] T038 [P] [US4] Add gaming content emphasizing strategic and problem-solving games, technical game analysis, and how gaming develops logical thinking and technical problem-solving skills
- [ ] T039 [P] [US4] Add cycling content showcasing personal cycling passion, fitness commitment, environmental consciousness, and connection to sustainable living practices
- [ ] T040 [US4] Create cycling advocacy section highlighting sustainable transportation initiatives, community cycling promotion, environmental advocacy through cycling, and efforts to make cycling more accessible in local communities
- [ ] T041 [US4] Import AboutMe component in src/App.tsx and integrate into application structure
- [ ] T042 [US4] Add AboutMe section to navigation/routing if applicable
- [ ] T043 [US4] Implement responsive styling in src/assets/styles/AboutMe.scss following existing patterns
- [ ] T044 [US4] Ensure AboutMe section maintains professional tone while showcasing personality

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final optimization and quality assurance

- [ ] T045 [P] Optimize all new images for web performance (ensure <200KB, WebP format)
- [ ] T046 [P] Run Lighthouse audit and maintain 90+ performance score
- [ ] T047 [P] Validate WCAG 2.1 AA accessibility compliance for all updated content
- [ ] T048 Verify responsive design across mobile (320px), tablet (768px), desktop (1024px+) breakpoints
- [ ] T049 Test all external links for functionality and security attributes
- [ ] T050 Final content review for professional tone and accuracy
- [ ] T051 Validate no horizontal scrolling on any device size
- [ ] T052 Performance validation: all images load within 2 seconds on standard broadband

---

## Dependencies

### Story Completion Order
- **Setup Phase** → **Foundational Phase**: Must complete before any user story work
- **User Story 1 (P1)**: Can start after Foundational - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational - No dependencies on other stories
- **User Story 3 (P3)**: Can start after Foundational - No dependencies on other stories  
- **User Story 4 (P4)**: Can start after Foundational - No dependencies on other stories

### Within Each User Story
- Content preparation (CV extraction) before implementation
- Image optimization before content updates
- Component creation before integration
- Styling after component structure
- Accessibility validation after visual implementation

### Parallel Opportunities
- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Individual project replacements (T008-T017) can run in parallel within User Story 1
- Social link updates (T020-T021, T022-T024) can run in parallel within User Story 2
- Personal content sections (T037-T039) can run in parallel within User Story 4
- Polish tasks marked [P] can run in parallel in final phase

---

## Parallel Example: User Story 1

```bash
# These can run simultaneously:
git checkout -b feature/projects-1-3
git checkout -b feature/projects-4-6  
git checkout -b feature/projects-7-10

# Parallel implementation:
# Developer A: Updates projects 1-3 (T008, T009, T010)
# Developer B: Updates projects 4-6 (T011, T012, T013) 
# Developer C: Updates projects 7-10 (T014, T015, T016, T017)

# Sequential after parallel:
# T018: Alt text (needs all projects updated)
# T019: Responsive validation (needs all projects updated)
```

---

## MVP Definition

**Minimum Viable Product**: User Story 1 complete
- All 10 projects replaced with Gustavo's professional work
- Topic-relevant images optimized and displaying
- Professional project descriptions and links functional
- Responsive design maintained

**MVP Success Criteria**:
- Portfolio effectively showcases real professional capabilities
- Performance standards maintained (90+ Lighthouse score)
- Accessibility compliance preserved
- All external project links functional

---

## Implementation Strategy

**Approach**: MVP-first, incremental delivery
1. **Phase 1-2**: Foundation (1-2 hours)
2. **MVP**: User Story 1 - Professional projects (3-4 hours) 
3. **Enhancement**: User Stories 2-3 - Social links and timeline (2-3 hours)
4. **Personalization**: User Story 4 - Personal interests (2-3 hours)
5. **Polish**: Performance and quality assurance (1 hour)

**Total Estimated Time**: 9-13 hours

**Risk Mitigation**:
- Content preparation (CV extraction) must precede technical implementation
- Image optimization critical for performance maintenance
- Responsive testing required after each story completion
- Accessibility validation mandatory for each new component

**Success Validation**:
- Each user story independently testable and deliverable
- Performance benchmarks maintained throughout implementation
- Professional portfolio effectively represents Gustavo's experience and personality