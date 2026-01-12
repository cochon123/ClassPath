<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, slide } from 'svelte/transition';
  import { programs } from '$lib/stores/programs';
  import { wizard } from '../../stores/wizard';
  import type { Program } from '$lib/types';

  let searchTerm = '';
  let inputElement: HTMLInputElement;
  let filteredPrograms: Program[] = [];
  let selectedIndex = 0;
  let isFocused = false;
  let loading = true;

  // Mock data as fallback
  const mockPrograms: Program[] = [
    { id: 'SD', name: 'Software Development', code: 'SD', description: 'Two-year diploma program focusing on software development, programming, and computer science fundamentals.', semesters: 4, totalCredits: 60, created_at: '', updated_at: '' },
    { id: 'DMS', name: 'Diagnostic Medical Sonography', code: 'DMS', description: 'Advanced medical imaging program training students to become certified sonographers.', semesters: 7, totalCredits: 79.5, created_at: '', updated_at: '' },
    { id: 'CET', name: 'Chemical Engineering Technology', code: 'CET', description: 'Two-year program covering chemical processes, thermodynamics, and industrial engineering.', semesters: 4, totalCredits: 61.5, created_at: '', updated_at: '' },
  ];

  onMount(async () => {
    try {
      await (programs as any).load();
      // If still empty after load, use mock data
      if ($programs.length === 0) {
        (programs as any).set(mockPrograms);
      }
    } catch (e) {
      console.warn('Failed to load programs from API, using mock data');
      (programs as any).set(mockPrograms);
    } finally {
      loading = false;
    }
    inputElement.focus();
  });

  // Reactive search
  $: {
    if (searchTerm.trim() === '') {
      filteredPrograms = [];
    } else {
      const term = searchTerm.toLowerCase();
      filteredPrograms = $programs.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.code.toLowerCase().includes(term) ||
        p.description?.toLowerCase().includes(term)
      );
    }
    // Reset selection index when results change
    selectedIndex = 0;
  }

  function selectProgram(program: Program) {
    wizard.selectProgram(program);
    wizard.nextStep();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (filteredPrograms.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % filteredPrograms.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + filteredPrograms.length) % filteredPrograms.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      selectProgram(filteredPrograms[selectedIndex]);
    }
  }
</script>

<div class="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-4xl mx-auto px-4">
  
  <div class="text-center mb-12 space-y-4">
    <h1 class="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-primary-300">
      Find Your Program
    </h1>
    <p class="text-gray-400 text-lg">
      Start typing to select your academic path
    </p>
  </div>

  <div class="w-full max-w-2xl relative z-20">
    <!-- Search Bar Container -->
    <div 
      class="relative group transition-all duration-300 ease-out"
      class:shadow-lg={isFocused}
      class:scale-105={isFocused}
    >
      <div class="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
        <svg class="h-6 w-6 text-gray-400 group-focus-within:text-primary-400 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      
      <input
        bind:this={inputElement}
        bind:value={searchTerm}
        on:keydown={handleKeydown}
        on:focus={() => isFocused = true}
        on:blur={() => setTimeout(() => isFocused = false, 200)}
        type="text"
        class="block w-full pl-16 pr-6 py-6 text-xl bg-surface border border-white/10 rounded-2xl focus:ring-0 focus:border-primary-500 transition-all placeholder-gray-500 shadow-sm text-white"
        placeholder="e.g. Software Development..."
      />
      
      <!-- Loading indicator -->
      {#if loading}
        <div class="absolute inset-y-0 right-0 pr-6 flex items-center">
          <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-500"></div>
        </div>
      {/if}
    </div>

    <!-- Dropdown Results -->
    {#if filteredPrograms.length > 0}
      <div 
        transition:slide={{ duration: 200 }}
        class="absolute top-full left-0 right-0 mt-4 bg-surface border border-white/10 rounded-2xl shadow-xl overflow-hidden max-h-96 overflow-y-auto"
      >
        {#each filteredPrograms as program, index}
          <button
            class="w-full text-left px-6 py-4 flex items-center justify-between transition-colors duration-150 border-b border-white/5 last:border-0
              {index === selectedIndex ? 'bg-white/10' : 'hover:bg-white/5'}"
            on:click={() => selectProgram(program)}
            on:mouseenter={() => selectedIndex = index}
          >
            <div>
              <div class="flex items-center gap-3">
                <span class="font-bold text-white text-lg">{program.name}</span>
                <span class="px-2 py-0.5 rounded text-xs font-semibold bg-white/10 text-gray-300 border border-white/5">
                  {program.code}
                </span>
              </div>
              {#if program.description}
                <p class="text-sm text-gray-400 mt-1 line-clamp-1">{program.description}</p>
              {/if}
            </div>
            
            <div class="text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        {/each}
      </div>
    {:else if searchTerm.length > 1 && $programs.length > 0}
      <div transition:fade class="absolute top-full left-0 right-0 mt-4 bg-surface border border-white/10 rounded-2xl shadow-lg p-6 text-center text-gray-400">
        No programs found matching "{searchTerm}"
      </div>
    {/if}
  </div>

  <!-- Quick suggestions (if no search) -->
  {#if searchTerm === '' && $programs.length > 0}
    <div transition:fade class="mt-8 flex flex-wrap justify-center gap-3 max-w-2xl">
      <span class="text-sm text-gray-500 w-full text-center mb-1">Popular programs:</span>
      {#each $programs.slice(0, 3) as program}
        <button 
          on:click={() => selectProgram(program)}
          class="px-4 py-2 rounded-full bg-surface border border-white/10 text-gray-300 text-sm hover:border-primary-500 hover:text-primary-400 hover:shadow-sm transition-all"
        >
          {program.name}
        </button>
      {/each}
    </div>
  {/if}
</div>
