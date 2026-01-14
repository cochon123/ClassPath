<script lang="ts">
  import '../lib/design-system.css';
</script>

<div class="app-wrapper">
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
  }
</style>
