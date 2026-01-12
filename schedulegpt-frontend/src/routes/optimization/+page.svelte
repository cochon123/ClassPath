<script lang="ts">
  import { onMount } from 'svelte';
  import { coursesApi, optimizationApi } from '$lib/api';
  import type { Course, OptimizationJob, OptimizedSchedule } from '$lib/types';

  let courses: Course[] = [];
  let selectedCourses: Set<string> = new Set();
  let loading = false;
  let optimizing = false;
  let result: OptimizedSchedule | null = null;
  let job: OptimizationJob | null = null;
  let maxHoursPerDay = 6;
  let noWeekend = true;
  let preferencesOpen = false;

  onMount(async () => {
    try {
      courses = await coursesApi.getAll() as Course[];
    } catch (error) {
      console.error('Failed to load courses:', error);
    }
  });

  const toggleCourse = (courseId: string) => {
    if (selectedCourses.has(courseId)) {
      selectedCourses.delete(courseId);
    } else {
      selectedCourses.add(courseId);
    }
    selectedCourses = new Set(selectedCourses);
  };

  const handleOptimize = async () => {
    if (selectedCourses.size === 0) {
      alert('Please select at least one course');
      return;
    }

    optimizing = true;
    result = null;
    job = null;

    try {
      const request = {
        courseIds: Array.from(selectedCourses),
        preferences: JSON.stringify({ maxHoursPerDay }),
        constraints: JSON.stringify({ noWeekend }),
      };

      job = await optimizationApi.optimize(request) as OptimizationJob;

      if (job.status === 'completed' && job.result) {
        result = JSON.parse(job.result) as OptimizedSchedule;
      }
    } catch (error) {
      console.error('Optimization failed:', error);
      alert('Optimization failed. Please try again.');
    } finally {
      optimizing = false;
    }
  };

  const getDayName = (day: number) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[day];
  };
</script>

