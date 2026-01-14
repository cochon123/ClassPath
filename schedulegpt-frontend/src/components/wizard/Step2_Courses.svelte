<script lang="ts">
  import { onMount } from 'svelte';
  import { wizard } from '../../stores/wizard';
  import { fade, scale, fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  interface Course {
    id: string;
    code: string;
    name: string;
    credits: number;
    level?: number;
    semester?: number;
    description?: string;
    prerequisites?: Course[];
    prerequisiteOf?: Course[];
  }

  let courses: Course[] = [];
  let selectedCourses: Course[] = [];
  let loading = true;
  let streams: Course[][] = [];

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  let programId = '';

  onMount(async () => {
    let unsub = wizard.subscribe(s => { programId = s.data.program?.id || ''; });
    unsub();

    if (!programId) {
      wizard.prevStep();
      return;
    }

    try {
      const res = await fetch(`${API_URL}/courses?programId=${programId}`);
      if (res.ok) {
        courses = await res.json();
      } else {
        throw new Error('Failed');
      }
    } catch (e) {
      const mockCourses = [
        { id: 'SD-CPRG-101', code: 'CPRG-101', name: 'Intro to Programming', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-102', code: 'CPRG-102', name: 'Data Structures', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-111', code: 'CPRG-111', name: 'Web Fundamentals', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-112', code: 'CPRG-112', name: 'Database Basics', credits: 3, level: 1, semester: 1 },
        { id: 'SD-CPRG-121', code: 'CPRG-121', name: 'Algorithms', credits: 3, level: 1, semester: 2 },
        { id: 'SD-CPRG-201', code: 'CPRG-201', name: 'OOP Principles', credits: 3, level: 2, semester: 2 },
        { id: 'SD-CPRG-202', code: 'CPRG-202', name: 'Software Engineering', credits: 3, level: 2, semester: 2 },
        { id: 'SD-CPRG-211', code: 'CPRG-211', name: 'Web Development', credits: 3, level: 2, semester: 2 },
        { id: 'SD-CPRG-212', code: 'CPRG-212', name: 'Mobile Development', credits: 3, level: 2, semester: 3 },
        { id: 'SD-CPRG-301', code: 'CPRG-301', name: 'Advanced Topics', credits: 3, level: 3, semester: 3 },
        { id: 'SD-CPRG-302', code: 'CPRG-302', name: 'Cloud Computing', credits: 3, level: 3, semester: 3 },
        { id: 'SD-CPRG-311', code: 'CPRG-311', name: 'DevOps', credits: 3, level: 3, semester: 4 },
        { id: 'SD-CPRG-401', code: 'CPRG-401', name: 'Capstone Project', credits: 6, level: 4, semester: 4 },
        { id: 'SD-CPRG-402', code: 'CPRG-402', name: 'AI & Machine Learning', credits: 3, level: 4, semester: 4 },
        { id: 'SD-CPRG-411', code: 'CPRG-411', name: 'Security', credits: 3, level: 4, semester: 4 },
      ] as Course[]; // Cast to Course[] to satisfy type locally

      // Manually link some mock data to show functionality if API fails
      const map = new Map(mockCourses.map(c => [c.id, c]));
      // Example links
      const link = (from: string, to: string) => {
         const f = map.get(from);
         const t = map.get(to);
         if(f && t) {
            t.prerequisites = t.prerequisites || [];
            t.prerequisites.push(f);
            f.prerequisiteOf = f.prerequisiteOf || [];
            f.prerequisiteOf.push(t);
         }
      };
      
      link('SD-CPRG-101', 'SD-CPRG-201'); // Intro -> OOP
      link('SD-CPRG-201', 'SD-CPRG-301'); // OOP -> Advanced
      link('SD-CPRG-111', 'SD-CPRG-211'); // Web Fund -> Web Dev
      link('SD-CPRG-211', 'SD-CPRG-401'); // Web Dev -> Capstone
      
      courses = mockCourses;
    } finally {
      organizeStreams();
      loading = false;
    }
  });

  function organizeStreams() {
    // 1. Identification des noeuds sans prérequis internes (Racines des flux)
    // Nous prenons les cours de niveau 1 ou ceux qui n'ont pas de prérequis dans l'ensemble actuel
    const roots: Course[] = [];
    const courseMap = new Map(courses.map(c => [c.id, c]));
    
    // Build adjacency locally to ensure we traverse what we have
    const adj = new Map<string, string[]>();
    const inDegree = new Map<string, number>();
    
    courses.forEach(c => {
        inDegree.set(c.id, 0);
        adj.set(c.id, []);
    });

    courses.forEach(c => {
        if (c.prerequisites) {
            c.prerequisites.forEach(p => {
                if(courseMap.has(p.id)) {
                    adj.get(p.id)?.push(c.id);
                    inDegree.set(c.id, (inDegree.get(c.id) || 0) + 1);
                }
            });
        }
    });

    // Find roots
    courses.forEach(c => {
        if ((inDegree.get(c.id) || 0) === 0) {
            roots.push(c);
        }
    });

    // Sort roots by semester/code
    roots.sort((a, b) => (a.semester || 0) - (b.semester || 0) || a.code.localeCompare(b.code));

    const visited = new Set<string>();
    const resultStreams: Course[][] = [];

    function buildStream(node: Course): Course[] {
        if (visited.has(node.id)) return [];
        visited.add(node.id);
        
        const chain = [node];
        const childrenIds = adj.get(node.id) || [];
        
        // Find children objects
        const children = childrenIds
            .map(id => courseMap.get(id))
            .filter((c): c is Course => !!c)
            .sort((a, b) => (a.semester || 0) - (b.semester || 0));

        if (children.length > 0) {
            // First child continues this stream
            const primary = children[0];
            chain.push(...buildStream(primary));
            
            // Other children branch off into new streams
            for (let i = 1; i < children.length; i++) {
                const branch = buildStream(children[i]);
                if (branch.length > 0) {
                    resultStreams.push(branch);
                }
            }
        }
        return chain;
    }

    roots.forEach(root => {
        const stream = buildStream(root);
        if (stream.length > 0) {
            resultStreams.push(stream);
        }
    });
    
    // Add any unconnected cycles or leftovers (should ideally not happen in DAG, but safe to handle)
    courses.forEach(c => {
        if (!visited.has(c.id)) {
            resultStreams.push([c]);
            visited.add(c.id);
        }
    });
    
    // Optional: Sort streams by the semester of their first element
    resultStreams.sort((a, b) => (a[0].semester || 0) - (b[0].semester || 0));

    streams = resultStreams;
  }

  // Subscribe to store for selected courses
  wizard.subscribe(s => {
    selectedCourses = s.data.courses;
  });

  function toggle(course: Course) {
    wizard.toggleCourse(course);
  }

  function next() {
    if (selectedCourses.length > 0) {
      wizard.nextStep();
    }
  }

  // Check if course is selected
  function isSelected(course: Course): boolean {
    return selectedCourses.some(c => c.id === course.id);
  }
</script>

<div class="w-full max-w-7xl mx-auto h-[700px] flex flex-col" in:fade>
  <div class="text-center mb-6 shrink-0">
    <h1 class="text-3xl md:text-4xl font-bold mb-2">Which courses do you want?</h1>
    <p class="text-secondary font-light">Select your courses. They are organized by prerequisite chains.</p>
  </div>

  {#if loading}
    <div class="flex-1 flex items-center justify-center">
      <div class="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
    </div>
  {:else}
    <!-- Columns Container -->
    <div class="flex-1 overflow-x-auto overflow-y-hidden flex gap-6 px-4 pb-4 custom-scrollbar snap-x">
      {#each streams as stream, i}
        <div 
            class="flex flex-col gap-4 min-w-[280px] w-[300px] shrink-0 snap-start pt-2"
            in:fly={{ y: 50, duration: 500, delay: i * 100, easing: cubicOut }}
        >
          <!-- Stream Header (Optional, maybe show subject or derived name) -->
          <div class="text-xs text-secondary/50 uppercase tracking-widest font-bold text-center mb-2">
            Stream {i + 1}
          </div>

          {#each stream as course, j}
            {@const selected = isSelected(course)}
            
            <!-- Connection Line (if not first) -->
            {#if j > 0}
              <div class="flex justify-center -my-2 py-2 relative z-0">
                <div class="w-0.5 h-6 bg-white/10"></div>
                <div class="absolute bottom-1 text-white/10">
                    <svg width="12" height="6" viewBox="0 0 12 6" fill="currentColor"><path d="M6 6L0 0h12L6 6z"/></svg>
                </div>
              </div>
            {/if}

            <button
              on:click={() => toggle(course)}
              class="relative group rounded-xl p-4 text-left transition-all duration-300 border backdrop-blur-sm z-10
              {selected 
                ? 'bg-accent/10 border-accent shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)] translate-y-[-2px]' 
                : 'bg-surface/40 border-white/5 hover:bg-surface/60 hover:border-white/20'}"
            >
              <div class="flex justify-between items-start mb-2">
                 <div class="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono bg-black/30 text-secondary/80 border border-white/5">
                    {course.code}
                 </div>
                 <div class="text-[10px] items-center flex gap-1 text-secondary">
                    <span class="inline-block w-2 h-2 rounded-full {selected ? 'bg-accent' : 'bg-white/20'}"></span>
                    Sem {course.semester}
                 </div>
              </div>
              
              <h3 class="font-bold text-white mb-1 line-clamp-2 text-sm leading-tight {selected ? 'text-accent' : ''}">
                {course.name}
              </h3>
              
              <div class="flex justify-between items-end mt-3">
                 <div class="text-xs text-secondary">{course.credits} Credits</div>
                 
                 <!-- Selection Circle -->
                 <div class="w-5 h-5 rounded-full flex items-center justify-center transition-colors
                    {selected ? 'bg-accent text-white' : 'border border-white/20 group-hover:border-white/40'}"
                 >
                    {#if selected}
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline stroke-width="3" points="20 6 9 17 4 12"></polyline></svg>
                    {/if}
                 </div>
              </div>

               <!-- Active glow effect -->
               {#if selected}
                 <div class="absolute inset-0 rounded-xl bg-accent/5 pointer-events-none" in:scale={{duration:300, start:0.95}}></div>
               {/if}
            </button>
          {/each}
        </div>
      {/each}
      
      {#if streams.length === 0}
          <div class="w-full flex items-center justify-center text-secondary">
             No courses found.
          </div>
      {/if}
    </div>

    <!-- Footer -->
    <div class="mt-4 pt-4 border-t border-white/5 flex justify-between items-center shrink-0">
      <div class="text-sm text-secondary">
        <span class="text-white font-bold">{selectedCourses.length}</span> courses selected
      </div>
      <button 
        on:click={next}
        disabled={selectedCourses.length === 0}
        class="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed flex items-center gap-2"
      >
        Next
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </button>
    </div>
  {/if}
</div>
