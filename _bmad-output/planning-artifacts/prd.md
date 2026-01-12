---
stepsCompleted: [1, 2, 3, 4, 7, 8, 9, 10, 11, "01b-continue", "prd-update-v2"]
inputDocuments: ["/home/cochon/Documents/sait/ux/scheduleGPT/_bmad-output/planning-artifacts/product-brief-Schedule gpt-2026-01-08.md"]
workflowType: 'prd'
lastStep: 11
date: 2026-01-09
author: Cochon
documentCounts:
  productBriefs: 1
  research: 0
  brainstorming: 0
  projectDocs: 0
lastUpdated: 2026-01-12
updateVersion: "2.0"
updateNotes: "PRD updated with enhanced mock data architecture, professor ratings, program-to-courses mapping, AI data format specification, and improved UI requirements for search, table, calendar, and carousel components."
---

# Product Requirements Document - cochon

**Author:** Cochon
**Date:** 2026-01-09

## Executive Summary

ScheduleGPT is a comprehensive course management ecosystem designed to transform how university students plan and execute their course selection. By combining an intuitive visual grid interface with conversational AI-powered schedule optimization, ScheduleGPT aims to reduce course selection time by 50% while eliminating the frustration associated with current fragmented institutional interfaces.

The product addresses the core problem of students navigating between multiple confusing websites to select courses manually, a process that currently takes 30-60 minutes per selection and creates significant stress during already hectic academic periods.

ScheduleGPT extends beyond mere planning with an integrated web extension that automates the actual registration process on institutional systems, creating a seamless end-to-end experience from schedule optimization to course registration.

### What Makes This Special

ScheduleGPT differentiates itself through four key innovations:

1. **Visual Academic Progression Grid** - A column-by-subject, row-by-level visualization that eliminates the need for students to memorize prerequisites while providing immediate visibility into their academic journey

2. **Conversational AI Collaboration** - Unlike simple automated schedulers, the AI engages in dialogue, explains optimization decisions, and enables iterative exploration of schedule options

3. **Zero-Friction Access** - No authentication required for core planning, enabling immediate use without account creation overhead

4. **Seamless Registration Bridge** - A ScheduleGPT-integrated web extension that automates course registration on institutional systems using QR code-based schedule transfer, eliminating manual data entry and navigation complexity

### Product Vision & Roadmap

**MVP Phase:**
- Course planning and AI optimization (web application)
- Visual grid interface with academic progression
- No extension, no Google Calendar integration

**Post-MVP Phase:**
- Web extension for automated registration
- QR code-based schedule transfer to extension
- Google Calendar integration with API authentication
- Email-based user tracking for personalized recommendations based on semester progression

**Long-term Vision:**
- Direct communication between web extension and ScheduleGPT platform
- Intelligent course recommendations based on completed prerequisites
- Persistent user profiles with academic history

## Project Classification

**Technical Type:** web_app (browser-based SPA) + browser_extension (post-MVP)
**Domain:** edtech (education technology)
**Complexity:** medium
**Project Context:** Greenfield - new project

This web application will serve university students during seasonal course selection periods, requiring responsive design for various devices while maintaining a focused, performant user experience. The browser extension (post-MVP) will integrate directly with institutional registration systems to provide automated course registration capabilities.

## Application Architecture & User Experience

### Architecture Type: Single Page Application (SPA)

ScheduleGPT is built as a Single Page Application with multiple interactive views. The entire user experience occurs within a single page load without URL changes or page refreshes, providing a fluid, app-like experience.

### Application Flow

The application follows a linear progression with optional backward navigation through five distinct views:

#### View 1: Program Selection

**Purpose:** User selects their academic program from a searchable list

**Features:**
- **Search Bar with Autocomplete:** Large search input centered on screen
- **Real-time Filtering:** Results filter instantly as user types
- **Clean Dropdown Results:** Matching programs display below search bar
- **Keyboard Navigation:** Arrow keys to select, Enter to confirm
- **No Scroll Required:** All results visible without horizontal scrolling
- **Selection proceeds automatically** to Course Selection view
- **No "Back" button** (first step)

**Search Bar Specifications:**
- **Placement:** Centered horizontally and vertically in viewport
- **Size:** Large, prominent input field (minimum 48px height)
- **Placeholder:** "Search for your program..."
- **Visual Style:** Clean, minimal with subtle shadow
- **Focus State:** Clear visual indicator when focused

**Autocomplete Behavior:**
- Results appear immediately as user types (no delay)
- Case-insensitive matching on program names
- Highlight matching text in results
- Maximum 6-8 results shown before scrolling
- "No results found" message if no match
- Click on any result to select program

**User Experience:**
- Instant feedback as user types
- Intuitive and familiar autocomplete pattern
- Clean, uncluttered interface
- Fast program selection without scrolling

---

#### View 2: Course Selection (Table View)

**Purpose:** User selects desired courses using a proper table interface with subjects as columns and levels as rows

**Features:**
- **Proper Table Layout:** Data table with headers and cells (not tile-based grid)
- **Fixed 5 Rows:** Display levels 1-5 (or semesters) without scrolling
- **Subjects as Columns:** Each subject has its own column
- **Visual Feedback:** Selected courses highlighted in green, available in neutral, unavailable in gray
- **Click-to-Select:** Click table cells to select/deselect courses
- **Professor Ratings:** Display professor rating (e.g., "4.2") directly in each cell
- **Real-time Academic Progression:** Visual representation of selection progress
- **"Choose Your Own Courses" button** at bottom (for experienced students)
- **"Back" button** returns to Program Selection view

**Table Specifications:**
- **Headers:** Row 1 contains subject names (HTML, CSS, JavaScript, Python, etc.)
- **Rows:** 5 data rows (Level 1, Level 2, Level 3, Level 4, Level 5)
- **Cells:** Each cell contains:
  - Course code (e.g., "WEB-101")
  - Course name (truncated if needed)
  - Professor rating (e.g., "⭐ 4.2")
- **Selection State:**
  - Selected: Green background, checkmark icon
  - Available: Neutral background
  - Unavailable: Grayed out, lock icon
- **No Credit Display:** Credit count NOT shown in table (per user requirement)
- **Fixed Height:** All 5 rows visible without vertical scrolling
- **Horizontal Scroll:** Only if many subjects (maximum 8-10 columns)

**Table UX:**
- Clean table structure with clear borders
- Hover effects on cells for better interactivity
- Immediate visual feedback on selection
- Professor rating visible by default (no hover required)
- Prerequisite indicators when applicable

**Example Table Layout:**
```
          | HTML          | CSS           | JavaScript    | Python
----------|---------------|---------------|---------------|----------
Level 1   | ☐ WEB-101     | ☐ CS-101      | ☐ JS-101      | ☐ PY-101
          | ⭐ 4.2        | ⭐ 3.8        | ⭐ 4.5        | ⭐ 4.1
----------|---------------|---------------|---------------|----------
Level 2   | ☐ WEB-201     | ☐ CS-201      | ☐ JS-201      | ☐ PY-201
          | ⭐ 4.0        | ⭐ 4.3        | ⭐ 3.9        | ⭐ 4.4
----------|---------------|---------------|---------------|----------
Level 3   | ☐ WEB-301     | ☐ CS-301      | ☐ JS-301      | ☐ PY-301
          | ⭐ 4.6        | ⭐ 4.1        | ⭐ 4.7        | ⭐ 3.8
...       | ...           | ...           | ...           | ...

[Choose Your Own Courses] ← For experienced students
```

**Dual Path UX:**

**Path A: Visual Table (New Students)**
- Table-first approach provides clear academic structure
- Visual indicators show available courses and prerequisites
- Click-to-select interaction with immediate feedback
- Ideal for students understanding their program structure

**Path B: Manual Selection (Experienced Students)**
- "Choose Your Own Courses" button opens manual selection interface
- Searchable list of all courses for quick selection
- Students can bypass table and select courses directly
- Designed for students who already know their needs

**User Experience:**
- Immediate understanding of course structure (new students)
- Fast course selection for experienced students
- No scrolling required for 5-level display
- Clear visual indicators for selection state
- Professor ratings visible by default

---

#### View 3: Preference Description (AI Chat Interface)

**Purpose:** User provides preferences and absolute constraints through conversational AI interface

**Features:**
- Conversational chat-like interface with AI
- Natural language input for preferences
- Examples: "no morning classes", "Fridays off", "prefer late classes"
- AI prompts and clarifications as needed
- "Back" button returns to Course Selection view
- "Generate Schedules" button proceeds to processing animation

**User Experience:**
- Natural, intuitive interaction style
- AI guides conversation to capture all necessary constraints
- Clear indication when ready to proceed

---

#### View 4: AI Processing Animation

**Purpose:** Visual feedback while AI generates and optimizes schedule combinations

**Features:**
- Animated "AI at work" visualization
- Progress indicators (optional, may be indefinite)
- No "Back" button (processing state)
- Auto-transition to Results view when complete

**User Experience:**
- Reassurance that processing is occurring
- Engaging animation reduces perceived wait time
- Transparent communication about AI's role

**Animation Concepts:**
- Particle network or neural network visualization
- Calendar elements assembling or rearranging
- Thought bubbles or processing icons

---

#### View 5: Schedule Results (Calendar Carousel)

**Purpose:** Display optimized schedule options with calendar view, professor ratings, and AI justifications

**Features:**

**Calendar View Specifications:**
- **Time Column:** Leftmost column displays hours from 8:00 to 19:00
- **5 Day Columns:** Monday through Friday (M-F)
- **Time Slots:** 30-minute or 1-hour slots based on course durations
- **Course Blocks:** Colored blocks showing scheduled courses
- **Professor Rating Display:** Rating visible directly on course block (no hover required)
- **Course Details on Hover:** Hovering a course block shows:
  - Full course name
  - Professor name
  - Classroom location
  - Complete time information
- **Seamless Background Navigation:** Click on visible schedule previews in background to navigate

**Calendar Layout:**
```
Time    | Monday       | Tuesday      | Wednesday    | Thursday     | Friday
--------|--------------|--------------|--------------|--------------|----------
08:00   | [WEB-101]    |              | [WEB-101]    |              |
08:30   | ⭐ 4.2       |              | ⭐ 4.2       |              |
09:00   | A101         |              | A101         |              |
09:30   |              | [CS-101]     |              | [CS-101]     |
10:00   |              | ⭐ 4.5       |              | ⭐ 4.5       |
10:30   |              | B205         |              | B205         |
11:00   |              |              |              |              |
...     | ...          | ...          | ...          | ...          | ...
19:00   |              |              |              |              |
```

**Professor Rating Display:**
- Rating shown directly on course block (e.g., "⭐ 4.2")
- Rating visible WITHOUT hover interaction
- Color-coded ratings:
  - ⭐ 4.5-5.0: Green (Excellent)
  - ⭐ 3.5-4.4: Yellow (Good)
  - ⭐ 2.5-3.4: Orange (Average)
  - ⭐ 1.0-2.4: Red (Below Average)

**Carousel Navigation:**
- **No Arrow Elements:** Arrow navigation buttons REMOVED
- **Background Schedule Preview:** Other schedule options visible as partial previews in background
- **Click to Navigate:** Click on background schedule previews to switch to that option
- **Smooth Transitions:** Animated transition when switching between schedules
- **Visual Hint:** Subtle visual indicator showing other schedules are available
- **Position Indicator:** "Schedule Option 1 of 3" text displayed

**Carousel Layout (No Arrows):**
```
Schedule Option 1 of 3
┌─────────────────────────────────────────────────────────────────┐
│ Time    | Monday       | Tuesday      | Wednesday    | Thursday  │
├─────────┼──────────────┼──────────────┼──────────────┼───────────┤
│ 08:00   │ [WEB-101]    │              │ [WEB-101]    │           │
│         │ ⭐ 4.2       │              │ ⭐ 4.2       │           │
│ 09:00   │ A101         │              │ A101         │           │
│ ...     │ ...          │ ...          │ ...          │ ...       │
│ 14:00   │              │ [JS-201]     │              │ [JS-201]  │
│         │              │ ⭐ 3.9       │              │ ⭐ 3.9    │
└─────────────────────────────────────────────────────────────────┘

[Partial preview of Option 2 visible in background - CLICK TO SWITCH]

AI Justification: "This schedule minimizes morning classes and gives you...
[▼ Expand]```

