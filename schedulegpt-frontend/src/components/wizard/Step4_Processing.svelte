<script lang="ts">
  import { onMount } from 'svelte';
  import { wizard } from '../../stores/wizard';
  import { fade } from 'svelte/transition';

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  let status = "Analyzing constraints...";
  
  onMount(async () => {
    // Collect data
    let data: any = {};
    const unsub = wizard.subscribe(s => { data = s.data; });
    unsub();

    const payload = {
      courseIds: data.courses.map((c: any) => c.id),
      preferences: JSON.stringify({ description: data.preferences.description }),
      constraints: JSON.stringify({}) // Could parse constraints from text later
    };

    try {
      // Simulate steps for animation effect
      setTimeout(() => status = "Optimizing schedule...", 1500);
      setTimeout(() => status = "Checking conflicts...", 3000);
      setTimeout(() => status = "Finalizing the magic...", 4500);

      const res = await fetch(`${API_URL}/optimization/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const result = await res.json();
        let schedules: any[] = [];
        
        // Parse the result
        // Check if result.result is a string (JSON string) or object
        try {
          const aiResult = typeof result.result === 'string' ? JSON.parse(result.result) : result.result;
          // Format into array if single schedule returned
          if (aiResult.schedule) {
            schedules = [aiResult]; 
            // Mock variations for the carousel effect
            schedules.push({...aiResult, summary: "Alternative: Plus compacte"});
            schedules.push({...aiResult, summary: "Alternative: Matinées libres"});
          }
        } catch (e) {
          console.error("Parse error", e);
        }

        wizard.setResults(schedules);
        
        // Wait a bit for the "Finalisation" text to be read
        setTimeout(() => {
          wizard.nextStep();
        }, 1000);
      } else {
        throw new Error('Optimization failed');
      }
    } catch (e) {
      console.error(e);
      status = "AI connection error.";
      // Fallback for demo
      setTimeout(() => {
         wizard.setResults([
            {
                summary: "Balanced Schedule",
                schedule: [
                    { dayOfWeek: 1, startTime: "09:00", endTime: "12:00", courseCode: "WEB101", courseName: "HTML & CSS" },
                    { dayOfWeek: 3, startTime: "14:00", endTime: "17:00", courseCode: "JS101", courseName: "JavaScript I" }
                ]
            },
            {
                summary: "Free Mornings",
                schedule: [
                    { dayOfWeek: 2, startTime: "13:00", endTime: "16:00", courseCode: "WEB101", courseName: "HTML & CSS" },
                    { dayOfWeek: 4, startTime: "13:00", endTime: "16:00", courseCode: "JS101", courseName: "JavaScript I" }
                ]
            }
         ]);
         wizard.nextStep();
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

  <h2 class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50 animate-pulse">
    {status}
  </h2>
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
