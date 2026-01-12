<script lang="ts">
  import { onMount } from 'svelte';
  import { wizard } from '../../stores/wizard';
  import { fade, scale } from 'svelte/transition';

  interface Course {
    id: string;
    code: string;
    name: string;
    credits: number;
    level?: number;
    semester?: number;
    description?: string;
  }

  let courses: Course[] = [];
  let selectedCourses: Course[] = [];
  let loading = true;
  let expandedLevels: Set<number> = new Set([1]); // First level expanded by default

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  let programId = '';

  onMount(async () => {
    let unsub = wizard.subscribe(s => { programId = s.data.program?.id || ''; });
    unsub();

    if (!programId) {
      wizard.prevStep();
      return;
    }

    try {
      const res = await fetch(`${API_URL}/courses?programId=${programId}`);
      if (res.ok) {
        courses = await res.json();
      } else {
        throw new Error('Failed');
      }
    } catch (e) {
      courses = [
        { id: 'SD-CPRG-101', code: 'CPRG-101', name: 'Intro to Programming', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-102', code: 'CPRG-102', name: 'Data Structures', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-111', code: 'CPRG-111', name: 'Web Fundamentals', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-112', code: 'CPRG-112', name: 'Database Basics', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-121', code: 'CPRG-121', name: 'Algorithms', credits: 3, level: 1, semester: 2 },
        { id: 'SD-CPRG-201', code: 'CPRG-201', name: 'OOP Principles', credits: 3, level: 2, semester: 2 },
        { id: 'SD-CPRG-202', code: 'CPRG-202', name: 'Software Engineering', credits: 3, level: 2, semester: 2 },
        { id: 'SD-CPRG-211', code: 'CPRG-211', name: 'Web Development', credits: 3, level: 2, semester: 2 },
        { id: 'SD-CPRG-212', code: 'CPRG-212', name: 'Mobile Development', credits: 3, level: 2, semester: 3 },
        { id: 'SD-CPRG-301', code: 'CPRG-301', name: 'Advanced Topics', credits: 3, level: 3, semester: 3 },
        { id: 'SD-CPRG-302', code: 'CPRG-302', name: 'Cloud Computing', credits: 3, level: 3, semester: 3 },
        { id: 'SD-CPRG-311', code: 'CPRG-311', name: 'DevOps', credits: 3, level: 3, semester: 4 },
        { id: 'SD-CPRG-401', code: 'CPRG-401', name: 'Capstone Project', credits: 6, level: 4, semester: 4 },
        { id: 'SD-CPRG-402', code: 'CPRG-402', name: 'AI & Machine Learning', credits: 3, level: 4, semester: 4 },
        { id: 'SD-CPRG-411', code: 'CPRG-411', name: 'Security', credits: 3, level: 4, semester: 4 },
      ];
    } finally {
      loading = false;
    }
  });

  // Subscribe to store for selected courses
  wizard.subscribe(s => {
    selectedCourses = s.data.courses;
  });

  function toggle(course: Course) {
    wizard.toggleCourse(course);
  }

  function next() {
    if (selectedCourses.length > 0) {
      wizard.nextStep();
    }
  }

  function toggleLevel(level: number) {
    const newExpanded = new Set(expandedLevels);
    if (newExpanded.has(level)) {
      newExpanded.delete(level);
    } else {
      newExpanded.add(level);
    }
    expandedLevels = newExpanded;
  }

  // Group courses by level
  $: groupedByLevel = courses.reduce((acc: Record<number, Course[]>, c: Course) => {
    const level = c.level || 1;
    if (!acc[level]) acc[level] = [];
    acc[level].push(c);
    return acc;
  }, {} as Record<number, Course[]>);

  // Get sorted levels
  $: levels = Object.keys(groupedByLevel).map(Number).sort((a, b) => a - b);

  // Check if course is selected
  function isSelected(course: Course): boolean {
    return selectedCourses.some(c => c.id === course.id);
  }