**AI Justification Section:**
- **Initial Display:** First 2-3 sentences of AI justification visible
- **Expand Button:** "▼ Expand" or "▲ Collapse" button with smooth animation
- **Animated Transition:** Smooth expand/collapse animation (300-500ms)
- **Full Justification:** Expanded view shows complete explanation
- **No "AI Optimized" Label:** Replaced by actual justification text
- **No Credit Count:** Credit information integrated into justification or removed

**Expand/Collapse Behavior:**
- Click "Expand" to show full justification with smooth slide-down animation
- Click "Collapse" to hide with smooth slide-up animation
- Arrow icon rotates to indicate state
- No layout shift - smooth animation throughout

**User Experience:**
- Clear visual comparison between schedule options
- Professor ratings visible at a glance (no hover needed)
- Course details available on hover when needed
- Intuitive click-to-navigate carousel (no arrows)
- AI explanations with expandable detail

**Comparison View (Optional):**
- Side-by-side schedule comparison for 2-3 options
- Highlight differences in professor ratings, time distribution
- Quick selection of best option

---

### Navigation Architecture

**Forward Navigation:**
- Automatic progression between views based on user actions
- Clear "next step" buttons or automatic transitions

**Backward Navigation:**
- "Back" buttons on all views except Processing Animation
- Preserves user state when returning to previous views
- Allows revision of selections without data loss

**Navigation Rules:**
- No page reloads or URL changes
- All state management handled client-side
- Smooth transitions between views
- Consistent navigation pattern across all views

---

### User Experience Principles

1. **Linear Flow with Flexibility**
   - Natural progression through decision points
   - Ability to revisit and revise earlier decisions

2. **Immediate Feedback**
   - Visual confirmation of all user actions
   - Real-time updates to selections and preferences

3. **Zero Distractions**
   - Single-screen focus on current task
   - No navigation to confuse the user journey

4. **Progressive Disclosure**
   - Each view reveals only information relevant to current step
   - Complexity revealed gradually through guided experience

5. **App-like Feel**
   - Instant transitions between views
   - No loading delays after initial page load
   - Responsive to user interactions

## Success Criteria

### User Success

ScheduleGPT succeeds when students can complete their course planning quickly, confidently, and without frustration.

**Core User Success Metrics:**

1. **Selection Time Efficiency**
   - Target: ≤ 20 minutes per course selection session
   - Current baseline: 30-60 minutes per session
   - Measurement: Session time tracking from program selection to schedule confirmation
   - Success: 50-66% reduction in selection time

2. **Zero-Defect User Experience**
   - Target: 0% blocking bugs during active selection periods
   - Measurement: Incident monitoring and exception tracking
   - Critical path: No bugs that prevent course selection or cause data loss
   - User-facing impact: Every session completes successfully

3. **Intuitive Interface**
   - Target: Users complete selection without external documentation or help
   - Measurement: User completion rate without help requests
   - Success indicator: Natural flow: program → grid → AI → schedule
   - "Aha moment" rate: Users immediately understand optimized schedule value

4. **User Satisfaction**
   - Target: Users complete sessions satisfied with experience and confident in choices
   - Measurement: Qualitative feedback, satisfaction scores
   - Success outcome: Users intend to reuse the tool for next semester

### Business Success

ScheduleGPT is a personal passion project focused on technical excellence and organic user adoption.

**Core Business Success Metrics:**

1. **Technical Excellence**
   - Stable, functional, maintainable codebase
   - Clean architecture supporting future integrations (extension, Google Calendar)
   - Well-documented code for evolvability

2. **Organic User Retention**
   - Target: > 80% reuse rate between selection periods
   - Measurement: Recurring user tracking
   - Success indicator: Organic word-of-mouth adoption without marketing

3. **Product Value**
   - Users voluntarily return for subsequent semesters
   - Tool becomes default choice for course planning
   - Community recognition within student body

### Technical Success

ScheduleGPT must deliver reliable, performant service during critical selection periods.

**Core Technical Success Metrics:**

1. **Performance**
   - Page load < 2 seconds
   - AI optimization response < 10 seconds
   - Grid navigation流畅 avec zero lag
   - Mobile-responsive design across devices

2. **Reliability**
   - 99.9% uptime during selection periods
   - Graceful degradation if AI service unavailable
   - No data loss during session
   - Error recovery without user intervention

3. **Maintainability**
   - Modular architecture supporting future features (extension, Google Calendar)
   - Clear separation between planning (MVP) and registration (extension) concerns
   - Well-documented APIs for future integrations
   - Testable codebase with comprehensive coverage

### Measurable Outcomes

| Metric | Target | Measurement Method |
|--------|--------|-------------------|
| Selection Time | ≤ 20 minutes | Session time tracking |
| Bug Rate | 0% blocking bugs | Incident monitoring, crash reports |
| Completion Rate | 100% sessions | Abandonment tracking |
| Re-use Rate | > 80% | Recurring user tracking |
| Satisfaction | Positive qualitative feedback | Direct user feedback, sentiment analysis |
| Performance | < 2s page load | Performance monitoring |
| Uptime | 99.9% | Availability monitoring |

## Product Scope

### MVP - Minimum Viable Product

ScheduleGPT MVP delivers complete course planning and optimization capabilities without registration or calendar features.

**Core MVP Features:**
1. Program selection from predefined list (e.g., Software Development)
2. Visual grid interface (subjects × levels) showing academic progression
3. Intuitive course selection via grid clicks with prerequisite guidance
4. Conversational AI interface for preference and constraint definition
5. AI-powered schedule optimization generating multiple options
6. Weekly calendar view with cyclable schedule alternatives
7. AI explanations of advantages/disadvantages for each option
8. Zero authentication - immediate use

**MVP Technical Scope:**
- Browser-based SPA (Single Page Application)
- Responsive web design
- Fictional course data (no backend integration)
- Frontend-focused architecture
- No browser extension
- No Google Calendar integration
- No user authentication or persistence

**MVP Success Criteria:**
- Selection time ≤ 20 minutes with grid + AI optimization
- Intuitive, modern interface requiring no documentation
- Zero blocking bugs during usage
- Users express satisfaction and intent to reuse

**MVP Out of Scope:**
- Browser extension for automated registration
- Google Calendar integration
- User accounts and authentication
- Real school data integration
- Historical course selection tracking
- Email-based user tracking
- Prerequisite-aware recommendations based on user history

### Growth Features (Post-MVP)

ScheduleGPT evolves from planning tool to complete course management ecosystem.

**Post-MVP Feature Set:**

1. **Browser Extension for Automated Registration**
   - Chrome/Firefox extension integrated with ScheduleGPT
   - QR code-based schedule transfer from ScheduleGPT web app to extension
   - Direct navigation to institutional registration site
   - Automated course selection on school registration portal
   - JSON-based schedule data transfer
   - Manual copy-paste fallback for QR compatibility

2. **Google Calendar Integration**
   - True Google Calendar API integration (not just .ics export)
   - OAuth2 authentication flow
   - Email collection during calendar authorization
   - Automatic schedule export to user's Google Calendar
   - Real-time calendar sync if schedule changes

3. **User Tracking & Personalization**
   - Email-based user identification from Google Calendar auth
   - Semester-by-semester course history tracking
   - Prerequisite completion tracking
   - Personalized course recommendations based on academic history
   - Persistent user profiles (with authentication)

**Post-MVP Success Criteria:**
- Extension adoption rate > 60% of ScheduleGPT users
- Registration time reduced to < 5 minutes with extension
- Google Calendar export rate > 50%
- User tracking enables personalized recommendations
- Improved user satisfaction from end-to-end experience

### Vision (Future)

ScheduleGPT becomes an intelligent academic companion that understands each student's journey and proactively supports their success.

**Long-term Vision Features:**

1. **Seamless Extension↔Platform Communication**
   - Direct API communication between browser extension and ScheduleGPT platform
   - No QR code or copy-paste required
   - Real-time bidirectional data sync
   - Unified authentication across platform and extension

2. **Intelligent Course Recommendations**
   - AI-powered course suggestions based on completed prerequisites
   - Predictive recommendations for future semesters
   - Academic path optimization across entire degree program
   - Context-aware suggestions considering GPA, career goals

3. **Academic Progress Dashboard**
   - Visual degree progress tracker
   - Credit accumulation visualization
   - Semester-by-semester academic timeline
   - Proactive alerts for course conflicts, prerequisites

4. **Multi-Institution Expansion**
   - Support for multiple educational institutions
   - Institution-specific configurations and course catalogs
   - Cross-school transfer credit tracking

5. **Community & Social Features**
   - Anonymous student schedule sharing (opt-in)
   - Community-curated course ratings and reviews
   - Study group formation based on shared courses
   - Peer-to-peer schedule advice

**Vision Success Metrics:**
- Personalized recommendations increase relevant course selection by > 30%
- End-to-end time (planning + registration + calendar) reduced by > 75%
- Multi-institution adoption with diverse student populations
- Community features enhance user engagement and satisfaction

## User Journeys

### Journey 1: Thomas - Finding His Academic Path

Thomas is a first-year university student in Software Development program, excited but overwhelmed. Two weeks before the semester starts, he receives an email about course selection with instructions pointing to a confusing portal. He spends an entire afternoon clicking through different websites, trying to understand "associated IDs" and deciphering which courses he's actually eligible to take. The next day at lunch, his roommate mentions ScheduleGPT.

That evening, Thomas opens ScheduleGPT. No login required. He selects "Software Development" from the dropdown and immediately sees the visual grid - HTML, CSS, JavaScript, and Python as columns, with Level 1, 2, and 3 as rows. The green-highlighted cells show him exactly what's available for his level. He clicks on HTML Level 1, CSS Level 1, and JavaScript Level 1. The grid visual feedback makes it instantly clear he's on the right track.

When he moves to the preference view, the AI asks "What constraints do you have?" Thomas types "I work part-time on weekends, so I need weekdays free." The AI acknowledges this and suggests "Should I avoid morning classes so you have time before work?" Thomas says "Yes, please."

The breakthrough moment comes when the AI processing animation finishes, and Thomas sees three optimized schedules in the carousel. He scrolls through them, each with an AI explanation. Option 1 has perfect weekday hours, Option 2 gives him Friday afternoons off. He chooses Option 1, impressed by how it perfectly matches his constraints.

Thomas finishes the entire process in 12 minutes - compared to the 45 minutes he spent wrestling with the official portal the day before. He sends the link to his friends in the same program, saying "You have to try this - it actually shows you what you can take!"

**Requirements Revealed by This Journey:**
- Visual grid with prerequisite guidance for new students
- Clear visual feedback on course availability
- Conversational AI that understands natural language constraints
- Multiple schedule options with explanations
- Fast, intuitive experience for first-time users

---

### Journey 2: Amina - Experienced Efficiency

Amina is a third-year Computer Science student with a clear academic plan. She's working on her capstone project this semester and already knows exactly which courses she needs: Advanced Algorithms Level 3, Machine Learning Level 2, and Software Architecture Level 2. She doesn't need visual guidance - she just needs to get her schedule organized quickly.

Midnight on the first day of course selection, Amina opens ScheduleGPT. She selects "Computer Science" from the dropdown. The visual grid appears, showing her complete program structure. But instead of clicking through the grid (she knows exactly what she wants), she clicks "Choose Your Own Courses" button at the bottom.

A manual selection interface appears with a searchable list of all courses. Amina types "Advanced Algorithms" and selects Level 3. Then "Machine Learning" Level 2 and "Software Architecture" Level 2. Three clicks, done. She doesn't need to think about prerequisites or visual progression - she's been here before.

Moving to preferences, she types "No classes before 2pm on Tuesdays and Thursdays - I have internship meetings." The AI acknowledges and asks "Should I give you Fridays completely off for your capstone project work?" Amina agrees.