<div class="optimization-page">
  <!-- Header Section -->
  <div class="page-header">
    <div>
      <span class="badge">⚡ AI-Powered</span>
      <h1>Schedule Optimizer</h1>
      <p>Select your courses and let AI create the perfect schedule for you</p>
    </div>
    <button
      class="btn-optimize"
      class:disabled={optimizing || selectedCourses.size === 0}
      on:click={handleOptimize}
    >
      {#if optimizing}
        <div class="btn-spinner"></div>
        Optimizing...
      {:else}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6m5.66-5.66l-4.24 4.24M12 21l4.24-4.24M12 3l-4.24 4.24M5.34 13.66l4.24 4.24M5.34 10.34l4.24-4.24" />
        </svg>
        Optimize Schedule
      {/if}
    </button>
  </div>

  <div class="content-grid">
    <!-- Course Selection -->
    <div class="courses-section">
      <div class="section-header">
        <h2>Select Courses</h2>
        <span class="selected-count">
          {selectedCourses.size} selected
        </span>
      </div>

      {#if loading}
        <div class="loading-spinner"></div>
      {:else if courses.length === 0}
        <div class="empty-state">
          <p>No courses available. <a href="/courses">Create courses first</a>.</p>
        </div>
      {:else}
        <div class="courses-list">
          {#each courses as course}
            <div
              class="course-item"
              class:selected={selectedCourses.has(course.id)}
              on:click={() => toggleCourse(course.id)}
              role="button"
              tabindex="0"
            >
              <div class="course-info">
                <span class="course-code">{course.code}</span>
                <span class="course-name">{course.name}</span>
              </div>
              <div class="course-details">
                <span>{course.credits} credits</span>
                <span>{course.hours_per_week}h/week</span>
              </div>
              {#if selectedCourses.has(course.id)}
                <div class="selected-badge">✓</div>
              {/if}
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <!-- Preferences Panel -->
    <div class="preferences-section">
      <div class="section-header">
        <h2>Preferences</h2>
      </div>

      <div class="preferences-content">
        <div class="preference-item">
          <label class="preference-label">Max Hours Per Day</label>
          <input
            type="range"
            min="2"
            max="10"
            bind:value={maxHoursPerDay}
            class="range-slider"
          />
          <span class="preference-value">{maxHoursPerDay}h</span>
        </div>

        <div class="preference-item">
          <label class="preference-label">
            <input type="checkbox" bind:checked={noWeekend} class="checkbox" />
            Avoid Weekends
          </label>
        </div>

        <div class="info-card glass">
          <div class="info-icon">💡</div>
          <div class="info-content">
            <h4>Pro Tip</h4>
            <p>Select 4-6 courses for optimal results. AI will automatically resolve conflicts and balance your schedule.</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Optimization Results -->
  {#if result}
    <div class="results-section">
      <div class="results-header">
        <div>
          <span class="badge">✨ Optimized</span>
          <h2>Your Schedule</h2>
        </div>
        <div class="results-summary">
          <div class="summary-item">
            <span class="summary-value">{result.totalCredits}</span>
            <span class="summary-label">Credits</span>
          </div>
          <div class="summary-item">
            <span class="summary-value">{result.totalHours}</span>
            <span class="summary-label">Hours/Week</span>
          </div>
        </div>
      </div>

      <div class="summary-card glass">
        <p class="summary-text">{result.summary}</p>
      </div>

      <div class="schedule-grid">
        {#each [0, 1, 2, 3, 4, 5, 6] as dayIndex}
          {@const daySchedule = result.schedule.filter(s => s.dayOfWeek === dayIndex)}
          <div class="schedule-day">
            <h3 class="day-name">{getDayName(dayIndex)}</h3>
            {#if daySchedule.length > 0}
              <div class="day-sessions">
                {#each daySchedule as session}
                  <div class="session-card glass">
                    <div class="session-time">{session.startTime} - {session.endTime}</div>
                    <div class="session-content">
                      <div class="session-course-code">{session.courseCode}</div>
                      <div class="session-course-name">{session.courseName}</div>
                    </div>
                  </div>
                {/each}
              </div>
            {:else}
              <div class="day-empty">Free</div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .optimization-page {
    padding: var(--space-3xl) var(--space-lg);
    max-width: 1600px;
    margin: 0 auto;
  }

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: var(--space-3xl);
    gap: var(--space-lg);
    flex-wrap: wrap;
  }

  .page-header h1 {
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    margin-bottom: var(--space-sm);
  }

  .page-header p {
    color: var(--color-text-secondary);
    font-size: 1.125rem;
  }

  .badge {
    display: inline-block;
    padding: var(--space-xs) var(--space-sm);
    background: rgba(139, 92, 246, 0.15);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-accent-primary);
    margin-bottom: var(--space-md);
  }

  .btn-optimize {
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-md) var(--space-xl);
    background: var(--color-accent-gradient);
    color: var(--color-text-primary);
    border: none;
    border-radius: var(--radius-full);
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all var(--transition-base);
    box-shadow: var(--shadow-glow);
  }

  .btn-optimize:hover:not(.disabled) {
    transform: translateY(-2px);
    box-shadow: var(--shadow-glow-lg);
  }

  .btn-optimize.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .btn-spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .content-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: var(--space-3xl);
  }

  .courses-section,
  .preferences-section {
    background: var(--color-bg-card);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    padding: var(--space-xl);
    height: fit-content;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-lg);
  }

  .section-header h2 {
    font-size: 1.5rem;
    margin: 0;
  }

  .selected-count {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
    background: var(--color-bg-secondary);
    padding: var(--space-xs) var(--space-sm);
    border-radius: var(--radius-full);
  }

  .courses-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
  }

  .course-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space-md);
    background: var(--color-bg-secondary);
    border: 2px solid transparent;
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all var(--transition-fast);
    position: relative;
  }

  .course-item:hover {
    background: rgba(139, 92, 246, 0.05);
    transform: translateX(4px);
  }

  .course-item.selected {
    border-color: var(--color-accent-primary);
    background: rgba(139, 92, 246, 0.1);
  }

  .course-item:focus-visible {
    outline: 2px solid var(--color-accent-primary);
    outline-offset: 2px;
  }

  .course-info {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
  }

  .course-code {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--color-accent-primary);
    font-weight: 600;
  }

  .course-name {
    font-weight: 600;
    color: var(--color-text-primary);
  }

  .course-details {
    display: flex;
    gap: var(--space-md);
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }

  .selected-badge {
    position: absolute;
    top: var(--space-md);
    right: var(--space-md);
    width: 24px;
    height: 24px;
    background: var(--color-accent-primary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 0.75rem;
  }

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid var(--color-border);
    border-top-color: var(--color-accent-primary);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: var(--space-2xl) auto;
  }

  .empty-state {
    text-align: center;
    padding: var(--space-3xl);
    color: var(--color-text-secondary);
  }

  .empty-state a {
    color: var(--color-accent-primary);
  }

  .preferences-content {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
  }

  .preference-item {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  .preference-label {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--color-text-primary);
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  .range-slider {
    width: 100%;
    height: 6px;
    -webkit-appearance: none;
    background: var(--color-bg-elevated);
    border-radius: var(--radius-full);
    outline: none;
  }

  .range-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    background: var(--color-accent-primary);
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 0 10px rgba(139, 92, 246, 0.3);
  }

  .preference-value {
    font-size: 0.875rem;
    color: var(--color-accent-secondary);
    font-weight: 600;
  }

  .checkbox {
    width: 20px;
    height: 20px;
    accent-color: var(--color-accent-primary);
  }

  .info-card {
    display: flex;
    gap: var(--space-md);
    padding: var(--space-md);
    border-radius: var(--radius-lg);
  }

  .info-icon {
    font-size: 1.5rem;
  }

  .info-content h4 {
    font-size: 1rem;
    margin: 0 0 var(--space-xs);
  }

  .info-content p {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
    line-height: 1.5;
    margin: 0;
  }

  /* Results */
  .results-section {
    margin-top: var(--space-3xl);
    animation: slideUp 0.6s ease-out;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .results-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: var(--space-xl);
    gap: var(--space-lg);
    flex-wrap: wrap;
  }

  .results-header h2 {
    font-size: clamp(2rem, 4vw, 2.5rem);
    margin-bottom: var(--space-sm);
  }

  .results-summary {
    display: flex;
    gap: var(--space-xl);
  }

  .summary-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .summary-value {
    font-size: 2.5rem;
    font-weight: 800;
    background: var(--color-accent-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
  }

  .summary-label {
    font-size: 0.875rem;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .summary-card {
    padding: var(--space-lg);
    margin-bottom: var(--space-xl);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(139, 92, 246, 0.2);
  }

  .summary-text {
    font-size: 1.125rem;
    line-height: 1.6;
    color: var(--color-text-primary);
    margin: 0;
  }

  .schedule-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: var(--space-md);
  }

  .schedule-day {
    background: var(--color-bg-card);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .day-name {
    font-size: 1rem;
    font-weight: 700;
    padding: var(--space-md);
    text-align: center;
    border-bottom: 1px solid var(--color-border);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-accent-secondary);
  }

  .day-sessions {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    padding: var(--space-md);
  }

  .session-card {
    padding: var(--space-md);
    border-radius: var(--radius-md);
    transition: all var(--transition-fast);
    border-left: 3px solid var(--color-accent-primary);
  }

  .session-card:hover {
    transform: scale(1.02);
    box-shadow: var(--shadow-lg);
  }

  .session-time {
    font-size: 0.75rem;
    color: var(--color-accent-secondary);
    font-weight: 600;
    margin-bottom: var(--space-xs);
  }

  .session-course-code {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--color-accent-primary);
    font-weight: 600;
  }

  .session-course-name {
    font-size: 0.875rem;
    color: var(--color-text-primary);
  }

  .day-empty {
    padding: var(--space-xl);
    text-align: center;
    color: var(--color-text-muted);
    font-size: 0.875rem;
    font-style: italic;
  }

  @media (max-width: 1024px) {
    .content-grid {
      grid-template-columns: 1fr;
    }

    .results-header {
      flex-direction: column;
      align-items: flex-start;
    }

    .results-summary {
      width: 100%;
      justify-content: space-around;
    }

    .schedule-grid {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
  }

  @media (max-width: 768px) {
    .page-header {
      flex-direction: column;
      align-items: flex-start;
    }

    .course-item {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--space-sm);
    }
  }
</style>
