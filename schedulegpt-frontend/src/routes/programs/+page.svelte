<script lang="ts">
  import { onMount } from 'svelte';
  import { programsApi } from '$lib/api';
  import type { Program } from '$lib/types';

  let programs: Program[] = [];
  let loading = true;
  let showCreateModal = false;

  onMount(async () => {
    try {
      programs = await programsApi.getAll() as Program[];
    } catch (error) {
      console.error('Failed to load programs:', error);
    } finally {
      loading = false;
    }
  });

  const handleCreateProgram = async (event: Event) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const newProgram = {
      name: formData.get('name') as string,
      code: formData.get('code') as string,
      description: formData.get('description') as string,
      duration: parseInt(formData.get('duration') as string),
    };

    try {
      const created = await programsApi.create(newProgram) as Program;
      programs = [...programs, created];
      showCreateModal = false;
      form.reset();
    } catch (error) {
      console.error('Failed to create program:', error);
    }
  };
</script>

<div class="page-container">
  <div class="header">
    <div>
      <h1>Academic Programs</h1>
      <p>Manage and explore all available academic programs</p>
    </div>
    <button class="btn-primary" on:click={() => showCreateModal = true}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Add Program
    </button>
  </div>

  {#if loading}
    <div class="loading-state">
      <div class="spinner"></div>
      <p>Loading programs...</p>
    </div>
  {:else if programs.length === 0}
    <div class="empty-state">
      <div class="empty-icon">📚</div>
      <h2>No programs yet</h2>
      <p>Create your first academic program to get started</p>
    </div>
  {:else}
    <div class="programs-grid">
      {#each programs as program}
        <div class="program-card">
          <div class="program-header">
            <span class="program-code">{program.code}</span>
            <span class="program-duration">{program.duration} semesters</span>
          </div>
          <h3 class="program-name">{program.name}</h3>
          {#if program.description}
            <p class="program-description">{program.description}</p>
          {/if}
          <div class="program-footer">
            <a href={`/courses?programId=${program.id}`} class="btn-secondary">
              View Courses
            </a>
            <a href={`/programs/${program.id}`} class="btn-text">Details →</a>
          </div>
        </div>
      {/each}
    </div>
  {/if}

  <!-- Create Program Modal -->
  {#if showCreateModal}
    <div class="modal-overlay" on:click={() => showCreateModal = false}>
      <div class="modal-content glass" on:click|stopPropagation>
        <div class="modal-header">
          <h2>Create New Program</h2>
          <button class="btn-icon" on:click={() => showCreateModal = false}>✕</button>
        </div>
        <form on:submit={handleCreateProgram} class="modal-body">
          <div class="form-group">
            <label for="name">Program Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g., Bachelor of Computer Science"
              required
            />
          </div>
          <div class="form-group">
            <label for="code">Program Code</label>
            <input
              type="text"
              id="code"
              name="code"
              placeholder="e.g., CS_BSC"
              required
            />
          </div>
          <div class="form-group">
            <label for="duration">Duration (Semesters)</label>
            <input
              type="number"
              id="duration"
              name="duration"
              min="1"
              max="12"
              value="8"
              required
            />
          </div>
          <div class="form-group">
            <label for="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Program description..."
              rows="3"
            ></textarea>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-secondary" on:click={() => showCreateModal = false}>
              Cancel
            </button>
            <button type="submit" class="btn-primary">Create Program</button>
          </div>
        </form>
      </div>
    </div>
  {/if}
</div>

<style>
  .page-container {
    padding: var(--space-3xl) var(--space-lg);
    max-width: 1400px;
    margin: 0 auto;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-3xl);
    flex-wrap: wrap;
    gap: var(--space-lg);
  }

  .header h1 {
    font-size: clamp(2rem, 4vw, 2.5rem);
    margin-bottom: var(--space-sm);
  }

  .header p {
    color: var(--color-text-secondary);
    font-size: 1.125rem;
  }

  .programs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: var(--space-xl);
  }

  .program-card {
    background: var(--color-bg-card);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-xl);
    padding: var(--space-xl);
    transition: all var(--transition-base);
    position: relative;
    overflow: hidden;
  }

  .program-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--color-accent-gradient);
    opacity: 0;
    transition: opacity var(--transition-base);
  }

  .program-card:hover {
    transform: translateY(-4px);
    border-color: var(--color-border-highlight);
    box-shadow: var(--shadow-glow);
  }

  .program-card:hover::before {
    opacity: 1;
  }

  .program-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-md);
  }

  .program-code {
    background: rgba(139, 92, 246, 0.1);
    color: var(--color-accent-primary);
    padding: var(--space-xs) var(--space-sm);
    border-radius: var(--radius-sm);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .program-duration {
    color: var(--color-text-muted);
    font-size: 0.875rem;
  }

  .program-name {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: var(--space-sm);
    color: var(--color-text-primary);
  }

  .program-description {
    color: var(--color-text-secondary);
    margin-bottom: var(--space-xl);
    line-height: 1.6;
  }

  .program-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .loading-state,
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--space-3xl);
    text-align: center;
  }

  .spinner {
    width: 48px;
    height: 48px;
    border: 3px solid var(--color-border);
    border-top-color: var(--color-accent-primary);
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .empty-icon {
    font-size: 4rem;
    margin-bottom: var(--space-lg);
  }

  /* Buttons */
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-md) var(--space-lg);
    background: var(--color-accent-gradient);
    color: var(--color-text-primary);
    border: none;
    border-radius: var(--radius-md);
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
    transition: all var(--transition-base);
  }

  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-glow);
  }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    padding: var(--space-sm) var(--space-md);
    background: rgba(255, 255, 255, 0.05);
    color: var(--color-text-primary);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--radius-md);
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.875rem;
    cursor: pointer;
    text-decoration: none;
    transition: all var(--transition-fast);
  }

  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
  }

  .btn-text {
    background: transparent;
    border: none;
    color: var(--color-accent-primary);
    font-weight: 600;
    font-family: var(--font-body);
    font-size: 0.875rem;
    cursor: pointer;
    transition: color var(--transition-fast);
  }

  .btn-text:hover {
    color: var(--color-accent-secondary);
  }

  .btn-icon {
    background: transparent;
    border: none;
    font-size: 1.25rem;
    cursor: pointer;
    color: var(--color-text-secondary);
    transition: color var(--transition-fast);
    padding: var(--space-xs);
  }

  .btn-icon:hover {
    color: var(--color-text-primary);
  }

  /* Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    animation: fadeIn var(--transition-base);
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .modal-content {
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
    border-radius: var(--radius-xl);
    border: 1px solid var(--color-border);
    animation: scaleUp var(--transition-base);
  }

  @keyframes scaleUp {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-xl);
  }

  .modal-header h2 {
    font-size: 1.5rem;
    margin: 0;
  }

  .modal-body {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  .form-group label {
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.875rem;
    color: var(--color-text-secondary);
  }

  .form-group input,
  .form-group textarea {
    background: var(--color-bg-secondary);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--space-sm) var(--space-md);
    font-family: var(--font-body);
    font-size: 1rem;
    color: var(--color-text-primary);
    transition: border-color var(--transition-fast);
  }

  .form-group input:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: var(--color-accent-primary);
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
  }

  .modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-md);
    margin-top: var(--space-xl);
  }

  @media (max-width: 768px) {
    .header {
      flex-direction: column;
      align-items: flex-start;
    }

    .programs-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
