<script lang="ts">
  import { onMount } from 'svelte';
  import { wizard } from '../../stores/wizard';
  import { fade, fly, scale } from 'svelte/transition';

  interface ScheduleSession {
    dayOfWeek: number; // 1=Monday, 2=Tuesday, etc.
    startTime: string; // "HH:MM"
    endTime: string; // "HH:MM"
    courseCode: string;
    courseName: string;
    professor?: {
      firstName: string;
      lastName: string;
      rating: number;
    };
    classroom?: string;
    course?: {
      level?: number;
      credits?: number;
      description?: string;
    };
  }

  interface GeneratedSchedule {
    id?: string;
    summary: string;
    schedule: ScheduleSession[];
    justification?: string;
    totalCredits?: number;
    totalScore?: number;
  }

  let results: GeneratedSchedule[] = [];
  let currentIndex = 0;
  let hoveredSession: ScheduleSession | null = null;
  let expandedJustification = false;

  wizard.subscribe(s => {
    results = s.data.results;
  });

  function selectSchedule(index: number) {
    currentIndex = index;
    expandedJustification = false; // Reset justification when switching schedules
  }

  function reset() {
    wizard.setStep(1);
  }

  // Days mapping
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dayFull = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Hours from 8am to 7pm (12 hours total)
  const hours = Array.from({ length: 12 }, (_, i) => i + 8);

  // Format time for display
  function formatTime(time: string): string {
    const [h, m] = time.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${hour12}:${m} ${ampm}`;
  }

  // Get professor rating display
  function getRatingDisplay(session: ScheduleSession): string {
    if (session.professor?.rating) {
      return session.professor.rating.toFixed(1);
    }
    return '-';
  }

  let mouseX = 0;
  let mouseY = 0;

  function handleMouseMove(e: MouseEvent) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  // Get rating color based on score
  function getRatingColor(rating: number): string {
    if (rating >= 4.5) return 'text-green-400';
    if (rating >= 3.5) return 'text-yellow-400';
    if (rating >= 2.5) return 'text-orange-400';
    return 'text-red-400';
  }

  // Calculate overall score for schedule
  function getOverallScore(schedule: GeneratedSchedule): number {
    if (schedule.schedule.length === 0) return 0;
    const totalRating = schedule.schedule.reduce((sum: number, s: ScheduleSession) => {
      return sum + (s.professor?.rating || 3);
    }, 0);
    return totalRating / schedule.schedule.length;
  }

  // Convert time string to hour number for grid positioning
  function timeToHour(time: string): number {
    const hour = parseInt(time.split(':')[0]);
    return hour;
  }

  // Calculate duration in hours
  function getDurationInHours(startTime: string, endTime: string): number {
    const start = timeToHour(startTime);
    const end = timeToHour(endTime);
    return end - start;
  }

  // Truncate justification for preview
  function getJustificationPreview(justification: string): string {
    if (!justification) return 'AI-generated schedule based on your preferences.';
    const words = justification.split(' ');
    if (words.length <= 25) return justification;
    return words.slice(0, 25).join(' ') + '...';
  }
</script>

<div class="w-full h-full flex flex-col items-center justify-center relative" in:fade on:mousemove={handleMouseMove}>

  <div class="text-center mb-6">
    <h1 class="text-3xl font-bold mb-2">Here are your options</h1>
    <p class="text-secondary font-light">Click on background schedules to switch</p>
  </div>

  <!-- Stacked Carousel Container with 3D Perspective -->
  <div class="relative w-full max-w-6xl h-[650px] flex items-center justify-center stack-container">

    <!-- Background Schedules (stacked behind) -->
    {#each results as schedule, i}
      {@const offset = i - currentIndex}
      {@const isActive = i === currentIndex}
      {@const distance = Math.abs(offset)}

      {#if !isActive && distance <= 2}
        <button
          on:click={() => selectSchedule(i)}
          class="absolute background-card transition-all duration-500 ease-out rounded-2xl border border-white/10 bg-surface/40 overflow-hidden flex flex-col"
          class:background-card-1={distance === 1}
          class:background-card-2={distance === 2}
          style="width: 100%; max-width: 5rem; z-index: {10 - distance};"
        >
          <!-- Mini Calendar Header -->
          <div class="px-2 py-1 bg-black/20 border-b border-white/5 flex justify-between items-center">
            <span class="text-[10px] font-medium text-white/60">{i + 1}</span>
            <span class="text-[8px] text-accent">⭐ {getOverallScore(schedule).toFixed(1)}</span>
          </div>
          <!-- Mini Calendar Grid Preview -->
          <div class="flex-1 p-1">
            <div class="grid grid-cols-5 gap-px opacity-40">
              {#each days as day}
                <div class="aspect-square bg-white/5 rounded-sm"></div>
              {/each}
              {#each Array(10) as _}
                {#each days as day}
                  <div class="aspect-square bg-white/5 rounded-sm {Math.random() > 0.7 ? 'bg-accent/30' : ''}"></div>
                {/each}
              {/each}
            </div>
          </div>
        </button>
      {/if}
    {/each}

    <!-- Active Schedule Card -->
    {#each results as schedule, i}
      {@const isActive = i === currentIndex}

      {#if isActive}
        <div
          class="active-card"
          in:fly={{ y: 20, duration: 400 }}
        >
          <!-- Card Header -->
          <div class="p-5 border-b border-white/5 bg-black/20 flex justify-between items-start">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-3 mb-3">
                <h3 class="text-xl font-bold text-white">Option {i + 1}</h3>
                <span class="text-sm text-secondary">({schedule.schedule.length} courses)</span>
                <div class="flex items-center gap-1 ml-2">
                  <span class="text-xs text-secondary">Overall:</span>
                  <span class="text-sm font-bold {getRatingColor(getOverallScore(schedule))}">
                    {getOverallScore(schedule).toFixed(1)}
                  </span>
                </div>
              </div>

              <!-- Expandable AI Justification - WITH PREVIEW AND EXPAND BUTTON -->
              <div class="w-full bg-white/5 rounded-xl p-3">
                <div class="flex items-start gap-2 w-full">
                  <div class="shrink-0 pt-1">
                    <svg class="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-2h2zm0-4h-2V7h2z" fill="currentColor"/>
                    </svg>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="justification-content" class:expanded={expandedJustification}>
                      <p class="text-sm text-secondary/90 leading-relaxed">
                        {expandedJustification
                          ? (schedule.justification || 'AI-generated schedule based on your preferences. Optimized for course balance, professor ratings, and schedule efficiency.')
                          : getJustificationPreview(schedule.justification || '')
                        }
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Expand/Collapse Button -->
                <button
                  on:click|stopPropagation={() => expandedJustification = !expandedJustification}
                  class="w-full mt-2 text-xs text-center text-accent hover:text-white transition-colors py-1 border-t border-white/5 flex items-center justify-center gap-1"
                >
                  {#if expandedJustification}
                    <span>Show less</span>
                    <svg class="w-3 h-3 rotate-180 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  {:else}
                    <span>Expand</span>
                    <svg class="w-3 h-3 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  {/if}
                </button>
              </div>
            </div>

            <!-- Choose Button -->
            <button
              on:click={() => console.log('Selected:', schedule)}
              class="px-6 py-2.5 bg-accent hover:bg-accent/80 text-white rounded-xl font-semibold transition-all shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)] hover:shadow-[0_0_25px_-5px_rgba(139,92,246,0.6)] flex items-center gap-2 ml-4 shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Choose
            </button>
          </div>

          <!-- Calendar Grid - FIXED LAYOUT -->
          <div class="calendar-container">
            <div class="calendar-grid">
              <!-- Time Column (first column) -->
              <div class="time-column">
                <div class="time-header">Time</div>
                {#each hours as hour}
                  <div class="time-cell">{hour}:00</div>
                {/each}
              </div>

              <!-- Day Columns (Mon-Fri) -->
              {#each days as day, dayIndex}
                <div class="day-column">
                  <div class="day-header">
                    <span class="day-name">{day}</span>
                    <span class="day-full">{dayFull[dayIndex]}</span>
                  </div>
                  <div class="day-content">
                    <!-- Grid Lines -->
                    {#each hours as hour}
                      <div class="grid-line" style="grid-row: {hour - 7};"></div>
                    {/each}

                    <!-- Sessions - Filter by dayOfWeek (1-5) -->
                    {#each schedule.schedule.filter(s => s.dayOfWeek === dayIndex + 1) as session}
                      {@const startHour = timeToHour(session.startTime)}
                      {@const span = getDurationInHours(session.startTime, session.endTime)}
                      {@const rating = session.professor?.rating || 0}
                      <button
                        class="session-block"
                        style="grid-row: {startHour - 7} / span {span};"
                        on:mouseenter={() => hoveredSession = session}
                        on:mouseleave={() => hoveredSession = null}
                      >
                        <div class="session-inner">
                          <!-- Display COURSE NAME (not code) -->
                          <div class="session-header">
                            <span class="session-name">{session.courseName}</span>
                            <span class="session-rating {getRatingColor(rating)}">⭐ {rating.toFixed(1)}</span>
                          </div>
                          <div class="session-time">{formatTime(session.startTime)} - {formatTime(session.endTime)}</div>
                          {#if span >= 2}
                            <div class="session-prof">
                              {session.professor ? `${session.professor.firstName} ${session.professor.lastName}` : 'TBA'}
                            </div>
                          {/if}
                        </div>
                      </button>
                    {/each}
                  </div>
                </div>
              {/each}
            </div>
          </div>

          <!-- Footer Info Bar -->
          <div class="px-5 py-3 bg-surface/50 border-t border-white/5 flex items-center justify-between shrink-0">
            <div class="flex items-center gap-6 text-sm">
              <div class="flex items-center gap-2">
                <span class="text-secondary">Credits:</span>
                <span class="font-medium text-white">{schedule.totalCredits || schedule.schedule.reduce((sum, s) => sum + (s.course?.credits || 3), 0)}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-secondary">Courses:</span>
                <span class="font-medium text-white">{schedule.schedule.length}</span>
              </div>
            </div>
            <div class="flex items-center gap-4 text-xs text-secondary">
              <span>Click background to switch</span>
              <span class="text-white/30">|</span>
              <span>Hover courses for details</span>
            </div>
          </div>
        </div>
      {/if}
    {/each}
  </div>

  <!-- Schedule Navigation Dots -->
  <div class="mt-6 flex gap-2">
    {#each results as _, i}
      <button
        on:click={() => selectSchedule(i)}
        class="w-2 h-2 rounded-full transition-all duration-300 {i === currentIndex ? 'bg-accent w-6' : 'bg-white/20 hover:bg-white/40'}"
        aria-label="Go to schedule {i + 1}"
      ></button>
    {/each}
  </div>

  <div class="mt-6 flex gap-4">
    <button on:click={reset} class="text-secondary hover:text-white text-sm underline underline-offset-4 transition-colors">
      Start Over
    </button>
  </div>

  <!-- Tooltip for Course Details -->
  {#if hoveredSession}
    <div
      class="fixed z-50 bg-gray-900/95 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl p-4 min-w-[280px] pointer-events-none"
      style="top: {Math.min(mouseY + 20, window.innerHeight - 250)}px; left: {Math.min(mouseX + 20, window.innerWidth - 300)}px;"
      transition:scale={{ duration: 150, start: 0.95 }}
    >
      <div class="flex items-start justify-between mb-3">
        <div>
          <!-- Course CODE shown in tooltip -->
          <h4 class="font-bold text-white text-lg">{hoveredSession.courseCode}</h4>
          <!-- Course NAME shown below -->
          <p class="text-sm text-secondary">{hoveredSession.courseName}</p>
        </div>
        <div class="text-right">
          <div class="text-2xl font-bold {getRatingColor(hoveredSession.professor?.rating || 0)}">
            {hoveredSession.professor?.rating?.toFixed(1) || '-'}
          </div>
          <div class="text-xs text-secondary">Professor Rating</div>
        </div>
      </div>

      <div class="space-y-2 text-sm">
        <div class="flex items-center gap-2 text-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span class="text-white">
            {hoveredSession.professor ? `${hoveredSession.professor.firstName} ${hoveredSession.professor.lastName}` : 'TBA'}
          </span>
        </div>

        <div class="flex items-center gap-2 text-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
            <line x1="16" x2="16" y1="2" y2="6"/>
            <line x1="8" x2="8" y1="2" y2="6"/>
            <line x1="3" x2="21" y1="10" y2="10"/>
          </svg>
          <span class="text-white capitalize">{dayFull[hoveredSession.dayOfWeek - 1]}</span>
          <span class="text-white/50">{formatTime(hoveredSession.startTime)} - {formatTime(hoveredSession.endTime)}</span>
        </div>

        {#if hoveredSession.classroom}
          <div class="flex items-center gap-2 text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <span class="text-white">{hoveredSession.classroom}</span>
          </div>
        {/if}

        {#if hoveredSession.course?.level}
          <div class="flex items-center gap-2 text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            <span class="text-white">Level {hoveredSession.course.level}</span>
          </div>
        {/if}

        {#if hoveredSession.course?.credits}
          <div class="flex items-center gap-2 text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v12"/>
              <path d="M8 12h8"/>
            </svg>
            <span class="text-white">{hoveredSession.course.credits} Credits</span>
          </div>
        {/if}

        {#if hoveredSession.course?.description}
          <p class="text-xs text-secondary/70 mt-2 pt-2 border-t border-white/5">
            {hoveredSession.course.description}
          </p>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  /* 3D Stack Container */
  .stack-container {
    position: relative;
    transform-style: preserve-3d;
    perspective: 1000px;
  }

  /* Background Cards - Stacked Effect */
  .background-card {
    left: 50%;
    transform: translateX(-50%) scale(0.95);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  }

  .background-card-1 {
    opacity: 0.5;
    backdrop-filter: blur(2px);
  }

  .background-card-2 {
    opacity: 0.3;
    backdrop-filter: blur(4px);
  }

  /* Active Card */
  .active-card {
    width: 100%;
    max-width: 90rem;
    height: 100%;
    max-height: 650px;
    transition: all 0.5s ease-out;
    border-radius: 1rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: #0f0f0f;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    z-index: 10;
  }

  /* Justification Expand/Collapse Animation - SMOOTH */
  .justification-content {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    max-height: 1.5em;
  }

  .justification-content.expanded {
    -webkit-line-clamp: unset;
    max-height: 500px;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* Ensure proper flex behavior */
  .flex-1 {
    min-width: 0;
  }

  /* CALENDAR GRID FIX - 6 columns: 1 Time + 5 Days */
  .calendar-container {
    width: 100%;
    flex: 1;
    overflow: auto;
    min-height: 400px;
    max-height: 500px;
  }

  .calendar-grid {
    display: grid;
    grid-template-columns: 80px repeat(5, minmax(100px, 1fr));
    /* 13 rows: 1 header + 12 hours (8am-7pm) */
    grid-template-rows: 48px repeat(12, 60px);
    min-width: 700px;
  }

  /* Time Column */
  .time-column {
    grid-column: 1;
    grid-row: 1 / -1;
    background: #0f0f0f;
    border-right: 1px solid rgba(255, 255, 255, 0.05);
    display: flex;
    flex-direction: column;
  }

  .time-header {
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #a0a0a0;
    font-weight: 500;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .time-cell {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-family: monospace;
    color: rgba(255, 255, 255, 0.5);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  /* Day Columns */
  .day-column {
    border-right: 1px solid rgba(255, 255, 255, 0.05);
    display: flex;
    flex-direction: column;
  }

  .day-column:last-child {
    border-right: none;
  }

  .day-header {
    height: 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(15, 15, 15, 0.5);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    flex-shrink: 0;
  }

  .day-name {
    font-size: 12px;
    font-weight: 500;
    color: white;
  }

  .day-full {
    font-size: 10px;
    color: #a0a0a0;
    margin-top: 2px;
  }

  .day-content {
    display: grid;
    grid-template-rows: repeat(12, 60px);
    position: relative;
    flex: 1;
  }

  .grid-line {
    grid-column: 1;
    grid-row: auto;
    height: 1px;
    background: rgba(255, 255, 255, 0.05);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  /* Session Block - Use CSS Grid Row directly */
  .session-block {
    grid-column: 1;
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
    cursor: pointer;
    transition: all 0.2s ease;
    z-index: 10;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(147, 51, 234, 0.2) 100%);
    border-color: rgba(139, 92, 246, 0.2);
    padding: 4px 6px;
    margin: 2px 4px;
  }

  .session-block:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3);
    z-index: 20;
  }

  .session-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: center;
  }

  .session-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2px;
  }

  .session-name {
    font-size: 11px;
    font-weight: 600;
    color: white;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .session-rating {
    font-size: 9px;
    font-weight: 500;
  }

  .session-time {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.6);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 2px;
  }

  .session-prof {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.4);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 2px;
  }

  /* Color utilities for ratings */
  .text-green-400 { color: #4ade80; }
  .text-yellow-400 { color: #facc15; }
  .text-orange-400 { color: #fb923c; }
  .text-red-400 { color: #f87171; }
</style>
