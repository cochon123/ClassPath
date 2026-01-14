<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { wizard } from '$lib/../stores/wizard';
  import { fly } from 'svelte/transition';
  import Step1_Program from '$lib/../components/wizard/Step1_Program.svelte';
  import Step2_Courses from '$lib/../components/wizard/Step2_Courses.svelte';
  import Step3_Preferences from '$lib/../components/wizard/Step3_Preferences.svelte';
  import Step4_Processing from '$lib/../components/wizard/Step4_Processing.svelte';
  import Step5_Results from '$lib/../components/wizard/Step5_Results.svelte';

  // State derived from store
  let step: number;
  let direction: 'forward' | 'backward';

  wizard.subscribe(s => {
    step = s.step;
    direction = s.direction;
  });

  // Animation params
  const transitionParams = () => ({
    x: direction === 'forward' ? 300 : -300,
    opacity: 0,
    duration: 400
  });

  // Back button handler
  function goBack() {
    wizard.prevStep();
  }
</script>

<div class="min-h-screen bg-background text-primary flex flex-col items-center justify-center p-4 overflow-hidden relative selection:bg-accent selection:text-white">
  
  <!-- Ambient Background Glow -->
  <div class="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none"></div>
  <div class="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>

  <!-- Back Button (Floating, only visible if step > 1) -->
  {#if step > 1 && step < 5}
    <button 
      on:click={goBack}
      class="absolute top-8 left-8 text-secondary hover:text-white transition-colors flex items-center gap-2 z-50 group"
      in:fly={{ y: -20, duration: 300 }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="group-hover:-translate-x-1 transition-transform"><path d="m15 18-6-6 6-6"/></svg>
      <span class="text-lg font-light">Back</span>
    </button>
  {/if}

  <!-- Main Container -->
  <main class="w-full relative min-h-[600px] flex items-center justify-center transition-all duration-500 {step === 5 ? 'max-w-[95vw] h-[90vh]' : 'max-w-5xl'}">
    
    {#key step}
      <div 
        class="absolute inset-0 w-full h-full flex items-center justify-center"
        in:fly={transitionParams()}
        out:fly={{ x: direction === 'forward' ? -300 : 300, opacity: 0, duration: 400 }}
      >
        {#if step === 1}
          <Step1_Program />
        {:else if step === 2}
          <Step2_Courses />
        {:else if step === 3}
          <Step3_Preferences />
        {:else if step === 4}
          <Step4_Processing />
        {:else if step === 5}
          <Step5_Results />
        {/if}
      </div>
    {/key}

  </main>
</div>
