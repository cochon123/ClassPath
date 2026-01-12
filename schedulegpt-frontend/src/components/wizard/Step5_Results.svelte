<script lang="ts">
  import { onMount } from 'svelte';
  import { wizard } from '../../stores/wizard';
  import { fade, fly, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';

  interface ScheduleSession {
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    courseName: string;
    courseCode: string;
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
  }

  function reset() {
    wizard.setStep(1);
  }

  // Days mapping
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dayFull = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Hours from 8am to 7pm
  const hours = Array.from({ length: 12 }, (_, i) => i + 8);

  // Helper to get session at specific day and hour
  function getSessionAt(schedule: GeneratedSchedule, day: number, hour: number): ScheduleSession | null {
    if (!schedule?.schedule) return null;
    
    return schedule.schedule.find((s: ScheduleSession) => {
      const sessionStart = parseInt(s.startTime.split(':')[0]);
      const sessionEnd = parseInt(s.endTime.split(':')[0]);
      return s.dayOfWeek === day && hour >= sessionStart && hour < sessionEnd;
    }) || null;
  }

  // Helper to calculate row span for multi-hour sessions
  function getSessionSpan(schedule: GeneratedSchedule, day: number, hour: number): number {
    const session = getSessionAt(schedule, day, hour);
    if (!session) return 0;
    
    const start = parseInt(session.startTime.split(':')[0]);
    const end = parseInt(session.endTime.split(':')[0]);
    return end - start;
  }

  // Helper to check if session should start at this cell
  function isSessionStart(schedule: GeneratedSchedule, day: number, hour: number): boolean {
    const session = getSessionAt(schedule, day, hour);
    if (!session) return false;
    const start = parseInt(session.startTime.split(':')[0]);
    return start === hour;
  }

  // Format time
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
</script>

<div class="w-full h-full flex flex-col items-center justify-center relative" in:fade on:mousemove={handleMouseMove}>
  
  <div class="text-center mb-6">
    <h1 class="text-3xl font-bold mb-2">Here are your options</h1>
    <p class="text-secondary font-light">Click on a schedule to select it</p>
  </div>

  <!-- Carousel Container -->
  <div class="relative w-full max-w-6xl h-[600px] flex items-center justify-center">
    
    <!-- Background Schedules (clickable) -->
    {#each results as schedule, i}
      {@const offset = i - currentIndex}
      {@const isActive = i === currentIndex}
      {@const distance = Math.abs(offset)}
      
      {#if distance > 0 && distance <= 2}
        <button
          on:click={() => selectSchedule(i)}
          class="absolute transition-all duration-500 ease-out rounded-2xl border border-white/10 bg-surface/40 overflow-hidden flex flex-col
            {distance === 1 ? 'scale-[0.85] opacity-30 -translate-x-32' : 'scale-[0.7] opacity-20 -translate-x-64'}
            {distance === 1 && offset < 0 ? 'translate-x-32' : ''}
            {distance === 2 ? '-translate-x-64' : ''}"
          style="transform-origin: center center;"
        >
          <!-- Mini Calendar Header -->
          <div class="px-4 py-2 bg-black/20 border-b border-white/5 flex justify-between items-center">
            <span class="text-sm font-medium text-white/60">Option {i + 1}</span>
            <span class="text-xs text-accent">{schedule.schedule.length} courses</span>
          </div>
          <!-- Mini Calendar Grid -->
          <div class="flex-1 p-2 grid grid-cols={days.length + 1} gap-0.5 opacity-50">
            {#each days as day}
              <div class="text-[8px] text-secondary text-center">{day}</div>
            {/each}
            {#each hours as hour}
              <div class="text-[6px] text-secondary/30 text-center border-t border-white/5">{hour}</div>
              {#each days as _, dayIndex}
                <div class="bg-white/5 rounded-sm"></div>
              {/each}
            {/each}
          </div>
        </button>
      {/if}
    {/each}

    <!-- Active Schedule Card -->
    {#each results as schedule, i}
      {@const isActive = i === currentIndex}
      
      {#if isActive}
        <div 
          class="absolute w-full max-w-5xl h-full transition-all duration-500 ease-out origin-center rounded-2xl border border-white/10 bg-surface shadow-2xl overflow-hidden flex flex-col"
          in:fly={{ y: 20, duration: 400 }}
        >
          <!-- Card Header -->
          <div class="p-5 border-b border-white/5 bg-black/20 flex justify-between items-start">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <h3 class="text-xl font-bold text-white">Option {i + 1}</h3>
                <span class="text-sm text-secondary">({schedule.schedule.length} courses)</span>
              </div>
              
                  <!-- Expandable AI Justification -->
              <div class="relative bg-white/5 rounded-xl p-3 mb-2">
                <div class="flex items-start gap-2">
                   <div class="shrink-0 pt-1">
                      <svg class="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-2h2zm0-4h-2V7h2z" fill="currentColor"/></svg>
                   </div>
                   <div class="flex-1">
                      <p class="text-sm text-secondary/90 leading-relaxed transition-all duration-300 {expandedJustification ? '' : 'line-clamp-2'}">
                        {schedule.justification || 'AI-generated schedule based on your preferences. Optimized for course balance, professor ratings, and schedule efficiency.'}
                      </p>
                   </div>
                </div>
                
                <button
                  on:click|stopPropagation={() => expandedJustification = !expandedJustification}
                  class="w-full mt-2 text-xs text-center text-accent hover:text-white transition-colors py-1 border-t border-white/5 flex items-center justify-center gap-1"
                >
                  {#if expandedJustification}
                    <span>Show less</span>
                    <svg class="w-3 h-3 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                  {:else}
                    <span>Read explanation</span>
                    <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                  {/if}
                </button>
              </div>
            </div>

            <!-- Choose Button -->
            <button 
              on:click={() => console.log('Selected:', schedule)}
              class="px-6 py-2.5 bg-accent hover:bg-accent/80 text-white rounded-xl font-semibold transition-all shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)] hover:shadow-[0_0_25px_-5px_rgba(139,92,246,0.6)] flex items-center gap-2 ml-4"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              Choose
            </button>
          </div>

          <!-- Calendar Grid -->
          <div class="flex-1 overflow-hidden">
            <div class="h-full grid grid-cols={days.length + 1}">
              
              <!-- Hour Column -->
              <div class="flex flex-col border-r border-white/5 bg-surface/50">
                <div class="h-12 border-b border-white/5 flex items-center justify-center text-xs text-secondary font-medium uppercase tracking-wider">
                  Time
                </div>
                {#each hours as hour}
                  <div class="flex-1 flex items-center justify-center border-b border-white/5 text-xs text-secondary/60 font-mono">
                    {hour}:00
                  </div>
                {/each}
              </div>

              <!-- Day Columns -->
              {#each days as day, dayIndex}
                <div class="flex flex-col border-r border-white/5 {dayIndex === days.length - 1 ? 'border-r-0' : ''}">
                  <!-- Day Header -->
                  <div class="h-12 border-b border-white/5 flex flex-col items-center justify-center bg-surface/30">
                    <span class="text-xs font-medium text-white">{day}</span>
                    <span class="text-[10px] text-secondary">{dayFull[dayIndex]}</span>
                  </div>
                  
                  <!-- Time Slots -->
                  <div class="flex-1 relative">
                    {#each hours as hour}
                      <div 
                        class="absolute w-full border-b border-white/5 transition-colors duration-150"
                        style="top: {(hour - 8) * 100/12}%; height: {100/12}%;"
                      ></div>
                    {/each}

                    <!-- Sessions -->
                    {#each hours as hour}
                      {@const session = getSessionAt(schedule, dayIndex + 1, hour)}
                      {@const isStart = isSessionStart(schedule, dayIndex + 1, hour)}
                      {@const span = isStart ? getSessionSpan(schedule, dayIndex + 1, hour) : 0}
                      
                      {#if isStart && session}
                        {@const rating = session.professor?.rating || 0}
                        <button
                          on:mouseenter={() => hoveredSession = session}
                          on:mouseleave={() => hoveredSession = null}
                          class="absolute left-0.5 right-0.5 rounded-lg border border-white/10 overflow-hidden cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-lg z-10"
                          style="top: {(hour - 8) * 100/12}%; height: {span * 100/12}%;"
                        >
                          <div class="w-full h-full bg-gradient-to-br from-accent/30 to-purple-600/20 hover:from-accent/40 hover:to-purple-600/30 border border-accent/20">
                            <div class="px-2 py-1">
                              <div class="flex items-center justify-between mb-1">
                                <span class="font-bold text-white text-xs">{session.courseCode}</span>
                                <span class="text-xs font-medium {getRatingColor(rating)}">{rating.toFixed(1)}</span>
                              </div>
                              <div class="text-[10px] text-white/70 truncate">
                                {formatTime(session.startTime)} - {formatTime(session.endTime)}
                              </div>
                              {#if span >= 2}
                                <div class="text-[10px] text-white/50 truncate mt-0.5">
                                  {session.professor ? `${session.professor.firstName} ${session.professor.lastName}` : session.courseName}
                                </div>
                              {/if}
                            </div>
                          </div>
                        </button>
                      {/if}
                    {/each}
                  </div>
                </div>
              {/each}
            </div>
          </div>

          <!-- Footer Info Bar -->
          <div class="px-5 py-3 bg-surface/50 border-t border-white/5 flex items-center justify-between">
            <div class="flex items-center gap-6 text-sm">
              <div class="flex items-center gap-2">
                <span class="text-secondary">Overall Score:</span>
                <span class="font-bold {getRatingColor(getOverallScore(schedule))}">{getOverallScore(schedule).toFixed(1)}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-secondary">Credits:</span>
                <span class="font-medium text-white">{schedule.totalCredits || schedule.schedule.reduce((sum, s) => sum + (s.course?.credits || 3), 0)}</span>
              </div>
            </div>
            <div class="flex items-center gap-4 text-xs text-secondary">
              <span>Click background schedules to switch</span>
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
          <h4 class="font-bold text-white text-lg">{hoveredSession.courseCode}</h4>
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
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span class="text-white">
            {hoveredSession.professor ? `${hoveredSession.professor.firstName} ${hoveredSession.professor.lastName}` : 'TBA'}
          </span>
        </div>
        
        <div class="flex items-center gap-2 text-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
          <span class="text-white">{dayFull[hoveredSession.dayOfWeek - 1]}</span>
          <span class="text-white/50">{formatTime(hoveredSession.startTime)} - {formatTime(hoveredSession.endTime)}</span>
        </div>
        
        {#if hoveredSession.classroom}
          <div class="flex items-center gap-2 text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            <span class="text-white">{hoveredSession.classroom}</span>
          </div>
        {/if}
        
        {#if hoveredSession.course?.level}
          <div class="flex items-center gap-2 text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            <span class="text-white">Level {hoveredSession.course.level}</span>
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
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
