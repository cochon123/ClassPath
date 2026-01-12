<script lang="ts">
  import '../lib/design-system.css';
  import Navbar from '../components/layout/Navbar.svelte';
</script>

<div class="app-wrapper">
  <Navbar />
  <main class="main-content">
    <slot />
  </main>
</div>

<style>
  .app-wrapper {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .main-content {
    flex: 1;
    padding-top: 80px; /* Space for fixed navbar */
  }
</style>
