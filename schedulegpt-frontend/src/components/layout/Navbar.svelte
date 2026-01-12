<script lang="ts">
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Programs', href: '/programs' },
    { name: 'Courses', href: '/courses' },
    { name: 'Schedules', href: '/schedules' },
    { name: 'Optimize', href: '/optimization' },
  ];

  let isMenuOpen = false;
</script>

<nav class="glass navbar">
  <div class="container nav-content">
    <!-- Logo -->
    <a href="/" class="logo">
      <span class="logo-text">ScheduleGPT</span>
    </a>

    <!-- Desktop Navigation -->
    <ul class="nav-links">
      {#each navItems as item}
        <li>
          <a href={item.href} class="nav-link">{item.name}</a>
        </li>
      {/each}
    </ul>

    <!-- Mobile Menu Button -->
    <button
      class="mobile-menu-button"
      on:click={() => isMenuOpen = !isMenuOpen}
      aria-label="Toggle menu"
    >
      <span class="hamburger-line"></span>
      <span class="hamburger-line"></span>
      <span class="hamburger-line"></span>
    </button>
   </div>

  <!-- Mobile Menu -->
  {#if isMenuOpen}
    <div class="mobile-menu glass">
      <ul class="mobile-nav-links">
        {#each navItems as item}
          <li>
            <a
              href={item.href}
              class="mobile-nav-link"
              on:click={() => isMenuOpen = false}
            >
              {item.name}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</nav>

<style>
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: var(--space-md) 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .nav-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 1.5rem;
      color: var(--color-text-primary);
      text-decoration: none;
    }

    .logo-text {
      background: var(--color-accent-gradient);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-links {
      display: flex;
      gap: var(--space-lg);
      list-style: none;
    }

    .nav-link {
      font-family: var(--font-body);
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--color-text-secondary);
      text-decoration: none;
      padding: var(--space-sm) var(--space-md);
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
    }

    .nav-link:hover {
      color: var(--color-text-primary);
      background: rgba(139, 92, 246, 0.1);
    }

    .nav-link:focus-visible {
      outline: 2px solid var(--color-accent-primary);
      outline-offset: 2px;
    }

    .mobile-menu-button {
      display: none;
      flex-direction: column;
      gap: 4px;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: var(--space-sm);
    }

    .hamburger-line {
      width: 24px;
      height: 2px;
      background: var(--color-text-primary);
      border-radius: 2px;
      transition: all var(--transition-base);
    }

    .mobile-menu {
      position: fixed;
      top: 70px;
      left: 0;
      right: 0;
      padding: var(--space-lg);
      animation: slideDown var(--transition-base);
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .mobile-nav-links {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
      list-style: none;
    }

    .mobile-nav-link {
      font-size: 1.125rem;
      font-weight: 500;
      color: var(--color-text-primary);
      text-decoration: none;
      padding: var(--space-md);
      display: block;
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
    }

    .mobile-nav-link:hover {
      background: rgba(139, 92, 246, 0.1);
    }

    /* Responsive */
    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }

      .mobile-menu-button {
        display: flex;
      }
    }
  </style>