Ten seconds later, three schedules appear. She cycles through them - one has perfect Tuesday/Thursday timing, another gives her Friday mornings for project work. She chooses the first option, satisfied with the efficiency.

The entire process took 7 minutes. Last semester, using the old method, she spent 35 minutes. Amina smiles - she has 28 minutes back to work on her capstone project.

**Requirements Revealed by This Journey:**
- "Choose Your Own Courses" button for experienced students
- Searchable manual course selection interface
- Fast course selection bypassing the visual grid
- AI that understands complex time constraints
- Streamlined experience for repeat users

---

### Journey 3: Carlos - The Time-Crush

Carlos is a second-year student in the Web Development program with a critical problem: the courses he needs have limited seats, and they fill up within 48 hours of opening. Plus, he works 25 hours a week at a café and has a tight schedule. Every semester, the combination of time pressure and limited seats creates a perfect storm of stress.

On Monday morning at 9 AM, course registration opens. Carlos has already researched his courses: HTML Level 3, CSS Level 3, JavaScript Level 3, and Database Management Level 2. But he needs to get his schedule organized FAST.

He opens ScheduleGPT at 9:05 AM. Selects "Web Development" program. Clicks "Choose Your Own Courses" (he knows what he wants). In 90 seconds, he's selected all four courses.

In the preference view, Carlos rapidly types his constraints: "No classes during my work shifts: Mon/Wed/Fri 2pm-8pm, Tue/Thu 4pm-10pm. Also, I prefer morning classes when available." The AI responds immediately "Got it. I'll optimize for morning availability outside your work hours."

The AI animation runs. While he waits, Carlos checks his watch - it's 9:08 AM. Three minutes so far.

The carousel appears with five schedule options. Carlos rapidly cycles through them - Option 2 gives him perfect morning placement, Option 4 spreads classes across his available days, Option 5 gives him maximum study time on weekends. He chooses Option 2 in seconds.

Total time: 5 minutes, 12 seconds.

Carlos immediately opens the official registration portal (he still has to register there). The courses he needs still have seats available - he made it. He navigates through the confusing portal, manually selecting the courses ScheduleGPT recommended. It takes him another 15 minutes of frustration.

Total time for the complete process: 20 minutes. Without ScheduleGPT, it would have been 45+ minutes - and the courses might have been gone.

As Carlos finally submits his registration, he thinks: "Next semester, the web extension will automate that second half."

**Requirements Revealed by This Journey:**
- Lightning-fast course selection (under 2 minutes)
- Complex time constraint handling (multiple work shifts)
- Rapid AI optimization and scheduling
- Multiple schedule options for quick comparison
- Fast decision-making capability
- Preparation for future extension integration

---

### Journey 4: Sarah - The Academic Explorer

Sarah is a first-year student who isn't sure which program to declare. She's been accepted to both Software Development and Data Science programs and wants to explore options before committing. She's curious but doesn't want to spend hours researching course structures.

On a Sunday afternoon, Sarah opens ScheduleGPT with curiosity. She starts by selecting "Software Development" and explores the visual grid, clicking on different courses to understand the program structure. The grid's visual feedback helps her see how Level 1 courses lead naturally to Level 2 and Level 3. She spends 15 minutes exploring, clicking through courses and reading their descriptions.

Then she clicks "Back" and selects "Data Science." A completely different grid appears - Mathematics, Statistics, Python, Machine Learning. She explores this program's structure, comparing how it differs from Software Development. The visual progression shows her a clear academic path in both programs.

After 25 minutes of exploration, Sarah decides to try a hypothetical schedule. She selects courses from the Data Science program: Statistics Level 1, Python Level 1, Mathematics Level 2. She moves to preferences and types "I'm exploring both programs, so let me know if there are any issues with this schedule."

The AI responds: "Great question! You've selected courses from the Data Science program track. This is a solid foundational semester. However, I should mention that some Software Development courses have overlapping time slots with these - if you decide to switch programs later, we can help you re-optimize."

Sarah appreciates the honest guidance. She generates schedules and sees three options. She cycles through them, understanding that this is just exploration. She doesn't select any schedule - instead, she clicks "Back" and explores the Software Development program again with new insights.

Total exploration time: 40 minutes. Sarah has a much clearer understanding of both programs, their structures, and how her first semester might look in each. She feels confident making an informed decision about program declaration.

**Requirements Revealed by This Journey:**
- Exploratory mode without commitment to a schedule
- Clear program structure visualization
- Educational value in understanding academic paths
- AI guidance on cross-program considerations
- Back-and-forth exploration capability
- Non-linear user journey (exploration without completion)

---

### Journey Requirements Summary

**Core Capabilities Required:**

1. **Visual Course Discovery**
   - Interactive grid with subjects × levels
   - Prerequisite and availability guidance
   - Clear visual feedback on course status

2. **Dual Course Selection Paths**
   - Visual grid for new/exploratory students
   - "Choose Your Own Courses" manual selection for experienced students
   - Seamless switching between paths

3. **Conversational AI Interface**
   - Natural language constraint understanding
   - Context-aware prompts and clarifications
   - Educational guidance (cross-program considerations, etc.)

4. **AI Schedule Optimization**
   - Fast generation of multiple schedule options
   - Respect for complex time constraints (work shifts, etc.)
   - Intelligent explanations for each option

5. **Schedule Carousel Interface**
   - Easy cycling between options
   - Clear visual comparison
   - AI-generated advantage/disadvantage descriptions

6. **Exploratory Mode Support**
   - Ability to explore without committing
   - Back-and-forth navigation
   - Educational value in understanding academic paths

7. **Performance Critical Paths**
   - Lightning-fast selection (< 2 minutes) for time-critical scenarios
   - Rapid AI optimization (< 10 seconds)
   - Instant visual feedback

8. **Developer Tools (Post-MVP)**
   - Configuration for course catalog updates
   - Analytics dashboard for usage insights
   - Debug/logging capabilities for troubleshooting

## Web App Specific Requirements

### Project-Type Overview

ScheduleGPT is a Single Page Application (SPA) designed for seamless, app-like user experience without page reloads. The application focuses on delivering an intuitive course planning and optimization interface for university students through visual grid navigation and conversational AI interaction.

The product relies on word-of-mouth adoption rather than search engine discovery, with no requirements for public SEO or external accessibility compliance. Performance and responsive design are critical for user satisfaction during time-sensitive course selection periods.

---

### Technical Architecture Considerations

**Frontend (SPA):**
- Single page load with dynamic view transitions
- Client-side state management for all application views
- No URL-based routing between views (all views within single page)
- Smooth view transitions without browser refreshes

**Backend (Simple API Server):**
- Lightweight API server for data access
- REST or GraphQL API endpoints
- No authentication required (MVP)
- Mock course data stored in database
- Prepares architecture for future real-data integration

**Real-Time Interaction:**
- Instant visual feedback on grid course selection
- Real-time AI chat interface updates
- Immediate carousel navigation between schedule options
- Zero lag on all user interactions

**Data Architecture (MVP):**
- **Database:** PostgreSQL with Prisma ORM
- **Data Source:** Fictional/mock course catalog
- **API Layer:** NestJS framework with TypeScript
- **Future Ready:** Architecture supports switching to real school data

**Browser Support Strategy:**
- **Modern Browsers Only:** Chrome, Firefox, Safari, Edge (latest stable versions)
- **No Legacy Support:** IE11 and older browsers intentionally excluded
- **Mobile Browsers:** iOS Safari, Android Chrome supported
- **Update Policy:** Support current browser version and 2 previous versions

**Rationale:** Focusing on modern browsers allows leveraging modern JavaScript features, CSS capabilities, and performance optimizations without maintaining polyfills for legacy browsers.

---

### Technology Stack Considerations

**Backend (NestJS API Server):**
- **Framework:** NestJS (TypeScript-based, opinionated structure)
- **Database:** PostgreSQL
- **ORM:** Prisma (type-safe database access)
- **API Design:** REST endpoints with JSON responses
- **Future Prep:** Modular architecture supports swapping mock data for real school API

**NestJS Advantages:**
- Built-in dependency injection
- Modular architecture (controllers, services, modules)
- TypeScript support out-of-the-box
- Scalable and maintainable structure
- Easy testing framework integration

**Prisma ORM:**
- Type-safe database queries
- Automatic schema migrations
- Great TypeScript integration
- Easy database seeding with mock data

**Frontend (Svelte SPA):**
- **Framework:** Svelte (compiler-based, minimal runtime)
- **Advantages:**
  - Smaller bundle sizes than React/Vue
  - Built-in reactivity without virtual DOM
  - Better performance for grid interactions
  - Simpler mental model for state management
- **Language:** English only UI, no French support (MVP)

**Svelte vs Alternatives:**
- Faster than React (no virtual DOM overhead)
- Smaller bundles (better for 2-second load target)
- Simpler state management for SPA views
- Easier to achieve zero-lag grid interactions

**Database (PostgreSQL):**
- **Advantages:**
  - Structured relational data for course catalog
  - Strong ACID compliance
  - Excellent Prisma support
  - Easy to scale when needed
- **Schema:** Courses, programs, prerequisites (relational model)

**API Architecture (MVP):**

