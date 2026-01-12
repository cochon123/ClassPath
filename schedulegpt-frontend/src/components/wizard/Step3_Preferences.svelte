<script lang="ts">
  import { wizard } from '../../stores/wizard';
  import { fade } from 'svelte/transition';
  
  let description = '';
  
  function next() {
    wizard.updatePreferences(description);
    wizard.nextStep();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      next();
    }
  }
</script>

<div class="w-full max-w-2xl mx-auto text-center" in:fade>
  <h1 class="text-4xl font-bold mb-4">Your Ideal Schedule</h1>
  <p class="text-xl text-secondary mb-8 font-light">
    Tell the AI your constraints (no morning classes, lunch break, no Friday afternoons...).
  </p>

  <div class="relative group">
    <div class="absolute -inset-1 bg-gradient-to-r from-accent to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
    <textarea
      bind:value={description}
      on:keydown={handleKeydown}
      placeholder="Ex: I don't want classes before 10am on Monday, I need a 1-hour lunch break, and I prefer to have Friday afternoons free..."
      class="relative w-full h-48 bg-surface text-lg p-6 rounded-xl border border-white/10 focus:border-accent/50 focus:ring-0 focus:outline-none resize-none placeholder:text-secondary/30 shadow-2xl transition-all"
      aria-label="Enter your schedule preferences"
    ></textarea>
    
    <!-- Hint -->
    <div class="absolute bottom-4 right-4 text-xs text-secondary/50 pointer-events-none">
      Cmd + Enter to submit
    </div>
  </div>

  <div class="mt-8">
    <button 
      on:click={next}
      class="px-10 py-4 bg-white text-black font-bold text-lg rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)] flex items-center gap-3 mx-auto"
      aria-label="Generate schedule with AI"
    >
      <span class="relative flex h-3 w-3">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
      </span>
      Generate with AI
    </button>
  </div>
</div>
