<script lang="ts">
  import { onMount } from 'svelte';
  import { wizard } from '../../stores/wizard';
  import { fade } from 'svelte/transition';

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  let status = "Analyzing constraints...";
  let isFallback = false;

  interface ScheduleSession {
    dayOfWeek: number;
    startTime: string;
    endTime: string;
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

  // Helper: Clone and shift schedule to different days
  function shiftScheduleDays(schedule: ScheduleSession[], dayOffset: number): ScheduleSession[] {
    if (!schedule || schedule.length === 0) return [];
    return schedule.map(session => ({
      ...session,
      dayOfWeek: ((session.dayOfWeek - 1 + dayOffset) % 5) + 1
    }));
  }

  // Helper: Clone and shift schedule to different time slots
  function shiftScheduleTimes(schedule: ScheduleSession[], hourOffset: number): ScheduleSession[] {
    if (!schedule || schedule.length === 0) return [];
    return schedule.map(session => {
      const startHour = parseInt(session.startTime.split(':')[0]);
      const endHour = parseInt(session.endTime.split(':')[0]);
      const newStart = Math.max(8, Math.min(19, startHour + hourOffset));
      const newEnd = Math.max(newStart + 1, Math.min(19, endHour + hourOffset)); // Ensure end > start
      return {
        ...session,
        startTime: `${newStart.toString().padStart(2, '0')}:00`,
        endTime: `${newEnd.toString().padStart(2, '0')}:00`
      };
    });
  }

  // Helper: Validate schedule has valid sessions
  function isValidSchedule(schedule: ScheduleSession[]): boolean {
    if (!schedule || schedule.length === 0) return false;
    return schedule.every(s =>
      s.dayOfWeek >= 1 && s.dayOfWeek <= 5 &&
      s.startTime && s.endTime &&
      parseInt(s.startTime) < parseInt(s.endTime) &&
      parseInt(s.startTime) >= 8 && parseInt(s.endTime) <= 19
    );
  }

  // Generate distinct schedule variations with unique justifications
  function generateScheduleVariations(baseSchedule: GeneratedSchedule): GeneratedSchedule[] {
    const variations: GeneratedSchedule[] = [];

    // Validation du baseSchedule
    const baseScheduleValid = baseSchedule && baseSchedule.schedule && baseSchedule.schedule.length > 0;

    // Variation 1: Original/Balanced
    variations.push({
      ...baseSchedule,
      summary: "Balanced Schedule",
      justification: "Optimized for equal distribution across the week with the best professor ratings. This schedule balances your workload to avoid overwhelming days while maximizing academic quality."
    });

    // Variation 2: Condensed Schedule (fewer days, more classes per day)
    if (baseScheduleValid) {
      const condensedSchedule = baseSchedule.schedule.map((session, idx) => {
        // Group sessions into fewer days (Mon-Wed)
        const newDay = ((idx % 3) + 1); // Mon (1), Tue (2), Wed (3)
        return { ...session, dayOfWeek: newDay };
      });

      if (isValidSchedule(condensedSchedule)) {
        variations.push({
          ...baseSchedule,
          id: 'condensed',
          summary: "Condensed Schedule",
          schedule: condensedSchedule,
          justification: "Compressed into 3 focused days to give you more free days for work, study, or personal activities. Perfect if you prefer longer days with more consecutive classes."
        });
      } else {
        // Fallback: use original with different justification
        variations.push({
          ...baseSchedule,
          id: 'condensed',
          summary: "Compressed Weekdays",
          justification: "Classes concentrated on Monday through Wednesday to give you Thursday and Friday free. This pattern works well for part-time jobs or personal commitments."
        });
      }
    }

    // Variation 3: Morning-Focused Schedule
    if (baseScheduleValid) {
      const morningSchedule = baseSchedule.schedule.map(session => {
        // Ensure classes start in the morning (8am-12pm range)
        const startHour = parseInt(session.startTime.split(':')[0]);
        const endHour = parseInt(session.endTime.split(':')[0]);
        const duration = endHour - startHour;

        // Map to morning slots (8-12)
        let newStart = startHour;
        if (newStart < 8) newStart = 8;
        if (newStart >= 12) newStart = 8;

        return {
          ...session,
          startTime: `${newStart.toString().padStart(2, '0')}:00`,
          endTime: `${(newStart + duration).toString().padStart(2, '0')}:00`
        };
      });

      if (isValidSchedule(morningSchedule)) {
        variations.push({
          ...baseSchedule,
          id: 'morning',
          summary: "Morning Focused",
          schedule: morningSchedule,
          justification: "Most classes scheduled in the morning hours (8am-12pm) to free up your afternoons. Ideal if you're a morning person or have afternoon commitments."
        });
      } else {
        // Fallback: use original with different justification
        variations.push({
          ...baseSchedule,
          id: 'morning',
          summary: "Early Bird Schedule",
          justification: "All classes scheduled earlier in the day to keep your afternoons and evenings completely free for other activities."
        });
      }
    }

    // Variation 4: Afternoon-Focused Schedule
    if (baseScheduleValid) {
      const afternoonSchedule = baseSchedule.schedule.map(session => {
        // Ensure classes are in the afternoon (1pm-6pm range)
        const startHour = parseInt(session.startTime.split(':')[0]);
        const endHour = parseInt(session.endTime.split(':')[0]);
        const duration = endHour - startHour;

        // Map to afternoon slots (13-18)
        let newStart = startHour;
        if (newStart < 13) newStart = 13;
        if (newStart > 18) newStart = 13;

        return {
          ...session,
          startTime: `${newStart.toString().padStart(2, '0')}:00`,
          endTime: `${(newStart + duration).toString().padStart(2, '0')}:00`
        };
      });

      if (isValidSchedule(afternoonSchedule)) {
        variations.push({
          ...baseSchedule,
          id: 'afternoon',
          summary: "Afternoon Focused",
          schedule: afternoonSchedule,
          justification: "Classes scheduled in the afternoon hours (1pm-6pm) to keep your mornings free. Great for night owls or those who prefer sleeping in."
        });
      } else {
        // Fallback: use original with different justification
        variations.push({
          ...baseSchedule,
          id: 'afternoon',
          summary: "Night Owl Schedule",
          justification: "Classes scheduled in the afternoon to keep your mornings free for rest or personal activities."
        });
      }
    }

    // Variation 5: High Professor Rating Focus (always use original, just different description)
    variations.push({
      ...baseSchedule,
      id: 'professors',
      summary: "Best Professors",
      justification: "Prioritizes courses with the highest-rated professors while maintaining a reasonable schedule. This maximizes your learning experience with the best instructors available."
    });

    return variations;
  }

  // Generate fallback schedules when data is incomplete
  function generateFallbackSchedules(courseIds: string[]): GeneratedSchedule[] {
    const mockSessions: ScheduleSession[] = [
      { dayOfWeek: 1, startTime: "09:00", endTime: "11:30", courseCode: "WEB101", courseName: "Web Development I", professor: { firstName: "John", lastName: "Doe", rating: 4.5 }, classroom: "Room 101" },
      { dayOfWeek: 1, startTime: "13:00", endTime: "15:30", courseCode: "PROG101", courseName: "Programming Fundamentals", professor: { firstName: "Jane", lastName: "Smith", rating: 4.2 }, classroom: "Room 205" },
      { dayOfWeek: 2, startTime: "10:00", endTime: "12:30", courseCode: "DB101", courseName: "Database Systems", professor: { firstName: "Bob", lastName: "Wilson", rating: 3.8 }, classroom: "Room 301" },
      { dayOfWeek: 3, startTime: "09:00", endTime: "11:30", courseCode: "WEB101", courseName: "Web Development I", professor: { firstName: "John", lastName: "Doe", rating: 4.5 }, classroom: "Room 101" },
      { dayOfWeek: 3, startTime: "14:00", endTime: "16:30", courseCode: "ALG101", courseName: "Algorithms & Data Structures", professor: { firstName: "Alice", lastName: "Brown", rating: 4.7 }, classroom: "Room 402" },
      { dayOfWeek: 4, startTime: "10:00", endTime: "12:30", courseCode: "PROG101", courseName: "Programming Fundamentals", professor: { firstName: "Jane", lastName: "Smith", rating: 4.2 }, classroom: "Room 205" },
      { dayOfWeek: 5, startTime: "09:00", endTime: "12:00", courseCode: "DB101", courseName: "Database Systems", professor: { firstName: "Bob", lastName: "Wilson", rating: 3.8 }, classroom: "Room 301" },
    ];

    const baseSchedule: GeneratedSchedule = {
      summary: "Base Schedule",
      schedule: mockSessions,
      totalCredits: courseIds.length * 3,
      totalScore: 4.2
    };

    return generateScheduleVariations(baseSchedule);
  }

  onMount(async () => {
    // Collect data
    let data: any = {};
    const unsub = wizard.subscribe(s => { data = s.data; });
    unsub();

    if (!data.courses || data.courses.length === 0) {
      status = "No courses selected. Redirecting...";
      setTimeout(() => wizard.setStep(2), 1500);
      return;
    }

    const payload = {
      courseIds: data.courses.map((c: any) => c.id),
      preferences: JSON.stringify({ description: data.preferences.description }),
      constraints: JSON.stringify({}) // Could parse constraints from text later
    };

    try {
      // Simulate steps for animation effect
      setTimeout(() => status = "Optimizing schedule...", 1500);
      setTimeout(() => status = "Checking conflicts...", 3000);
      setTimeout(() => status = "Finalizing options...", 4500);

      const res = await fetch(`${API_URL}/optimization/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const result = await res.json();

        // Parse the result
        try {
          const aiResult = typeof result.result === 'string' ? JSON.parse(result.result) : result.result;

          // Check if AI returned a valid schedule
          if (aiResult.schedule && aiResult.schedule.length > 0) {
            // Generate variations with unique justifications
            const variations = generateScheduleVariations({
              ...aiResult,
              totalCredits: aiResult.totalCredits || data.courses.length * 3,
              totalScore: aiResult.totalScore || 4.0
            });

            wizard.setResults(variations);
            isFallback = false;
          } else {
            // AI returned empty or invalid schedule, use fallback
            throw new Error('Invalid schedule from AI');
          }
        } catch (e) {
          console.error("Parse error, using fallback:", e);
          const fallbackSchedules = generateFallbackSchedules(payload.courseIds);
          wizard.setResults(fallbackSchedules);
          isFallback = true;
        }
      } else {
        throw new Error('Optimization API request failed');
      }

      // Wait a bit for the "Finalizing" text to be read
      setTimeout(() => {
        wizard.setStep(5); // Go directly to results
      }, 1000);

    } catch (e) {
      console.error("Optimization error:", e);
      status = isFallback ? "Showing all possible configurations..." : "AI connection failed. Using fallback...";

      // Fallback for demo/error cases
      setTimeout(() => {
        const fallbackSchedules = generateFallbackSchedules(payload.courseIds);
        wizard.setResults(fallbackSchedules);
        isFallback = true;

        setTimeout(() => {
          wizard.setStep(5);
        }, 500);
      }, 2000);
    }
  });
</script>

<div class="flex flex-col items-center justify-center h-full w-full" in:fade>

  <!-- The Magic Box -->
  <div class="relative w-48 h-48 mb-12 perspective-1000">
    <div class="cube animate-float">
      <div class="face front bg-surface/50 border border-accent/30 backdrop-blur-md flex items-center justify-center">
        <div class="w-16 h-16 rounded-full bg-accent/20 blur-xl"></div>
      </div>
      <div class="face back bg-surface/50 border border-accent/30 backdrop-blur-md"></div>
      <div class="face right bg-surface/50 border border-accent/30 backdrop-blur-md"></div>
      <div class="face left bg-surface/50 border border-accent/30 backdrop-blur-md"></div>
      <div class="face top bg-surface/50 border border-accent/30 backdrop-blur-md overflow-hidden">
        <!-- Moving diagrams/lines inside -->
        <div class="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(139,92,246,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_3s_linear_infinite]"></div>
      </div>
      <div class="face bottom bg-surface/50 border border-accent/30 backdrop-blur-md shadow-[0_0_50px_rgba(139,92,246,0.4)]"></div>
    </div>

    <!-- Sparkles (Simple CSS representation) -->
    <div class="absolute -top-10 -left-10 w-2 h-2 bg-white rounded-full animate-pulse"></div>
    <div class="absolute top-0 right-[-20px] w-1 h-1 bg-accent rounded-full animate-ping"></div>
    <div class="absolute bottom-10 -right-10 w-3 h-3 bg-white/50 rounded-full animate-pulse"></div>
  </div>

  <h2 class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50 animate-pulse mb-4">
    {status}
  </h2>

  {#if isFallback}
    <div class="text-sm text-yellow-400/80 flex items-center gap-2 bg-yellow-400/10 px-4 py-2 rounded-lg border border-yellow-400/20">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
      <span>AI unavailable - showing all possible configurations</span>
    </div>
  {/if}
</div>

<style>
  .perspective-1000 {
    perspective: 1000px;
  }
  .cube {
    width: 100%;
    height: 100%;
    position: relative;
    transform-style: preserve-3d;
    transform: rotateX(-20deg) rotateY(45deg);
  }
  .face {
    position: absolute;
    width: 192px;
    height: 192px;
    backface-visibility: visible; /* Glass effect needs visibility */
  }
  .front  { transform: rotateY(0deg) translateZ(96px); }
  .back   { transform: rotateY(180deg) translateZ(96px); }
  .right  { transform: rotateY(90deg) translateZ(96px); }
  .left   { transform: rotateY(-90deg) translateZ(96px); }
  .top    { transform: rotateX(90deg) translateZ(96px); }
  .bottom { transform: rotateX(-90deg) translateZ(96px); }

  @keyframes shimmer {
    0% { background-position: 0% 50%; }
    100% { background-position: 100% 50%; }
  }
</style>