**NestJS Module Structure:**
\`\`\`src/
├── modules/
│   ├── programs/
│   │   ├── programs.controller.ts
│   │   ├── programs.service.ts
│   │   ├── programs.module.ts
│   │   └── dto/
│   ├── courses/
│   │   ├── courses.controller.ts
│   │   ├── courses.service.ts
│   │   ├── courses.module.ts
│   │   └── dto/
│   └── optimization/
│       ├── optimization.controller.ts
│       ├── optimization.service.ts
│       ├── optimization.module.ts
│       └── dto/
├── database/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
└── main.ts\`\`\`

**Core Endpoints:**
\`\`\`
GET  /api/programs                      - List of available programs
GET  /api/programs/:id/courses          - Courses for specific program
GET  /api/courses/:id/details          - Detailed course information
POST /api/optimization/generate-schedules  - AI schedule optimization
\`\`\`

**API Features:**
- NestJS decorators for routing and validation
- Prisma for type-safe database queries
- DTOs (Data Transfer Objects) for request/response validation
- CORS enabled for frontend-backend communication
- No authentication middleware (MVP)
- Optional rate limiting for AI optimization endpoint
- Exception filters for consistent error handling

**State Management:**
- **Frontend:** Svelte stores for component state
- **Minimal global state:** Selected courses, preferences
- **Backend:** Stateless API (MVP), no session management
- **Data Source:** Mock database seeded with Prisma

**Language & Localization:**
- **Interface Language:** English only
- **No Bilingual Support:** No French translation (MVP)
- **Database Content:** English course names, descriptions, AI explanations
- **Rationale:** Focus on English-speaking university students, reduce complexity for MVP

**Build Optimization:**
- **Svelte:** Compiler optimization (tree-shaking built-in)
- **NestJS:** Webpack/Vite configuration for production bundles
- **Prisma:** Query optimization and connection pooling
- **Asset Delivery:** CDN for static files
- **Browser Caching:** Cache headers for API responses

**Monitoring:**
- **Frontend:** Performance monitoring (Svelte dev tools in production, Lighthouse)
- **Backend:** NestJS logger, API response time tracking
- **Database:** Prisma query performance tracking
- **Error Tracking:** Sentry or similar (both frontend and backend)

**Development Tools:**
- **Backend:** 
  - NestJS CLI for project scaffolding
  - Hot module replacement (NestJS watch mode)
  - TypeScript strict mode
- **Frontend:**
  - Vite for development (Svelte)
  - Hot module replacement
  - TypeScript support
- **Testing:**
  - Jest (backend unit tests)
  - Svelte Testing Library (frontend component tests)
  - Cypress (E2E tests)
- **Infrastructure:**
  - Docker for consistent development environment
  - Docker Compose for PostgreSQL + NestJS
  - Prisma Migrate for schema updates

---

### Browser Matrix & Compatibility

| Browser Type | Supported Versions | Notes |
|--------------|-------------------|--------|
| Chrome | Latest, Previous 2 versions | Primary target browser |
| Firefox | Latest, Previous 2 versions | Full feature support |
| Safari | Latest, Previous 2 versions (macOS, iOS) | Mobile and desktop support |
| Edge | Latest, Previous 2 versions | Full feature support |
| IE11 | Not supported | Modern browser policy |
| Legacy browsers | Not supported | Modern browser policy |

**Mobile Browser Support:**
- iOS Safari (latest 2 versions)
- Android Chrome (latest 2 versions)
- Touch-optimized interactions for grid and carousel
- Responsive design adapts to mobile viewport

---

### Responsive Design Strategy

**Breakpoints:**
- **Mobile:** < 640px - Stack grid columns vertically, single carousel view
- **Tablet:** 640px - 1024px - Condensed grid, full carousel
- **Desktop:** > 1024px - Full grid interface, optimal carousel experience

**Grid Responsiveness:**
- Mobile: Subjects stacked, each with vertical level list
- Tablet: Compact grid with horizontal scrolling if needed
- Desktop: Full subjects × levels grid visible at once

**Touch Interaction:**
- Tap-optimized course selection on grid cells
- Swipe gestures for carousel navigation on mobile
- Large touch targets (minimum 44×44px)
- Haptic feedback where supported

---

### Performance Targets

**Page Performance:**
- Initial page load: < 2 seconds on 3G connection
- First contentful paint: < 1.5 seconds
- Time to interactive: < 2.5 seconds

**Interaction Performance:**
- Grid cell selection: < 50ms visual feedback
- AI chat message processing: < 200ms acknowledgment
- Carousel transition: < 100ms smooth animation
- Schedule option generation: < 10 seconds total

**Asset Optimization:**
- Lazy loading for course descriptions
- Optimized images and icons (WebP format)
- Minified and gzipped JavaScript bundles
- CSS minification and critical CSS extraction

---

### SEO Strategy

**Minimal SEO Approach:**
- **Primary Distribution:** Word-of-mouth, direct links
- **Public Access:** Application available publicly but not discovery-focused
- **No Search Optimization:** No investment in SEO technical requirements
- **No Meta Tags:** Basic meta tags for browser display only
- **No Structured Data:** Not targeting search engines

**Rationale:** ScheduleGPT is a specialized tool for university students discovered through peer recommendations. Investing in SEO would not significantly impact user acquisition. Focus remains on user experience and performance.

**Basic Meta Tags:**
- Page title: "ScheduleGPT - Optimize Your Course Schedule"
- Meta description: Simple description for browser tab display
- Favicon for browser tab identification
- Apple touch icon for iOS home screen bookmark

---

### Accessibility Strategy

**Inclusive Design Approach:**
- **Goal:** "Anyone can access" without formal compliance requirements
- **No Sensitive Data:** No personal data requiring WCAG AA/AAA compliance
- **Student Population:** Diverse but not legally mandated accessibility

**Basic Accessibility Practices:**
- Keyboard navigation support (Tab, Enter, Arrow keys)
- Screen reader compatible HTML structure
- High contrast ratios for visual elements
- Clear focus indicators on interactive elements
- Alt text for icons and images
- Semantic HTML markup
- Font scaling support (up to 200%)
- Color-blind friendly color schemes

**Formal Compliance:**
- **WCAG 2.1:** Not required (no legal mandate)
- **WCAG 2.1 AA:** Recommended baseline but not mandatory
- **WCAG 2.1 AAA:** Not targeted (not necessary for user base)

**Rationale:** While formal WCAG compliance is not legally required, implementing baseline accessibility best practices ensures that the tool is usable by students with various needs while avoiding over-engineering for compliance that doesn't add user value.

---

### Implementation Considerations

**Technology Stack Summary:**
- **Backend:** NestJS + TypeScript
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Frontend:** Svelte + TypeScript
- **Build Tools:** Vite (Svelte) + NestJS CLI (backend)

**Database Schema Design (MVP):**
- **Programs:** Academic programs (Software Development, Computer Science, etc.)
- **Courses:** Course catalog with levels, prerequisites, subjects
- **CourseDetails:** Course descriptions, credits, availability
- **Prerequisites:** Relationship between courses (CourseLevel requires PrerequisiteLevel)
- **Availability:** Mock seat counts for demonstration

**Enhanced Mock Data Seeding:**

The mock data must be comprehensive, consistent, and realistic. All data relationships must be properly maintained across programs, courses, professors, and schedules.

**Data Structure Requirements:**

- **Programs:** Academic programs (Software Development, Computer Science, Web Development, Data Science, etc.)
- **Courses:** Complete course catalog with levels, prerequisites, subjects, and credits
- **Professors:** Instructor data with ratings, departments, and course assignments
- **CourseDetails:** Full course information including descriptions, schedules, classrooms
- **Prerequisites:** Strict relationships between courses (CourseLevel requires PrerequisiteLevel)
- **Program-Course Mapping:** Each program contains only its relevant courses (no cross-program pollution)
- **Consistency:** All data must be logically consistent (schedules match course assignments, professors teach their assigned courses, prerequisites form valid academic paths)

**Mock Data Specifications:**

**Programs (6 total minimum):**
- Each program has unique ID, name, description, and list of courses
- Programs are independent - no shared course data between programs
- Each program has 12-20 courses across levels 1-3

**Course Data Structure (per program):**
```typescript
interface Course {
  id: string;                    // Unique identifier (e.g., "SD-WEB-101")
  programId: string;             // Parent program reference
  code: string;                  // Course code (e.g., "WEB-101")
  name: string;                  // Full course name
  subject: string;               // Subject category (e.g., "Web Development")
  level: 1 | 2 | 3;              // Academic level
  credits: number;               // Credit value (1-4)
  description: string;           // Course description
  professorId: string;           // Assigned professor
  schedule: {
    day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';
    startTime: string;           // Format: "08:00"
    endTime: string;             // Format: "09:30"
    classroom: string;           // Room number
  }[];
  prerequisites: string[];       // Array of prerequisite course IDs
  available: boolean;            // Enrollment status
  seatsTotal: number;            // Total seats
  seatsAvailable: number;        // Available seats
}
```

**Professor Data Structure:**
```typescript
interface Professor {
  id: string;                    // Unique identifier
  firstName: string;             // First name
  lastName: string;              // Last name
  department: string;            // Academic department
  rating: number;                // Rating score (0.0 - 5.0)
  ratingCount: number;           // Number of ratings received
  office: string;                // Office location
  email: string;                 // Contact email
  bio: string;                   // Brief professor biography
  courses: string[];             // Array of course IDs taught
}
```

**Professor Rating Display:**
- Rating displayed prominently on course cards and schedule views
- Rating shown as numeric value (e.g., "4.2/5") with optional star visualization
- Rating visible WITHOUT hover interaction (visible by default)
- Rating count provides context (e.g., "4.2/5 (127 reviews)")

**Program-Course Relationship Rules:**
- Each program maps to a unique set of courses
- Courses are NOT shared between programs (prevents data pollution)
- Programs with similar names (e.g., "Web Development" vs "Software Development") have distinct course catalogs
- Prerequisites within a program reference only courses in that same program
- Course IDs include program prefix for easy identification (e.g., "WD-" for Web Development, "SD-" for Software Development)

**Seed Data Requirements:**
- Prisma seed script populates all tables with consistent data
- Minimum 6 academic programs with realistic names
- Minimum 15-20 courses per program (levels 1-3)
- Minimum 8-12 professors with varied ratings (1.5 - 5.0 range)
- All professor-course assignments are consistent
- All schedule times are within 8:00 - 19:00 range
- All prerequisites form valid academic paths

**Data Consistency Validation:**
- No orphaned courses (all courses belong to a program)
- No unassigned professors (all professors teach at least one course)
- No schedule conflicts in mock data (courses don't overlap in same room/time)
- Prerequisites reference existing courses within the same program
- All course times are within valid business hours (8:00-19:00)

**API Response Formats:**

```json
{
  "programs": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "courseCount": 15
    }
  ],
  "professors": [
    {
      "id": "string",
      "firstName": "string",
      "lastName": "string",
      "department": "string",
      "rating": 4.2,
      "ratingCount": 127,
      "office": "string",
      "email": "string",
      "bio": "string",
      "courses": ["courseId1", "courseId2"]
    }
  ],
  "courses": [
    {
      "id": "string",
      "programId": "string",
      "code": "string",
      "subject": "string",
      "level": 1,
      "name": "string",
      "description": "string",
      "credits": 3,
      "professor": {
        "id": "string",
        "firstName": "string",
        "lastName": "string",
        "rating": 4.2,
        "ratingCount": 127
      },
      "schedule": [
        {
          "day": "monday",
          "startTime": "08:00",
          "endTime": "09:30",
          "classroom": "A101"
        }
      ],
      "prerequisites": ["courseId1", "courseId2"],
      "available": true,
      "seatsTotal": 30,
      "seatsAvailable": 12
    }
  ],
  "optimizedSchedules": [
    {
      "scheduleId": "string",
      "scheduleName": "Option A",
      "courses": [
        {
          "courseId": "string",
          "courseCode": "WEB-101",
          "courseName": "Introduction to Web Development",
          "day": "monday",
          "startTime": "08:00",
          "endTime": "09:30",
          "classroom": "A101",
          "professorRating": 4.2,
          "professorName": "Dr. Smith"
        }
      ],
      "weeklyGrid": {
        "monday": [
          {"startTime": "08:00", "endTime": "09:30", "courses": ["WEB-101"]},
          {"startTime": "09:30", "endTime": "11:00", "courses": []},
          {"startTime": "11:00", "endTime": "12:30", "courses": ["CS-101"]},
          {"startTime": "12:30", "endTime": "14:00", "courses": []},
          {"startTime": "14:00", "endTime": "15:30", "courses": []},
          {"startTime": "15:30", "endTime": "17:00", "courses": []}
        ],
        "tuesday": [],
        "wednesday": [],
        "thursday": [],
        "friday": []
      },
      "aiJustification": "This schedule minimizes morning classes and gives you Fridays off. All your selected courses are included with no conflicts. Professor Smith (4.2/5 rating) teaches WEB-101, and the 2-hour break between 11:00 and 14:00 gives you time for lunch and study.",
      "aiJustificationExpanded": "Extended justification with more details about each course, professor ratings comparison, and why this schedule was chosen over alternatives...",
      "advantages": ["No morning classes on Tuesday/Thursday", "Friday completely free", "Professor Smith has excellent reviews", "2-hour lunch break"],
      "disadvantages": ["One 8:00 AM class on Monday", "Long day on Wednesday (8:00-17:00)"],
      "totalCredits": 15,
      "confidenceScore": 0.92
    }
  ]
}
```

**AI Data Format Specification:**

The system must provide course combinations to the AI in a structured format that enables intelligent decision-making. This format ensures the AI can evaluate schedules based on constraints, preferences, and optimization criteria.

**AI Input Format:**
```json
{
  "userConstraints": {
    "hardConstraints": [
      {"type": "time_blocked", "day": "friday", "allDay": true},
      {"type": "time_blocked", "day": "monday", "startTime": "08:00", "endTime": "10:00"}
    ],
    "softConstraints": [
      {"type": "prefer_no_morning", "weight": 0.8},
      {"type": "prefer_friday_off", "weight": 0.6},
      {"type": "avoid_back_to_back", "weight": 0.4}
    ]
  },
  "selectedCourses": [
    {
      "id": "WEB-101",
      "name": "Introduction to Web Development",
      "credits": 3,
      "professorRating": 4.2,
      "hasGoodProfessor": true,
      "prerequisitesSatisfied": true
    }
  ],
  "optimizationGoals": [
    "minimize_morning_classes",
    "maximize_professor_quality",
    "minimize_gaps",
    "distribute_c Load, read the full file and then execute `steps/step-01-init.md` to begin the workflow.ourses"
  ]
}
```

**AI Output Format:**
```json
{
  "schedules": [
    {
      "scheduleId": "unique-id",
      "courses": [...],
      "weeklyGrid": {...},
      "aiJustification": "Short summary (2-3 sentences)",
      "aiJustificationExpanded": "Full detailed explanation",
      "advantages": [...],
      "disadvantages": [...],
      "confidenceScore": 0.0-1.0,
      "constraintCompliance": {
        "hardConstraintsMet": true,
        "softConstraintsScore": 0.85
      }
    }
  ],
  "metadata": {
    "totalSchedulesGenerated": 15,
    "evaluationCriteria": {...},
    "processingTimeMs": 2500
  }
}
```

**AI Optimization Criteria:**
- **Hard Constraints:** Must be satisfied (time blocks, specific professor avoidances)
- **Soft Constraints:** Weighted preferences (morning classes, gaps, professor ratings)
- **Professor Quality:** Consider professor ratings in optimization
- **Schedule Balance:** Avoid extremely long days, prefer distributed courses
- **Confidence Score:** AI provides confidence score for each schedule option

**Error Handling Strategy:**
- Consistent error response format from NestJS
- Frontend error boundaries for graceful failures
- Retry logic for failed API calls (with user notification)
- Clear user-friendly error messages (not technical jargon)

**Deployment Strategy (MVP):**
- **Frontend:** Vercel or Netlify (static hosting)
- **Backend:** Railway, Render, or Vercel Serverless Functions
- **Database:** Supabase, Neon, or Railway PostgreSQL
- **Environment Variables:** Secure handling for database URL, API keys
- **CI/CD:** GitHub Actions for automated deployment

**Developer Tools (Post-MVP):**

**Course Catalog Management:**
- Prisma seed file updates for course data
- Simple JSON configuration for course catalog
- Future: Admin interface for course catalog updates
- Version control for course data changes

**Analytics Dashboard:**
- Anonymous user flow tracking
- Common course selection patterns
- Performance metrics dashboard
- AI optimization success rates
- No personally identifiable information

**Debug Capabilities:**
- Svelte dev tools for state debugging
- Prisma Studio for database inspection
- NestJS logging with optional remote forwarding
- Error boundary reporting
- Console logging with optional remote forwarding

---

### Technical Constraints & Assumptions

**MVP Constraints:**
- **Authentication:** Not required for core planning features
- **Database:** PostgreSQL with Prisma ORM, seeded with comprehensive mock data
- **Backend:** NestJS API server (lightweight, not complex)
- **Frontend:** Svelte SPA with English-only interface
- **External Integrations:** No real school data, no Google Calendar (MVP)
- **Data Freshness:** Static mock data (no real-time updates)
- **Language:** English only, no French localization (MVP)
  - **Mock Data Requirements:**
    - Complete professor data with ratings (8-12 professors minimum)
    - Program-specific course catalogs (no cross-program pollution)
    - Consistent schedule data (8:00-19:00)
    - Valid prerequisite relationships within programs
    - AI-optimized data format for schedule generation

**Technology Stack:**
- **Backend:** NestJS + TypeScript
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Frontend:** Svelte + TypeScript
- **Build Tools:** Vite (Svelte) + NestJS CLI (backend)

**Future Architecture Readiness:**
- NestJS modular architecture supports real school API integration
- Prisma schema extensible for real course catalog
- Clear separation between mock data seed and API service layer
- Database migrations support schema evolution
- TypeScript full-stack for type safety across layers
- API structure supports adding authentication (future Google Calendar)
- Frontend state management scalable for user authentication (future)

**Assumptions:**
- Users have modern browsers with JavaScript enabled
- Internet connectivity during use (no offline mode required for MVP)
- Users can read and interact in English
- Users understand basic university course selection concepts
- Backend can be deployed to simple hosting (Vercel, Railway, Render, etc.)
- PostgreSQL can be hosted (Supabase, Neon, Railway, etc.)
- AI optimization API can be called from frontend (no complex authentication flow)

## Web App Specific Requirements

### Project-Type Overview

ScheduleGPT is a Single Page Application (SPA) designed for seamless, app-like user experience without page reloads. The application focuses on delivering an intuitive course planning and optimization interface for university students through visual grid navigation and conversational AI interaction.

The product relies on word-of-mouth adoption rather than search engine discovery, with no requirements for public SEO or external accessibility compliance. Performance and responsive design are critical for user satisfaction during time-sensitive course selection periods.

---

### Technical Architecture Considerations

**Frontend (Svelte SPA):**
- Single page load with dynamic view transitions
- Client-side state management for all application views
- No URL-based routing between views (all views within single page)
- Smooth view transitions without browser refreshes

**Backend (NestJS API Server):**
- Lightweight API server for data access
- REST endpoints with JSON responses
- No authentication required (MVP)
- Mock course data stored in PostgreSQL via Prisma ORM
- Prepares architecture for future real-data integration

**Real-Time Interaction:**
- Instant visual feedback on grid course selection
- Real-time AI chat interface updates
- Immediate carousel navigation between schedule options
- Zero lag on all user interactions

**Data Architecture (MVP):**
- **Database:** PostgreSQL
- **ORM:** Prisma (type-safe database access)
- **Data Source:** Fictional/mock course catalog
- **API Layer:** NestJS framework (TypeScript-based)
- **Future Ready:** Architecture supports switching to real school data

**Browser Support Strategy:**
- **Modern Browsers Only:** Chrome, Firefox, Safari, Edge (latest stable versions)
- **No Legacy Support:** IE11 and older browsers intentionally excluded
- **Mobile Browsers:** iOS Safari, Android Chrome supported
- **Update Policy:** Support current browser version and 2 previous versions

**Rationale:** Focusing on modern browsers allows leveraging modern JavaScript features, CSS capabilities, and performance optimizations without maintaining polyfills for legacy browsers.

---

### Browser Matrix & Compatibility

| Browser Type | Supported Versions | Notes |
|--------------|-------------------|--------|
| Chrome | Latest, Previous 2 versions | Primary target browser |
| Firefox | Latest, Previous 2 versions | Full feature support |
| Safari | Latest, Previous 2 versions (macOS, iOS) | Mobile and desktop support |
| Edge | Latest, Previous 2 versions | Full feature support |
| IE11 | Not supported | Modern browser policy |
| Legacy browsers | Not supported | Modern browser policy |

**Mobile Browser Support:**
- iOS Safari (latest 2 versions)
- Android Chrome (latest 2 versions)
- Touch-optimized interactions for grid and carousel
- Responsive design adapts to mobile viewport

---

### Responsive Design Strategy

**Breakpoints:**
- **Mobile:** < 640px - Stack grid columns vertically, single carousel view
- **Tablet:** 640px - 1024px - Condensed grid, full carousel
- **Desktop:** > 1024px - Full grid interface, optimal carousel experience

**Grid Responsiveness:**
- Mobile: Subjects stacked, each with vertical level list
- Tablet: Compact grid with horizontal scrolling if needed
- Desktop: Full subjects × levels grid visible at once

**Touch Interaction:**
- Tap-optimized course selection on grid cells
- Swipe gestures for carousel navigation on mobile
- Large touch targets (minimum 44×44px)
- Haptic feedback where supported

---

### Performance Targets

**Page Performance:**
- Initial page load: < 2 seconds on 3G connection
- First contentful paint: < 1.5 seconds
- Time to interactive: < 2.5 seconds

**Interaction Performance:**
- Grid cell selection: < 50ms visual feedback
- AI chat message processing: < 200ms acknowledgment
- Carousel transition: < 100ms smooth animation
- Schedule option generation: < 10 seconds total

**Asset Optimization:**
- Lazy loading for course descriptions
- Optimized images and icons (WebP format)
- Minified and gzipped JavaScript bundles
- Svelte compiler optimization (tree-shaking built-in)
- CSS minification and critical CSS extraction

---

### SEO Strategy

**Minimal SEO Approach:**
- **Primary Distribution:** Word-of-mouth, direct links
- **Public Access:** Application available publicly but not discovery-focused
- **No Search Optimization:** No investment in SEO technical requirements
- **No Meta Tags:** Basic meta tags for browser display only
- **No Structured Data:** Not targeting search engines

**Rationale:** ScheduleGPT is a specialized tool for university students discovered through peer recommendations. Investing in SEO would not significantly impact user acquisition. Focus remains on user experience and performance.

**Basic Meta Tags:**
- Page title: "ScheduleGPT - Optimize Your Course Schedule"
- Meta description: Simple description for browser tab display
- Favicon for browser tab identification
- Apple touch icon for iOS home screen bookmark

---

### Accessibility Strategy

**Inclusive Design Approach:**
- **Goal:** "Anyone can access" without formal compliance requirements
- **No Sensitive Data:** No personal data requiring WCAG AA/AAA compliance
- **Student Population:** Diverse but not legally mandated accessibility

**Basic Accessibility Practices:**
- Keyboard navigation support (Tab, Enter, Arrow keys)
- Screen reader compatible HTML structure
- High contrast ratios for visual elements
- Clear focus indicators on interactive elements
- Alt text for icons and images
- Semantic HTML markup
- Font scaling support (up to 200%)
- Color-blind friendly color schemes

**Formal Compliance:**
- **WCAG 2.1:** Not required (no legal mandate)
- **WCAG 2.1 AA:** Recommended baseline but not mandatory
- **WCAG 2.1 AAA:** Not targeted (not necessary for user base)

**Rationale:** While formal WCAG compliance is not legally required, implementing baseline accessibility best practices ensures the tool is usable by students with various needs while avoiding over-engineering for compliance that doesn't add user value.

---

### Technology Stack Considerations

**Backend (NestJS API Server):**
- **Framework:** NestJS (TypeScript-based, opinionated structure)
- **Database:** PostgreSQL
- **ORM:** Prisma (type-safe database access)
- **API Design:** REST endpoints with JSON responses
- **Future Prep:** Modular architecture supports swapping mock data for real school API

**NestJS Advantages:**
- Built-in dependency injection
- Modular architecture (controllers, services, modules)
- TypeScript support out-of-the-box
- Scalable and maintainable structure
- Easy testing framework integration

**Prisma ORM:**
- Type-safe database queries
- Automatic schema migrations
- Great TypeScript integration
- Easy database seeding with mock data

**Frontend (Svelte SPA):**
- **Framework:** Svelte (compiler-based, minimal runtime)
- **Advantages:**
  - Smaller bundle sizes than React/Vue
  - Built-in reactivity without virtual DOM
  - Better performance for grid interactions
  - Simpler mental model for state management
- **Language:** English only UI, no French support (MVP)

**Svelte vs Alternatives:**
- Faster than React (no virtual DOM overhead)
- Smaller bundles (better for 2-second load target)
- Simpler state management for SPA views
- Easier to achieve zero-lag grid interactions

**Database (PostgreSQL):**
- **Advantages:**
  - Structured relational data for course catalog
  - Strong ACID compliance
  - Excellent PostgreSQL support
  - Easy to scale when needed
- **Schema:** Courses, programs, prerequisites (relational model)

**API Architecture (MVP):**

**NestJS Module Structure:**
```
src/
├── modules/
│   ├── programs/
│   │   ├── programs.controller.ts
│   │   ├── programs.service.ts
│   │   ├── programs.module.ts
│   │   └── dto/
│   ├── courses/
│   │   ├── courses.controller.ts
│   │   ├── courses.service.ts
│   │   ├── courses.module.ts
│   │   └── dto/
│   └── optimization/
│       ├── optimization.controller.ts
│       ├── optimization.service.ts
│       ├── optimization.module.ts
│       └── dto/
├── database/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
└── main.ts
```

**Core Endpoints:**
```
GET  /api/programs                      - List of available programs
GET  /api/programs/:id/courses          - Courses for specific program
GET  /api/courses/:id/details          - Detailed course information
POST /api/optimization/generate-schedules  - AI schedule optimization
```

**API Features:**
- NestJS decorators for routing and validation
- Prisma for type-safe database queries
- DTOs (Data Transfer Objects) for request/response validation
- CORS enabled for frontend-backend communication
- No authentication middleware (MVP)
- Optional rate limiting for AI optimization endpoint
- Exception filters for consistent error handling

**State Management:**
- **Frontend:** Svelte stores for component state
- **Minimal global state:** Selected courses, preferences
- **Backend:** Stateless API (MVP), no session management
- **Data Source:** Mock database seeded with Prisma

**Language & Localization:**
- **Interface Language:** English only
- **No Bilingual Support:** No French translation (MVP)
- **Database Content:** English course names, descriptions, AI explanations
- **Rationale:** Focus on English-speaking university students, reduce complexity for MVP

**Build Optimization:**
- **Svelte:** Compiler optimization (tree-shaking built-in)
- **NestJS:** Webpack/Vite configuration for production bundles
- **Prisma:** Query optimization and connection pooling
- **Asset Delivery:** CDN for static files
- **Browser Caching:** Cache headers for API responses

**Monitoring:**
- **Frontend:** Performance monitoring (Svelte dev tools in production, Lighthouse)
- **Backend:** NestJS logger, API response time tracking
- **Database:** Prisma query performance tracking
- **Error Tracking:** Sentry or similar (both frontend and backend)

**Development Tools:**
- **Backend:** 
  - NestJS CLI for project scaffolding
  - Hot module replacement (NestJS watch mode)
  - TypeScript strict mode
- **Frontend:**
  - SvelteKit or Vite for development
  - Hot module replacement
  - TypeScript support
- **Testing:**
  - Jest (backend unit tests)
  - Svelte Testing Library (frontend component tests)
  - Cypress (E2E tests)
- **Infrastructure:**
  - Docker for consistent development environment
  - Docker Compose for PostgreSQL + NestJS
  - Prisma Migrate for schema updates

---

### Implementation Considerations

**Developer Tools (Post-MVP):**

When adding developer tools for course catalog updates and analytics:

**Course Catalog Management:**
- Prisma schema for course data structure
- Seed scripts for populating mock data
- Simple JSON/YAML configuration for easy updates
- No complex admin interface required (MVP)
- Future: Admin interface for course catalog updates
- Version control for course data changes (Prisma Migrate)

**Analytics Dashboard:**
- Anonymous user flow tracking
- Common course selection patterns
- Performance metrics dashboard
- AI optimization success rates
- No personally identifiable information
- NestJS middleware for request logging

**Debug Capabilities:**
- LocalStorage inspection tool for state debugging
- AI response logging (without user PII)
- Error boundary reporting (NestJS exception filters)
- Console logging with optional remote forwarding
- Prisma query logging in development

---

### Technical Constraints & Assumptions

**MVP Constraints:**
- **Authentication:** Not required for core planning features
- **Database:** PostgreSQL with Prisma ORM, seeded with comprehensive mock data
- **Backend:** NestJS API server (not complex, but functional)
- **Frontend:** Svelte SPA with English-only interface
- **External Integrations:** No real school data, no Google Calendar (MVP)
- **Data Freshness:** Static mock data (no real-time updates)
- **Language:** English only, no French localization (MVP)

  - **Mock Data Requirements:**
    - Complete professor data with ratings (8-12 professors minimum)
    - Program-specific course catalogs (no cross-program pollution)
    - Consistent schedule data (8:00-19:00)
    - Valid prerequisite relationships within programs
    - AI-optimized data format for schedule generation
**Technology Stack:**
- **Backend:** NestJS + TypeScript
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Frontend:** Svelte + TypeScript
- **Build Tools:** Vite (Svelte) + NestJS CLI (backend)

**Future Architecture Readiness:**
- NestJS modular architecture supports real school API integration
- Prisma schema extensible for real course catalog
- Clear separation between mock data seed and API service layer
- Database migrations support schema evolution
- TypeScript full-stack for type safety across layers

**Assumptions:**
- Users have modern browsers with JavaScript enabled
- Internet connectivity during use (no offline mode required for MVP)
- Users can read and interact in English
- Users understand basic university course selection concepts
- Backend can be deployed to simple hosting (Vercel, Railway, Render, etc.)
- PostgreSQL can be hosted (Supabase, Neon, Railway, etc.)

## Web App Specific Requirements

### Project-Type Overview

ScheduleGPT is a Single Page Application (SPA) designed for seamless, app-like user experience without page reloads. The application focuses on delivering an intuitive course planning and optimization interface for university students through visual grid navigation and conversational AI interaction.

The product relies on word-of-mouth adoption rather than search engine discovery, with no requirements for public SEO or external accessibility compliance. Performance and responsive design are critical for user satisfaction during time-sensitive course selection periods.

---

### Technical Architecture Considerations

**Frontend (Svelte SPA):**
- Single page load with dynamic view transitions
- Client-side state management for all application views
- No URL-based routing between views (all views within single page)
- Smooth view transitions without browser refreshes

**Backend (NestJS API Server):**
- Lightweight API server for data access
- REST endpoints with JSON responses
- No authentication required (MVP)
- Mock course data stored in PostgreSQL database via Prisma ORM
- Prepares architecture for future real-data integration

**Real-Time Interaction:**
- Instant visual feedback on grid course selection
- Real-time AI chat interface updates
- Immediate carousel navigation between schedule options
- Zero lag on all user interactions

**Data Architecture (MVP):**
- **Database:** PostgreSQL
- **ORM:** Prisma for type-safe database access
- **Backend:** NestJS framework (TypeScript)
- **Data Source:** Fictional/mock course catalog seeded via Prisma
- **Future Ready:** Architecture supports switching to real school data

**Browser Support Strategy:**
- **Modern Browsers Only:** Chrome, Firefox, Safari, Edge (latest stable versions)
- **No Legacy Support:** IE11 and older browsers intentionally excluded
- **Mobile Browsers:** iOS Safari, Android Chrome supported
- **Update Policy:** Support current browser version and 2 previous versions

**Rationale:** Focusing on modern browsers allows leveraging modern JavaScript features, CSS capabilities, and performance optimizations without maintaining polyfills for legacy browsers.

---

### Technology Stack Considerations

**Backend (NestJS API Server):**
- **Framework:** NestJS (TypeScript-based, opinionated structure)
- **Database:** PostgreSQL
- **ORM:** Prisma (type-safe database access)
- **API Design:** REST endpoints with JSON responses
- **Future Prep:** Modular architecture supports swapping mock data for real school API

**NestJS Advantages:**
- Built-in dependency injection
- Modular architecture (controllers, services, modules)
- TypeScript support out-of-the-box
- Scalable and maintainable structure
- Easy testing framework integration

**Prisma ORM:**
- Type-safe database queries
- Automatic schema migrations
- Great TypeScript integration
- Easy database seeding with mock data

**Frontend (Svelte SPA):**
- **Framework:** Svelte (compiler-based, minimal runtime)
- **Advantages:**
  - Smaller bundle sizes than React/Vue
  - Built-in reactivity without virtual DOM
  - Better performance for grid interactions
  - Simpler mental model for state management
- **Language:** English only UI, no French support (MVP)

**Svelte vs Alternatives:**
- Faster than React (no virtual DOM overhead)
- Smaller bundles (better for 2-second load target)
- Simpler state management for SPA views
- Easier to achieve zero-lag grid interactions

**Database (PostgreSQL):**
- **Advantages:**
  - Structured relational data for course catalog
  - Strong ACID compliance
  - Excellent PostgreSQL support
  - Easy to scale when needed
- **Schema:** Courses, programs, prerequisites (relational model)

**API Architecture (MVP):**

**NestJS Module Structure:**
```
src/
├── modules/
│   ├── programs/
│   │   ├── programs.controller.ts
│   │   ├── programs.service.ts
│   │   ├── programs.module.ts
│   │   └── dto/
│   ├── courses/
│   │   ├── courses.controller.ts
│   │   ├── courses.service.ts
│   │   ├── courses.module.ts
│   │   └── dto/
│   └── optimization/
│       ├── optimization.controller.ts
│       ├── optimization.service.ts
│       ├── optimization.module.ts
│       └── dto/
├── database/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
└── main.ts
```

**Core Endpoints:**
```
GET  /api/programs                      - List of available programs
GET  /api/programs/:id/courses          - Courses for specific program
GET  /api/courses/:id/details          - Detailed course information
POST /api/optimization/generate-schedules  - AI schedule optimization
```

**API Features:**
- NestJS decorators for routing and validation
- Prisma for type-safe database queries
- DTOs (Data Transfer Objects) for request/response validation
- CORS enabled for frontend-backend communication
- No authentication middleware (MVP)
- Optional rate limiting for AI optimization endpoint
- Exception filters for consistent error handling

**State Management:**
- **Frontend:** Svelte stores for component state
- **Minimal global state:** Selected courses, preferences
- **Backend:** Stateless API (MVP), no session management
- **Data Source:** Mock database seeded with Prisma

**Language & Localization:**
- **Interface Language:** English only
- **No Bilingual Support:** No French translation (MVP)
- **Database Content:** English course names, descriptions, AI explanations
- **Rationale:** Focus on English-speaking university students, reduce complexity for MVP

**Build Optimization:**
- **Svelte:** Compiler optimization (tree-shaking built-in)
- **NestJS:** Webpack/Vite configuration for production bundles
- **Prisma:** Query optimization and connection pooling
- **Asset Delivery:** CDN for static files
- **Browser Caching:** Cache headers for API responses

**Monitoring:**
- **Frontend:** Performance monitoring (Svelte dev tools in production, Lighthouse)
- **Backend:** NestJS logger, API response time tracking
- **Database:** Prisma query performance tracking
- **Error Tracking:** Sentry or similar (both frontend and backend)

**Development Tools:**
- **Backend:** 
  - NestJS CLI for project scaffolding
  - Hot module replacement (NestJS watch mode)
  - TypeScript strict mode
- **Frontend:**
  - SvelteKit or Vite for development
  - Hot module replacement
  - TypeScript support
- **Testing:**
  - Jest (backend unit tests)
  - Svelte Testing Library (frontend component tests)
  - Cypress (E2E tests)
- **Infrastructure:**
  - Docker for consistent development environment
  - Docker Compose for PostgreSQL + NestJS
  - Prisma Migrate for schema updates

---

### Browser Matrix & Compatibility

| Browser Type | Supported Versions | Notes |
|--------------|-------------------|--------|
| Chrome | Latest, Previous 2 versions | Primary target browser |
| Firefox | Latest, Previous 2 versions | Full feature support |
| Safari | Latest, Previous 2 versions (macOS, iOS) | Mobile and desktop support |
| Edge | Latest, Previous 2 versions | Full feature support |
| IE11 | Not supported | Modern browser policy |
| Legacy browsers | Not supported | Modern browser policy |

**Mobile Browser Support:**
- iOS Safari (latest 2 versions)
- Android Chrome (latest 2 versions)
- Touch-optimized interactions for grid and carousel
- Responsive design adapts to mobile viewport

---

### Responsive Design Strategy

**Breakpoints:**
- **Mobile:** < 640px - Stack grid columns vertically, single carousel view
- **Tablet:** 640px - 1024px - Condensed grid, full carousel
- **Desktop:** > 1024px - Full grid interface, optimal carousel experience

**Grid Responsiveness:**
- Mobile: Subjects stacked, each with vertical level list
- Tablet: Compact grid with horizontal scrolling if needed
- Desktop: Full subjects × levels grid visible at once

**Touch Interaction:**
- Tap-optimized course selection on grid cells
- Swipe gestures for carousel navigation on mobile
- Large touch targets (minimum 44×44px)
- Haptic feedback where supported

---

### Performance Targets

**Page Performance:**
- Initial page load: < 2 seconds on 3G connection
- First contentful paint: < 1.5 seconds
- Time to interactive: < 2.5 seconds

**Interaction Performance:**
- Grid cell selection: < 50ms visual feedback
- AI chat message processing: < 200ms acknowledgment
- Carousel transition: < 100ms smooth animation
- Schedule option generation: < 10 seconds total

**Asset Optimization:**
- Lazy loading for course descriptions
- Optimized images and icons (WebP format)
- Minified and gzipped JavaScript bundles
- CSS minification and critical CSS extraction

---

### SEO Strategy

**Minimal SEO Approach:**
- **Primary Distribution:** Word-of-mouth, direct links
- **Public Access:** Application available publicly but not discovery-focused
- **No Search Optimization:** No investment in SEO technical requirements
- **No Meta Tags:** Basic meta tags for browser display only
- **No Structured Data:** Not targeting search engines

**Rationale:** ScheduleGPT is a specialized tool for university students discovered through peer recommendations. Investing in SEO would not significantly impact user acquisition. Focus remains on user experience and performance.

**Basic Meta Tags:**
- Page title: "ScheduleGPT - Optimize Your Course Schedule"
- Meta description: Simple description for browser tab display
- Favicon for browser tab identification
- Apple touch icon for iOS home screen bookmark

---

### Accessibility Strategy

**Inclusive Design Approach:**
- **Goal:** "Anyone can access" without formal compliance requirements
- **No Sensitive Data:** No personal data requiring WCAG AA/AAA compliance
- **Student Population:** Diverse but not legally mandated accessibility

**Basic Accessibility Practices:**
- Keyboard navigation support (Tab, Enter, Arrow keys)
- Screen reader compatible HTML structure
- High contrast ratios for visual elements
- Clear focus indicators on interactive elements
- Alt text for icons and images
- Semantic HTML markup
- Font scaling support (up to 200%)
- Color-blind friendly color schemes

**Formal Compliance:**
- **WCAG 2.1:** Not required (no legal mandate)
- **WCAG 2.1 AA:** Recommended baseline but not mandatory
- **WCAG 2.1 AAA:** Not targeted (not necessary for user base)

**Rationale:** While formal WCAG compliance is not legally required, implementing baseline accessibility best practices ensures the tool is usable by students with various needs while avoiding over-engineering for compliance that doesn't add user value.

---

### Developer Tools (Post-MVP)

When adding developer tools for course catalog updates and analytics:

**Course Catalog Management:**
- **Database Schema:** Prisma models for courses, programs, prerequisites
- **Seed Data:** Prisma seed file with mock course catalog
- **Admin Interface (Post-MVP):** Simple CRUD for course data
- **Version Control:** Prisma migrations for schema changes

**Analytics Dashboard (Post-MVP):**
- Anonymous user flow tracking
- Common course selection patterns
- Performance metrics dashboard
- AI optimization success rates
- No personally identifiable information

**Debug Capabilities:**
- Prisma Studio for database inspection
- Svelte dev tools for state debugging
- NestJS logger for API debugging
- Error boundary reporting
- Console logging with optional remote forwarding

---

### Technical Constraints & Assumptions

**MVP Constraints:**
- **Authentication:** Not required for core planning features
- **Database:** PostgreSQL with Prisma ORM, seeded with comprehensive mock data
- **Backend:** NestJS API server (not complex, but functional)
- **Frontend:** Svelte SPA with English-only interface
- **External Integrations:** No real school data, no Google Calendar (MVP)
- **Data Freshness:** Static mock data (no real-time updates)
- **Language:** English only, no French localization (MVP)
  - **Mock Data Requirements:**
    - Complete professor data with ratings (8-12 professors minimum)
    - Program-specific course catalogs (no cross-program pollution)
    - Consistent schedule data (8:00-19:00)
    - Valid prerequisite relationships within programs
    - AI-optimized data format for schedule generation

**Technology Stack:**
- **Backend:** NestJS + TypeScript
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Frontend:** Svelte + TypeScript
- **Build Tools:** Vite (Svelte) + NestJS CLI (backend)

**Future Architecture Readiness:**
- NestJS modular architecture supports real school API integration
- Prisma schema extensible for real course catalog
- Clear separation between mock data seed and API service layer
- Database migrations support schema evolution
- TypeScript full-stack for type safety across layers

**Assumptions:**
- Users have modern browsers with JavaScript enabled
- Internet connectivity during use (no offline mode required for MVP)
- Users can read and interact in English
- Users understand basic university course selection concepts
- Backend can be deployed to simple hosting (Vercel, Railway, Render, etc.)
- PostgreSQL can be hosted (Supabase, Neon, Railway, etc.)


## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** Experience MVP - Deliver the key user experience (visual grid + AI optimization) with solid, basic functionality that validates core value proposition while maintaining lean development scope.

**Resource Requirements:**
- Small development team (1-2 developers) feasible for MVP
- Single full-stack developer with NestJS/Svelte capability possible for initial MVP
- Technology stack uses mature, well-documented technologies to minimize risk
- Backend structure simple but extensible for future growth

**Rationale:** ScheduleGPT aims to prove that visual grid interface + conversational AI can reduce course selection time by 50-66%. The MVP focuses on delivering this core experience reliably without over-engineering features that will be validated later (extension, calendar, personalization).

---

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
1. ✅ Thomas (new student) - Visual grid guidance experience
2. ✅ Amina (experienced) - Fast "Choose Your Own Courses" experience
3. ✅ Carlos (time-critical) - Lightning-fast selection & optimization experience
4. ✅ Sarah (explorer) - Exploratory mode without commitment

**Must-Have Capabilities:**

**User Interface (5 Views):**
1. **View 1 - Program Selection:**
   - Dropdown/searchable list of programs (Software Development, etc.)
   - Automatic progression to Course Selection
   - No "Back" button (first step)

2. **View 2 - Course Selection (Visual Grid):**
   - Interactive grid (subjects × levels)
   - Visual feedback: selected (green), available (neutral), unavailable (gray)
   - Dual path: visual grid OR "Choose Your Own Courses" button
   - "Back" button to Program Selection

3. **View 3 - Preference Description (AI Chat):**
   - Conversational AI interface
   - Natural language constraint input
   - AI prompts and clarifications
   - "Back" button to Course Selection
   - "Generate Schedules" button

4. **View 4 - AI Processing Animation:**
   - "AI at work" animated visualization
   - Progress indicators
   - No "Back" button (processing state)
   - Auto-transition to Results

5. **View 5 - Schedule Results (Carousel):**
   - Modern carousel interface with left/right hints
   - Weekly calendar preview per option
   - AI-generated advantage/disadvantage explanations
   - Cyclable navigation (← →)
   - "Back" button to Preference Description

**Core Functionality:**
- Program selection from predefined list
- Visual grid interface with prerequisite guidance
- Dual course selection paths (visual grid OR manual selection)
- Conversational AI interface for preferences/constraints
- AI-powered schedule optimization (multiple options)
- Weekly calendar view with cyclable alternatives
- AI explanations per option
- Zero authentication

**Technical Architecture (MVP):**
- Frontend: Svelte SPA with 5 views, no page reloads
- Backend: NestJS API server (simple, not complex)
- Database: PostgreSQL with Prisma ORM
- Data: Mock/fictional course catalog seeded via Prisma
- Build: Vite for Svelte, NestJS CLI for backend
- Testing: Jest (unit), Cypress (E2E)
- Deployment: Simple hosting (Vercel, Railway, etc.)

**MVP Out of Scope:**
- Browser extension for automated registration
- Google Calendar integration
- User accounts and authentication
- Real school data integration
- Historical course selection tracking
- Email-based user tracking
- Prerequisite-aware recommendations based on user history

**MVP Success Criteria:**
- Selection time ≤ 20 minutes with grid + AI optimization
- Intuitive, modern interface requiring no documentation
- Zero blocking bugs during usage
- Users express satisfaction and intent to reuse
- Performance: < 2s page load, < 10s AI optimization response

---

### Post-MVP Features

**Phase 2 (Post-MVP - Growth):**

1. **Browser Extension for Automated Registration**
   - Chrome/Firefox extension integrated with ScheduleGPT
   - QR code-based schedule transfer from web app to extension
   - Direct navigation to institutional registration site
   - Automated course selection on school registration portal
   - JSON-based schedule data transfer
   - Manual copy-paste fallback for QR compatibility

2. **Google Calendar Integration**
   - True Google Calendar API integration (not just .ics export)
   - OAuth2 authentication flow
   - Email collection during calendar authorization
   - Automatic schedule export to user's Google Calendar
   - Real-time calendar sync if schedule changes

3. **User Tracking & Personalization**
   - Email-based user identification from Google Calendar auth
   - Semester-by-semester course history tracking
   - Prerequisite completion tracking
   - Personalized course recommendations based on academic history
   - Persistent user profiles (with authentication)

**Phase 2 Success Criteria:**
- Extension adoption rate > 60% of ScheduleGPT users
- Registration time reduced to < 5 minutes with extension
- Google Calendar export rate > 50%
- User tracking enables personalized recommendations
- Improved user satisfaction from end-to-end experience

**Phase 3 (Expansion - Long-term Vision):**

1. **Seamless Extension↔Platform Communication**
   - Direct API communication between browser extension and ScheduleGPT platform
   - No QR code or copy-paste required
   - Real-time bidirectional data sync
   - Unified authentication across platform and extension

2. **Intelligent Course Recommendations**
   - AI-powered course suggestions based on completed prerequisites
   - Predictive recommendations for future semesters
   - Academic path optimization across entire degree program
   - Context-aware suggestions considering GPA, career goals

3. **Academic Progress Dashboard**
   - Visual degree progress tracker
   - Credit accumulation visualization
   - Semester-by-semester academic timeline
   - Proactive alerts for course conflicts, prerequisites

4. **Multi-Institution Expansion**
   - Support for multiple educational institutions
   - Institution-specific configurations and course catalogs
   - Cross-school transfer credit tracking

5. **Community & Social Features**
   - Anonymous student schedule sharing (opt-in)
   - Community-curated course ratings and reviews
   - Study group formation based on shared courses
   - Peer-to-peer schedule advice

**Phase 3 Success Metrics:**
- Personalized recommendations increase relevant course selection by > 30%
- End-to-end time (planning + registration + calendar) reduced by > 75%
- Multi-institution adoption with diverse student populations
- Community features enhance user engagement and satisfaction

---

### Risk Mitigation Strategy

**Technical Risks:**

**Risk 1: AI Optimization Complexity**
- **Mitigation:** Start with simplified optimization algorithm for MVP, enhance in future versions
- **Contingency:** If AI optimization proves too complex, implement rule-based scheduling first
- **Validation:** A/B test AI vs rule-based scheduling to validate AI value add

**Risk 2: Backend Architecture Over-Engineering**
- **Mitigation:** Keep backend simple and modular, clear separation between mock data and API layers
- **Contingency:** Can simplify further to serverless functions if NestJS proves overkill
- **Validation:** Monitor development velocity, refactor if architectural complexity slows MVP delivery

**Risk 3: Real Data Integration Complexity**
- **Mitigation:** Design mock data schema to mirror expected real data structure
- **Contingency:** If real school data proves too complex for V2, extend V2 timeline
- **Validation:** Mock data structure validated against potential real API contracts

**Market Risks:**

**Risk 1: Low User Adoption Due to Word-of-Mouth Only**
- **Mitigation:** Focus on exceptional UX that drives organic sharing; excellent UX > marketing for MVP
- **Contingency:** If adoption < 50 target users, implement basic sharing/referral feature
- **Validation:** Track sharing behavior, gather qualitative feedback on why users share (or don't)

**Risk 2: Users Don't Experience 50% Time Reduction**
- **Mitigation:** Test with real users before launch, measure actual time savings in beta
- **Contingency:** If time reduction < 30%, iterate on UX to improve efficiency
- **Validation:** A/B test different interaction patterns (grid vs list) to optimize for speed

**Risk 3: Alternative Sites Already Solve Problem Adequately**
- **Mitigation:** Differentiate through UX (visual grid + conversational AI) not features
- **Contingency:** If users find alternative site sufficient, double down on unique differentiators
- **Validation:** Compare ScheduleGPT vs alternatives in user testing, identify UX differentiators users value

**Resource Risks:**

**Risk 1: Single Developer Overwhelmed**
- **Mitigation:** MVP designed to be achievable by single full-stack developer or small team
- **Contingency:** If developer blocked on complex feature, de-prioritize to reduce scope
- **Validation:** Weekly velocity check, if consistently falling behind, reduce non-essential features

**Risk 2: Timeline Slips Due to Unexpected Technical Issues**
- **Mitigation:** Use mature technology stack (NestJS, Svelte, Prisma) to minimize unknowns
- **Contingency:** If timeline slips > 20%, cut non-essential MVP features to maintain launch date
- **Validation:** Two-week sprints with velocity tracking, adjust scope based on actual velocity

**Risk 3: Limited Budget for Infrastructure/Hosting**
- **Mitigation:** Use cost-effective hosting (Vercel for frontend, Railway/Render for backend + DB)
- **Contingency:** If hosting costs exceed budget, optimize or switch to cheaper alternatives
- **Validation:** Monthly cost review, implement caching or static optimization to reduce costs

---

### Scope Decision Summary

**What This Means:**

- **MVP (Phase 1):** Focused, achievable scope that proves core value (grid + AI) without over-engineering
- **Growth (Phase 2):** Builds on MVP foundation by adding extension, calendar, personalization
- **Expansion (Phase 3):** Platform features, intelligent recommendations, multi-institution support

**MVP to Growth Transition:**
- Once MVP validates 50% time reduction and >80% reuse rate, proceed to Phase 2
- Phase 2 focuses on end-to-end experience (planning → extension → calendar)
- Phase 3 transforms ScheduleGPT from tool to intelligent academic companion

**No Regression:**
- Each phase builds on previous, no re-architecture required
- Backend designed for incremental feature addition
- Database schema extensible for new capabilities
- Testing strategy ensures stability across phases

**Lean Validation:**
- MVP validates: Does visual grid + AI reduce selection time by 50%?
- Phase 2 validates: Does extension + calendar improve end-to-end experience?
- Phase 3 validates: Do personalized recommendations increase relevance?


## Functional Requirements

### Program Selection & Discovery

- **FR1:** Users can view a list of available academic programs
- **FR2:** Users can select a specific academic program from the available list
- **FR3:** Users can search for programs by name when the list is extensive
- **FR4:** Users can automatically progress to course selection after selecting a program

### Visual Course Navigation

- **FR5:** Users can view a visual grid displaying subjects as columns and levels as rows
- **FR6:** Users can see visual feedback indicating course availability status (selected, available, unavailable)
- **FR7:** Users can select courses by clicking on grid cells
- **FR8:** Users can view prerequisite information for available courses
- **FR9:** Users can understand their academic progression through the visual grid layout
- **FR10:** Users can access an alternative manual course selection interface
- **FR11:** Users can search for courses by name or identifier in the manual selection interface
- **FR12:** Users can select courses directly from the manual selection list
- **FR13:** Users can switch between visual grid and manual selection interfaces

### Preference & Constraint Management

- **FR14:** Users can provide preferences and constraints through a conversational AI interface
- **FR15:** Users can input natural language descriptions of their scheduling constraints
- **FR16:** Users can receive clarifying questions from the AI to understand constraints
- **FR17:** Users can view AI suggestions for optimizing their preferences
- **FR18:** Users can confirm when they are ready to generate schedules
- **FR19:** Users can modify their preferences before schedule generation

### Schedule Optimization & Generation

- **FR20:** Users can initiate schedule generation based on selected courses and constraints
- **FR21:** Users can view an animated visualization indicating AI processing is occurring
- **FR22:** Users can receive multiple optimized schedule options generated by the AI
- **FR23:** Users can view AI-generated explanations for each schedule option
- **FR24:** Users can see advantages and disadvantages for each generated schedule

### Schedule Comparison & Decision Support

- **FR25:** Users can navigate between different schedule options using carousel controls
- **FR26:** Users can view weekly calendar previews for each schedule option
- **FR27:** Users can see visual hints indicating multiple schedule options are available
- **FR28:** Users can cycle through all generated schedule options
- **FR29:** Users can select a final schedule from the generated options

### Application Navigation & State Management

- **FR30:** Users can navigate backward to previous application views using Back buttons
- **FR31:** Users can maintain their selections and preferences when navigating backward
- **FR32:** Users can experience smooth transitions between application views without page reloads
- **FR33:** Users can view the application as a Single Page Application with no URL changes

### Data & Content Management

- **FR34:** Users can access a catalog of available courses for their selected program
- **FR35:** Users can view course information including names, levels, and descriptions
- **FR36:** Users can access prerequisite information for courses
- **FR37:** Users can view course time schedules and availability
- **FR38:** Users can receive accurate course information from the database

### User Interface & Responsiveness

- **FR39:** Users can interact with the application on modern web browsers
- **FR40:** Users can access the application on mobile devices with optimized touch interactions
- **FR41:** Users can view a responsive interface that adapts to different screen sizes
- **FR42:** Users can navigate the application using keyboard controls
- **FR43:** Users can view content in English language only

### System Error Handling & Recovery

- **FR44:** Users can see clear error messages when system failures occur
- **FR45:** Users can recover from errors without losing their selections and preferences
- **FR46:** Users can continue using the application after transient errors are resolved
- **FR47:** Users can receive feedback when schedule generation encounters problems


## Non-Functional Requirements

### Performance

- **NFR1:** Users can load the initial application page within 2 seconds on a 3G connection
- **NFR2:** Users can receive visual feedback from grid cell selections within 50 milliseconds
- **NFR3:** Users can receive acknowledgment from AI chat messages within 200 milliseconds
- **NFR4:** Users can complete schedule optimization and receive results within 10 seconds from clicking "Generate Schedules"
- **NFR5:** Users can experience smooth transitions between application views without perceptible lag
- **NFR6:** Users can navigate between schedule options in the carousel within 100 milliseconds
- **NFR7:** Users can interact with the application smoothly during concurrent usage periods when multiple students are using the system simultaneously

### Reliability

- **NFR8:** The system maintains 99.9% uptime during active course selection periods
- **NFR9:** Users experience zero blocking bugs that prevent course selection or cause data loss
- **NFR10:** Users can continue using the application after transient errors are resolved without page reloads or losing their state
- **NFR11:** Users receive clear error messages when system failures occur
- **NFR12:** Users can recover from errors without losing their selected courses, preferences, and schedule options

### Scalability

- **NFR13:** The system can handle seasonal traffic spikes during course selection periods without performance degradation
- **NFR14:** The system can support concurrent usage from multiple students during peak selection times
- **NFR15:** The database can handle query load from concurrent users without degraded response times

### Data Management

- **NFR16:** Users can access accurate and consistent course information from the database without stale or incorrect data
- **NFR17:** The system maintains data integrity for course selections, preferences, and generated schedules throughout the session

---

**Note:** Security and Integration NFRs are not detailed for MVP as they are not applicable to this phase. These will be addressed in Post-MVP phases when authentication, Google Calendar API integration, and browser extension are implemented.


---

## Workflow Completion

**Status:** ✅ **PRD Workflow Complete**

**Date Completed:** 2026-01-10

**Product:** ScheduleGPT

**Workflow Summary:**
- All 11 steps completed successfully
- Comprehensive PRD document created with all required sections
- Workflow status updated to reflect completion
- Ready for next phase: Solutioning

---

## Recommended Next Steps

Based on your completed PRD, here are the logical next workflows to continue product development:

### 🎨 Next: Create UX Design

**Why Now:**
- Your PRD defines 5 application views and user journeys
- UX Designer agent can create wireframes and mockups
- Functional Requirements define what needs to be designed
- User journeys inform interaction design decisions

**What This Will Create:**
- Wireframes for all 5 views (Program Selection, Course Grid, AI Chat, Processing Animation, Results Carousel)
- User flow diagrams showing navigation between views
- Component library specifications for consistent design
- Interaction states and transitions

**Command:** `/bmad:bmm:workflows:create-ux-design`

### 🏗 Next: Create Technical Architecture

**Why Now:**
- Your PRD specifies NestJS + Prisma + PostgreSQL + Svelte stack
- Project-type requirements guide technical decisions
- NFRs (performance, reliability, scalability) inform architecture
- Database schema needs to be designed for course catalog

**What This Will Create:**
- System architecture diagrams
- Database schema design (courses, programs, prerequisites)
- API endpoint specifications
- Data flow diagrams
- Infrastructure and deployment planning

**Command:** `/bmad:bmm:workflows:create-architecture`

### 📋 Next: Create Epics & Stories

**Why Now:**
- Your 47 Functional Requirements become the capability contract
- Each FR needs to be broken down into actionable epics and user stories
- Sprint planning requires granular stories
- MVP scope is defined and ready for implementation

**What This Will Create:**
- Epics organized by capability areas (Program Selection, Course Navigation, etc.)
- User stories for each FR with acceptance criteria
- Story points for estimation
- Sprint backlogs organized by priority

**Command:** `/bmad:bmm:workflows:create-epics-and-stories`

### 🚀 Recommended Development Sequence

**Phase 1: UX & Architecture (Parallel)**
1. Create UX Design (wireframes, flows, mockups)
2. Create Technical Architecture (schema, APIs, diagrams)

**Phase 2: Epics & Stories**
3. Create Epics & User Stories from functional requirements
4. Prioritize for MVP implementation

**Phase 3: Implementation Readiness**
5. Implementation readiness check (technical environment, team capacity)
6. Begin Sprint 1 for MVP development

---

## PRD v2.0 Update Summary

This section documents the enhancements added in PRD version 2.0 (2026-01-12).

### Data Architecture Enhancements

**Enhanced Mock Data Structure:**
- Complete course data with consistent program-to-course relationships
- Professor data with ratings, departments, and course assignments
- Program-specific course catalogs (no cross-program pollution)
- Strict prerequisite relationships within each program
- Realistic schedule data with times from 8:00-19:00
- Seat availability information

**AI Data Format Specification:**
- Structured format for passing course combinations to AI
- Hard and soft constraints system
- Professor quality consideration in optimization
- Confidence scoring for AI-generated schedules
- Constraint compliance tracking

### UI/UX Enhancements

**Program Selection (View 1):**
- Search bar with autocomplete centered on screen
- Real-time filtering as user types
- Clean dropdown results without scrolling
- Keyboard navigation support

**Course Selection Table (View 2):**
- Proper data table layout instead of scrollable tiles
- Fixed 5 rows (levels) visible without vertical scroll
- Professor ratings visible by default (no hover required)
- Clean table structure with clear borders
- No credit count displayed in table cells

**Calendar View (View 5):**
- Time column showing hours from 8:00 to 19:00
- 5-day columns (Monday-Friday)
- Course blocks with professor ratings visible without hover
- Hover functionality for detailed course information
- Seamless background navigation (click to switch schedules)
- No arrow elements for navigation

**AI Justification (View 5):**
- Expandable/collapsible justification with smooth animation
- Initial display shows first 2-3 sentences
- "Expand/Collapse" button with arrow indicator
- 300-500ms smooth animated transitions
- No "AI Optimized" label - replaced by actual justification text

### Consistency Requirements

**Data Integrity:**
- Each program maps to unique courses only
- Professors assigned to courses they actually teach
- Schedules match course assignments
- Prerequisites reference valid courses within program
- All times within 8:00-19:00 business hours

**UI Consistency:**
- Professor ratings visible without hover across all views
- Uniform expand/collapse behavior with animations
- Clean, minimal design language throughout
- No horizontal scrolling for primary content

---

## PRD Quality Checklist

✅ **Executive Summary** - Vision, differentiators, roadmap
✅ **Application Architecture** - 5 views, SPA structure, dual selection paths
✅ **Success Criteria** - User, business, technical success metrics
✅ **Product Scope** - MVP, Post-MVP, Vision phases
✅ **User Journeys** - 4 comprehensive narratives
✅ **Web App Requirements** - NestJS, Svelte, Prisma, PostgreSQL stack
✅ **Project Scoping** - Phased development with risk mitigation
✅ **Functional Requirements** - 47 testable capability requirements
✅ **Non-Functional Requirements** - Performance, reliability, scalability NFRs

---

## Congratulations! 🎉

**Your PRD is production-ready and comprehensive!**

The document contains everything needed to guide:
- UX Design → Wireframes and interaction design
- Technical Architecture → System design and database schema
- Development → Epics, stories, and sprint planning

**All stakeholders (UX designers, architects, developers) now have a single source of truth for building ScheduleGPT.**

---

**Ready to start building? Run one of the next workflow commands!**

```
/bmad:bmm:workflows:create-ux-design
/bmad:bmm:workflows:create-architecture
/bmad:bmm:workflows:create-epics-and-stories
```