</script>

<div class="w-full max-w-5xl mx-auto h-[600px] flex flex-col" in:fade>
  <div class="text-center mb-6 shrink-0">
    <h1 class="text-3xl md:text-4xl font-bold mb-2">Which courses do you want?</h1>
    <p class="text-secondary font-light">Click on courses to select them for your schedule.</p>
  </div>

  {#if loading}
    <div class="flex-1 flex items-center justify-center">
      <div class="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
    </div>
  {:else}
    <!-- Table Container -->
    <div class="flex-1 overflow-hidden flex flex-col bg-surface/30 rounded-2xl border border-white/5">
      <!-- Table Header -->
      <div class="flex items-center px-4 py-3 bg-surface/80 border-b border-white/5 text-sm font-medium text-secondary uppercase tracking-wider">
        <div class="w-24">Level</div>
        <div class="w-28">Semester</div>
        <div class="w-28">Code</div>
        <div class="flex-1">Course Name</div>
        <div class="w-20 text-center">Select</div>
      </div>

      <!-- Table Body -->
      <div class="flex-1 overflow-y-auto custom-scrollbar">
        {#each levels as level}
          <!-- Level Header Row -->
          <button
            on:click={() => toggleLevel(level)}
            class="w-full flex items-center px-4 py-3 bg-accent/5 hover:bg-accent/10 border-b border-white/5 transition-colors text-left cursor-pointer"
          >
            <div class="w-24">
              <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent/20 text-accent font-bold text-sm">
                {level}
              </span>
            </div>
            <div class="w-28 text-sm text-secondary">
              {groupedByLevel[level][0]?.semester || 1} - {groupedByLevel[level][groupedByLevel[level].length - 1]?.semester || level}
            </div>
            <div class="w-28 text-sm text-secondary">
              {groupedByLevel[level].length} courses
            </div>
            <div class="flex-1 text-sm font-medium text-white">
              Level {level} Courses
            </div>
            <div class="w-20 flex items-center justify-center">
              <svg 
                class="w-5 h-5 text-secondary transition-transform duration-200 {expandedLevels.has(level) ? 'rotate-180' : ''}" 
                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" 
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              >
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </div>
          </button>

          <!-- Course Rows (expandable) -->
          {#if expandedLevels.has(level)}
            {#each groupedByLevel[level] as course}
              {@const selected = isSelected(course)}
              <button
                on:click={() => toggle(course)}
                class="w-full flex items-center px-4 py-3 border-b border-white/5 transition-all duration-150 hover:bg-white/5 cursor-pointer
                {selected ? 'bg-accent/10' : ''}"
              >
                <div class="w-24"></div>
                <div class="w-28 text-sm text-secondary">{course.semester}</div>
                <div class="w-28">
                  <span class="font-mono text-sm {selected ? 'text-accent' : 'text-secondary'}">{course.code}</span>
                </div>
                <div class="flex-1 text-sm text-white truncate pr-4">{course.name}</div>
                <div class="w-20 flex items-center justify-center">
                  {#if selected}
                    <div class="w-6 h-6 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/30" in:scale>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-white"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                  {:else}
                    <div class="w-6 h-6 rounded-full border-2 border-white/20 hover:border-accent transition-colors"></div>
                  {/if}
                </div>
              </button>
            {/each}
          {/if}
        {/each}

        {#if courses.length === 0}
          <div class="flex items-center justify-center h-32 text-secondary">
            No courses found for this program
          </div>
        {/if}
      </div>
    </div>

    <!-- Footer -->
    <div class="mt-4 pt-4 border-t border-white/5 flex justify-between items-center shrink-0">
      <div class="text-sm text-secondary">
        <span class="text-white font-bold">{selectedCourses.length}</span> courses selected
      </div>
      <button 
        on:click={next}
        disabled={selectedCourses.length === 0}
        class="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed flex items-center gap-2"
      >
        Next
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </button>
    </div>
  {/if}
</div>
