import { writable } from 'svelte/store';
import type { Program } from '$lib/types';

// Simple writable store with helper methods
const _programs = writable<Program[]>([]);

export const programs = {
  ..._programs,
  load: async () => {
    try {
      const data = await import('$lib/api').then((mod) => mod.programsApi.getAll());
      _programs.set(data);
    } catch (error) {
      console.error('Failed to load programs:', error);
    }
  },
  add: async (program: Program) => {
    try {
      const newProgram = await import('$lib/api').then((mod) =>
        mod.programsApi.create(program)
      );
      _programs.update(programs => [...programs, newProgram]);
      return newProgram;
    } catch (error) {
      console.error('Failed to add program:', error);
      throw error;
    }
  },
  update: async (id: string, data: Partial<Program>) => {
    try {
      const updatedProgram = await import('$lib/api').then((mod) =>
        mod.programsApi.update(id, data)
      );
      _programs.update(programs =>
        programs.map((p) => (p.id === id ? updatedProgram : p))
      );
      return updatedProgram;
    } catch (error) {
      console.error('Failed to update program:', error);
      throw error;
    }
  },
  remove: async (id: string) => {
    try {
      await import('$lib/api').then((mod) => mod.programsApi.delete(id));
      _programs.update(programs => programs.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Failed to remove program:', error);
      throw error;
    }
  },
};
