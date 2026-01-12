---

# Story: Backend & Frontend Adaptation for New Data Structure

**Story ID:** SD-002  
**Epic:** Data Foundation  
**Priority:** P0 - Must Have  
**Estimated Effort:** 6-8 hours  
**Dependencies:** SD-001 (Enhanced Mock Data Seeding)  
**Status:** Ready for Development  
**Created:** 2026-01-12  
**Author:** Mary (Business Analyst)

---

## User Story

**En tant que** développeur de ScheduleGPT,  
**Je veux** que l'architecture backend et frontend soit adaptée pour utiliser la nouvelle structure de données avec programmes, cours, instances de cours, et professeurs,  
**Afin que** l'application fonctionne correctement avec les nouvelles données et expose les nouvelles fonctionnalités (ratings des professeurs, instances avec horaires, prérequis).

---

## Vue d'Ensemble des Modifications

Cette story couvre toutes les modifications nécessaires dans la codebase pour supporter la nouvelle structure de données définie dans SD-001. Elle inclut les modifications du schéma Prisma, des services backend, des DTOs, et des composants frontend.

---

## 1. Schéma Prisma - Modifications Required

### 1.1 Modèle `program` - À MODIFIER

**Fichier:** `schedulegpt-backend/prisma/schema.prisma`

**Modification:** Ajouter `totalCredits` et mettre à jour la structure

```prisma
model program {
  id          String   @id // "SD", "DMS", "CET"
  name        String
  code        String   @unique // Code programme (SD, DMS, CET)
  description String?
  semesters   Int      // Nombre de semestres (4, 7, 4)
  totalCredits Float   // Total des crédits du programme
  created_at  DateTime @default(now())
  updated_at  DateTime @updatedAt

  courses     Course[]

  @@map("program")
}
```

**Changements:**
- [ ] Supprimer `@default(cuid())` de `id` - utiliser le code comme ID
- [ ] Ajouter `semesters: Int`
- [ ] Ajouter `totalCredits: Float`
- [ ] Supprimer `duration: Int` (remplacé par `semesters`)

---

### 1.2 Modèle `course` - À MODIFIER

**Modification:** Ajouter `level` et relations de prérequis

```prisma
model course {
  id             String   @id // "SD-CPRG-216"
  programId      String
  program        Program  @relation(fields: [programId], references: [id], onDelete: Cascade)
  code           String   // "CPRG-216"
  name           String
  description    String?
  credits        Float
  level          Int      // 1-4 (basé sur le semestre)
  created_at     DateTime @default(now())
  updated_at     DateTime @updatedAt

  prerequisites  Course[] @relation("CoursePrerequisites")
  prerequisiteOf Course[] @relation("CoursePrerequisites")
  instances      CourseInstance[]

  @@unique([programId, code])
  @@map("course")
}
```

**Changements:**
- [ ] Renommer `program_id` → `programId`
- [ ] Ajouter `level: Int`
- [ ] Supprimer `hours_per_week: Int`
- [ ] Supprimer `semester: Int?` (remplacé par `level`)
- [ ] Ajouter relation auto-référentielle pour les prérequis
- [ ] Remplacer `sessions` → `instances`

---

### 1.3 Nouveau Modèle `professor` - À CRÉER

**Nouveau modèle à ajouter:**

```prisma
model professor {
  id         String   @id
  firstName  String
  lastName   String
  department String
  rating     Float    // 1.5 - 5.0
  ratingCount Int     // Nombre d'évaluations
  email      String
  bio        String?
  created_at DateTime @default(now())
  updated_at DateTime @updatedAt

  courses    CourseInstance[]

  @@map("professor")
}
```

**Changements:**
- [ ] Créer le nouveau modèle `professor`
- [ ] Ajouter toutes les relations nécessaires

---

### 1.4 Nouveau Modèle `course_instance` - À CRÉER

**Nouveau modèle à ajouter:**

```prisma
model course_instance {
  id           String   @id // "SD-CPRG-216-INST-1"
  courseId     String
  course       Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)
  professorId  String
  professor    Professor @relation(fields: [professorId], references: [id])
  schedule     Json     // [{"day": "monday", "startTime": "13:00", "endTime": "15:30"}]
  classroom    String
  seatsTotal   Int
  seatsAvailable Int
  semester     Int      // 1-7
  year         Int      // 1 ou 2
  created_at   DateTime @default(now())
  updated_at   DateTime @updatedAt

  @@map("course_instance")
}
```

**Changements:**
- [ ] Créer le nouveau modèle `course_instance`
- [ ] Ajouter le champ `schedule` de type Json
- [ ] Ajouter toutes les relations nécessaires

---

### 1.5 Modèle `scheduled_session` - À SUPPRIMER

**Ancien modèle à supprimer:**
- `scheduled_session` - remplacé par `course_instance`

**Changements:**
- [ ] Supprimer le modèle `scheduled_session`
- [ ] Mettre à jour les références dans le modèle `schedule`

---

### 1.6 Modèle `schedule` - À MODIFIER

```prisma
model schedule {
  id          String   @id @default(cuid())
  user_hash   String   // Anonymous user identifier (MD5 hash)
  semester    Int      // Semester number (1-8)
  year        Int      // Academic year
  status      String   @default("draft") // draft, generated, locked
  created_at  DateTime @default(now())
  updated_at  DateTime @updatedAt

  // Relations mises à jour
  course_instances CourseInstance[]

  @@map("schedule")
}
```

**Changements:**
- [ ] Remplacer `sessions: scheduled_session[]` → `course_instances: CourseInstance[]`

---

### 1.7 Modèle `preference` - À MODIFIER

```prisma
model preference {
  id          String   @id @default(cuid())
  user_hash   String
  course_id   String
  course      Course   @relation(fields: [course_id], references: [id], onDelete: Cascade)
  priority    Int      @default(1) // 1=low, 2=medium, 3=high
  preferred_times String? // JSON array
  avoid_days  String? // JSON array
  notes       String?
  created_at  DateTime @default(now())
  updated_at  DateTime @updatedAt

  @@unique([user_hash, course_id])
  @@map("preference")
}
```

**Changements:**
- [ ] Aucune modification substantielle nécessaire

---

## 2. Backend Services - Modifications Required

### 2.1 Programs Service

**Fichier:** `schedulegpt-backend/src/programs/programs.service.ts`

**Modifications:**
- [ ] Mettre à jour `findAll()` pour retourner `totalCredits` et `semesters`
- [ ] Mettre à jour `findOne(id)` pour inclure les cours avec `level`
- [ ] Mettre à jour `findByCode(code)` pour utiliser le nouveau format ID
- [ ] Ajouter méthode `findByIdWithCourses(id)` pour retourner programme avec tous ses cours

**Nouvelles méthodes:**
```typescript
async findByIdWithCourses(id: string) {
  return this.prisma.program.findUnique({
    where: { id },
    include: {
      courses: {
        orderBy: [{ level: 'asc' }, { code: 'asc' }],
        include: {
          prerequisites: true,
        },
      },
    },
  });
}
```

---

### 2.2 Courses Service

**Fichier:** `schedulegpt-backend/src/courses/courses.service.ts`

**Modifications:**
- [ ] Mettre à jour `findAll()` pour inclure `level` et `prerequisites`
- [ ] Mettre à jour `findOne(id)` pour inclure relations de prérequis
- [ ] Mettre à jour `findByProgram(programId)` pour trier par `level`
- [ ] Ajouter méthode `findByIds(ids: string[])` pour trouver plusieurs cours
- [ ] Ajouter méthode `getPrerequisites(courseId: string)` pour récupérer les prérequis
- [ ] Ajouter méthode `validatePrerequisites(courseIds: string[])` pour valider les prérequis

**Nouvelles méthodes:**
```typescript
async getPrerequisites(courseId: string) {
  const course = await this.prisma.course.findUnique({
    where: { id: courseId },
    include: { prerequisites: true },
  });
  return course?.prerequisites || [];
}

async validatePrerequisites(courseIds: string[]): Promise<{
  valid: boolean;
  missingPrerequisites: string[];
}> {
  // Implémenter la logique de validation
}
```

---

### 2.3 Nouveau Professors Service - À CRÉER

**Fichier:** `schedulegpt-backend/src/professors/professors.service.ts`

**Nouveau service à créer:**
```typescript
@Injectable()
export class ProfessorsService {
  constructor(private prisma: PrismaService) {}

  async findAll(programId?: string) {
    return this.prisma.professor.findMany({
      where: programId ? { department: { contains: programId } } : undefined,
      orderBy: { rating: 'desc' },
    });
  }

  async findById(id: string) {
    return this.prisma.professor.findUnique({
      where: { id },
      include: { courses: true },
    });
  }

  async findByRatingRange(minRating: number, maxRating: number) {
    return this.prisma.professor.findMany({
      where: {
        rating: { gte: minRating, lte: maxRating },
      },
    });
  }
}
```

**Modifications:**
- [ ] Créer le nouveau service `ProfessorsService`
- [ ] Créer le controller correspondant
- [ ] Créer les DTOs nécessaires
- [ ] Ajouter le module au `app.module.ts`

---

### 2.4 Nouveau CourseInstances Service - À CRÉER

**Fichier:** `schedulegpt-backend/src/course-instances/course-instances.service.ts`

**Nouveau service à créer:**
```typescript
@Injectable()
export class CourseInstancesService {
  constructor(private prisma: PrismaService) {}

  async findByCourse(courseId: string) {
    return this.prisma.courseInstance.findMany({
      where: { courseId },
      include: { professor: true },
      orderBy: { semester: 'asc' },
    });
  }

  async findByProgram(programId: string) {
    return this.prisma.courseInstance.findMany({
      where: { course: { programId } },
      include: { course: true, professor: true },
    });
  }

  async findAvailable(programId: string, semester: number) {
    return this.prisma.courseInstance.findMany({
      where: {
        course: { programId },
        semester,
        seatsAvailable: { gt: 0 },
      },
      include: { course: true, professor: true },
    });
  }

  async checkScheduleConflicts(
    courseInstanceIds: string[]
  ): Promise<ScheduleConflict[]> {
    // Implémenter la détection de conflits
  }
}
```

**Modifications:**
- [ ] Créer le nouveau service `CourseInstancesService`
- [ ] Créer le controller correspondant
- [ ] Créer les DTOs nécessaires
- [ ] Ajouter le module au `app.module.ts`

---

### 2.5 Schedules Service - À MODIFIER

**Fichier:** `schedulegpt-backend/src/schedules/schedules.service.ts`

**Modifications:**
- [ ] Mettre à jour `findOneSchedule(id)` pour inclure `course_instances` avec `professor`
- [ ] Mettre à jour `addSessionToSchedule()` pour utiliser `course_instance_id`
- [ ] Ajouter méthode `addCourseInstanceToSchedule(scheduleId, courseInstanceId)`
- [ ] Mettre à jour `findSchedulesByUser()` pour la nouvelle structure

**Nouvelle méthode:**
```typescript
async addCourseInstanceToSchedule(
  scheduleId: string,
  courseInstanceId: string
) {
  await this.findOneSchedule(scheduleId);
  
  const instance = await this.prisma.courseInstance.findUnique({
    where: { id: courseInstanceId },
  });

  if (!instance) {
    throw new NotFoundException(`Course instance ${courseInstanceId} not found`);
  }

  // Ajouter chaque créneau du schedule comme session
  const scheduleData = instance.schedule as any[];
  for (const slot of scheduleData) {
    await this.prisma.scheduled_session.create({
      data: {
        schedule_id: scheduleId,
        course_id: instance.courseId,
        day_of_week: this.convertDayToNumber(slot.day),
        start_time: slot.startTime,
        end_time: slot.endTime,
        room: instance.classroom,
      },
    });
  }

  return this.findOneSchedule(scheduleId);
}
```

---

### 2.6 Optimization Service - À MODIFIER

**Fichier:** `schedulegpt-backend/src/optimization/optimization.service.ts`

**Modifications:**
- [ ] Mettre à jour `buildOptimizationPrompt()` pour utiliser les nouvelles données
- [ ] Inclure les ratings des professeurs dans le prompt
- [ ] Inclure les informations des instances de cours
- [ ] Utiliser les prérequis pour la validation
- [ ] Retourner les informations de professeur dans le résultat

**Prompt mis à jour:**
```typescript
private buildOptimizationPrompt(courses: any[], preferences: any, constraints: any): string {
  return `
You are an AI-powered academic schedule optimizer.

Programs and Courses:
${courses.map((c) => 
  `- ${c.code}: ${c.name} (${c.credits} credits, Level ${c.level})`
).join('\n')}

Course Prerequisites:
${courses.filter(c => c.prerequisites?.length > 0).map((c) =>
  `- ${c.code} requires: ${c.prerequisites.map(p => p.code).join(', ')}`
).join('\n')}

Professor Ratings:
${courses.map((c) => 
  `- ${c.code}: Professor ${c.instances?.[0]?.professor?.lastName} (${c.instances?.[0]?.professor?.rating}/5)`
).join('\n')}

// ... reste du prompt
`;
}
```

---

## 3. DTOs - Modifications Required

### 3.1 Course DTO - À MODIFIER

**Fichier:** `schedulegpt-backend/src/courses/dto/course.dto.ts`

**Modifications:**
- [ ] Ajouter `level: number` au CreateCourseDto
- [ ] Ajouter `prerequisites?: string[]` au CreateCourseDto
- [ ] Supprimer `hoursPerWeek: number` (plus nécessaire)

---

### 3.2 Program DTO - À MODIFIER

**Fichier:** `schedulegpt-backend/src/programs/dto/program.dto.ts`

**Modifications:**
- [ ] Ajouter `semesters: number`
- [ ] Ajouter `totalCredits: number`
- [ ] Supprimer `duration: number`

---

### 3.3 Nouveau Professor DTO - À CRÉER

**Fichier:** `schedulegpt-backend/src/professors/dto/professor.dto.ts`

**Nouveau DTO:**
```typescript
export class CreateProfessorDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsString()
  department: string;

  @IsNumber()
  @Min(1.5)
  @Max(5.0)
  rating: number;

  @IsInt()
  @Min(0)
  ratingCount: number;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  bio?: string;
}
```

---

### 3.4 Nouveau CourseInstance DTO - À CRÉER

**Fichier:** `schedulegpt-backend/src/course-instances/dto/course-instance.dto.ts`

**Nouveau DTO:**
```typescript
export class CreateCourseInstanceDto {
  @IsString()
  courseId: string;

  @IsString()
  professorId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ScheduleSlotDto)
  schedule: ScheduleSlotDto[];

  @IsString()
  classroom: string;

  @IsInt()
  @Min(0)
  seatsTotal: number;

  @IsInt()
  @Min(0)
  seatsAvailable: number;

  @IsInt()
  @Min(1)
  semester: number;

  @IsInt()
  @Min(1)
  year: number;
}

export class ScheduleSlotDto {
  @IsString()
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';

  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'startTime must be in HH:MM format',
  })
  startTime: string;

  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'endTime must be in HH:MM format',
  })
  endTime: string;
}
```

---

## 4. Frontend Types - Modifications Required

### 4.1 Types TypeScript - À MODIFIER

**Fichier:** `schedulegpt-frontend/src/lib/types.ts`

**Modifications:**

```typescript
// Program Types - UPDATED
export interface Program {
  id: string;              // "SD", "DMS", "CET"
  name: string;
  code: string;
  description?: string;
  semesters: number;       // NOUVEAU
  totalCredits: number;    // NOUVEAU
  created_at: string;
  updated_at: string;
  courses?: Course[];
}

// Course Types - UPDATED
export interface Course {
  id: string;              // "SD-CPRG-216"
  program_id: string;
  code: string;            // "CPRG-216"
  name: string;
  credits: number;
  description?: string;
  level: number;           // NOUVEAU (1-4)
  created_at: string;
  updated_at: string;
  program?: Program;
  prerequisites?: Course[]; // NOUVEAU
  instances?: CourseInstance[]; // NOUVEAU
}

// NOUVEAU - Professor Types
export interface Professor {
  id: string;
  firstName: string;
  lastName: string;
  department: string;
  rating: number;          // 1.5 - 5.0
  ratingCount: number;
  email: string;
  bio?: string;
}

// NOUVEAU - Course Instance Types
export interface CourseInstance {
  id: string;              // "SD-CPRG-216-INST-1"
  course_id: string;
  professor_id: string;
  professor?: Professor;   // NOUVEAU
  schedule: ScheduleSlot[];
  classroom: string;
  seats_total: number;
  seats_available: number;
  semester: number;
  year: number;
  created_at: string;
  updated_at: string;
}

// NOUVEAU - Schedule Slot
export interface ScheduleSlot {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';
  start_time: string;      // "13:00"
  end_time: string;        // "15:30"
}
```

**Changements:**
- [ ] Mettre à jour l'interface `Program`
- [ ] Mettre à jour l'interface `Course`
- [ ] Ajouter les nouvelles interfaces `Professor`, `CourseInstance`, `ScheduleSlot`
- [ ] Supprimer l'interface `ScheduledSession` (remplacée)

---

## 5. Frontend Components - Modifications Required

### 5.1 Step1_Program.svelte - À MODIFIER

**Fichier:** `schedulegpt-frontend/src/components/wizard/Step1_Program.svelte`

**Modifications:**
- [ ] Mettre à jour l'affichage pour utiliser `semesters` au lieu de `duration`
- [ ] Ajouter l'affichage de `totalCredits` si disponible
- [ ] Conserver la recherche avec autocomplétion (PRD v2.0)

---

### 5.2 Step2_Courses.svelte - À MODIFIER

**Fichier:** `schedulegpt-frontend/src/components/wizard/Step2_Courses.svelte`

**Modifications majeures:**
- [ ] Changer de la grille de tuiles vers un tableau HTML (PRD v2.0)
- [ ] Afficher 5 lignes fixes (Level 1-5) sans scroll vertical
- [ ] Afficher le rating du professeur directement sur chaque cellule (sans hover)
- [ ] Supprimer l'affichage des crédits (PRD v2.0)
- [ ] Grouper les cours par `level` au lieu de `semester`
- [ ] Ajouter l'affichage des prérequis

**Nouveau code:**
```svelte
<table class="w-full">
  <thead>
    <tr>
      <th>Level</th>
      {#each subjects as subject}
        <th>{subject}</th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each levels as level}
      <tr>
        <td>Level {level}</td>
        {#each subjects as subject}
          {@const course = getCourse(subject, level)}
          <td class="course-cell" class:selected={isSelected(course)}>
            {#if course}
              <span class="code">{course.code}</span>
              <span class="rating">⭐ {course.instances[0]?.professor?.rating}</span>
            {/if}
          </td>
        {/each}
      </tr>
    {/each}
  </tbody>
</table>
```

---

### 5.3 Step5_Results.svelte - À MODIFIER

**Fichier:** `schedulegpt-frontend/src/components/wizard/Step5_Results.svelte`

**Modifications:**
- [ ] Ajouter une colonne pour les heures (8h-19h) dans le calendrier (PRD v2.0)
- [ ] Afficher le rating du professeur sur chaque cours (sans hover)
- [ ] Ajouter le hover pour afficher les détails complets du cours
- [ ] Supprimer les flèches de navigation - utiliser le clic sur les aperçus en arrière-plan
- [ ] Remplacer "AI Optimized" par le début de la justification avec bouton Expand
- [ ] Implémenter l'animation smooth pour Expand/Collapse

**Nouveau code:**
```svelte
<div class="calendar">
  <!-- Time column -->
  <div class="time-column">
    {#each hours as hour}
      <div class="time-slot">{hour}:00</div>
    {/each}
  </div>
  
  <!-- Day columns -->
  {#each days as day}
    <div class="day-column">
      {#each coursesForDay(day) as course}
        <div 
          class="course-block"
          style="top: {getCoursePosition(course)}px; height: {getCourseHeight(course)}px"
        >
          <span class="rating">⭐ {course.professor?.rating}</span>
          <span class="name">{course.code}</span>
          <!-- Tooltip on hover -->
          <div class="tooltip">
            {course.name}
            {course.professor?.firstName} {course.professor?.lastName}
            {course.classroom}
          </div>
        </div>
      {/each}
    </div>
  {/each}
</div>

<div class="ai-justification">
  <p>{justification.substring(0, 150)}...</p>
  <button on:click={() => expanded = !expanded}>
    {expanded ? '▲ Collapse' : '▼ Expand'}
  </button>
</div>
```

---

## 6. API Updates - Modifications Required

### 6.1 Programmes API - Endpoint Updates

**Fichier:** `schedulegpt-frontend/src/lib/api.ts`

**Modifications:**
- [ ] `programsApi.getAll()` - vérifier la structure de réponse
- [ ] Ajouter `programsApi.search(query: string)` pour l'autocomplétion

---

### 6.2 Courses API - Endpoint Updates

**Modifications:**
- [ ] `coursesApi.getByProgram(programId)` - vérifier la structure avec `level` et `prerequisites`
- [ ] Ajouter `coursesApi.getWithInstances(courseId)` pour récupérer les instances
- [ ] Ajouter `coursesApi.validatePrerequisites(courseIds)` pour valider les prérequis

---

### 6.3 Nouveau Professors API - À CRÉER

**Nouveaux endpoints:**
```typescript
export const professorsApi = {
  getAll: () => apiRequest('/professors'),
  getById: (id: string) => apiRequest(`/professors/${id}`),
  getByProgram: (programId: string) => apiRequest(`/professors/program/${programId}`),
};
```

---

### 6.4 Nouveau CourseInstances API - À CRÉER

**Nouveaux endpoints:**
```typescript
export const courseInstancesApi = {
  getByCourse: (courseId: string) => apiRequest(`/course-instances/course/${courseId}`),
  getByProgram: (programId: string) => apiRequest(`/course-instances/program/${programId}`),
  getAvailable: (programId: string, semester: number) => 
    apiRequest(`/course-instances/available?programId=${programId}&semester=${semester}`),
};
```

---

## 7. Validations et Logique Métier

### 7.1 Validation des Prérequis

**Nouvelle fonctionnalité à implémenter:**
```typescript
function validatePrerequisites(selectedCourses: Course[]): {
  valid: boolean;
  missingPrerequisites: string[];
  warnings: string[];
} {
  const selectedIds = new Set(selectedCourses.map(c => c.id));
  const missing: string[] = [];
  const warnings: string[] = [];
  
  for (const course of selectedCourses) {
    for (const prereq of course.prerequisites || []) {
      if (!selectedIds.has(prereq.id)) {
        missing.push(`${course.code} requires ${prereq.code}`);
      }
    }
  }
  
  return {
    valid: missing.length === 0,
    missingPrerequisites: missing,
    warnings,
  };
}
```

---

### 7.2 Détection de Conflits d'Horaire

**Nouvelle fonctionnalité à implémenter:**
```typescript
interface ScheduleConflict {
  course1: string;
  course2: string;
  day: string;
  time1: string;
  time2: string;
}

function detectScheduleConflicts(
  courseInstances: CourseInstance[]
): ScheduleConflict[] {
  const conflicts: ScheduleConflict[] = [];
  // Implémenter la logique de détection
  return conflicts;
}
```

---

## 8. Fichiers à Modifier - Résumé

### Backend (schedulegpt-backend)

| Fichier | Action | Description |
|---------|--------|-------------|
| `prisma/schema.prisma` | Modifier | Mettre à jour tous les modèles |
| `src/programs/programs.service.ts` | Modifier | Adapter aux nouveaux champs |
| `src/programs/programs.controller.ts` | Modifier | Adapter les endpoints |
| `src/courses/courses.service.ts` | Modifier | Ajouter validation prérequis |
| `src/courses/courses.controller.ts` | Modifier | Adapter les endpoints |
| `src/courses/dto/course.dto.ts` | Modifier | Mettre à jour les DTOs |
| `src/schedules/schedules.service.ts` | Modifier | Utiliser course_instance |
| `src/optimization/optimization.service.ts` | Modifier | Nouveau format prompt |
| `src/app.module.ts` | Modifier | Ajouter nouveaux modules |
| `src/professors/` | Créer | Nouveau service, controller, DTOs |
| `src/course-instances/` | Créer | Nouveau service, controller, DTOs |

### Frontend (schedulegpt-frontend)

| Fichier | Action | Description |
|---------|--------|-------------|
| `src/lib/types.ts` | Modifier | Nouvelles interfaces |
| `src/lib/api.ts` | Modifier | Nouveaux endpoints |
| `src/components/wizard/Step1_Program.svelte` | Modifier | Affichage semesters |
| `src/components/wizard/Step2_Courses.svelte` | Modifier | Tableau au lieu de tuiles |
| `src/components/wizard/Step5_Results.svelte` | Modifier | Nouveau format calendrier |
| `src/stores/wizard.ts` | Modifier | Adapter aux nouvelles données |

---

## 9. Ordre de Implémentation Suggéré

1. **Phase 1: Database Schema**
   - Modifier `schema.prisma`
   - Exécuter `npx prisma db push`

2. **Phase 2: Backend Services**
   - Créer `ProfessorsService` et `CourseInstancesService`
   - Modifier `CoursesService` (prérequis)
   - Modifier `SchedulesService`
   - Modifier `OptimizationService`

3. **Phase 3: Frontend Types & API**
   - Mettre à jour `types.ts`
   - Mettre à jour `api.ts`

4. **Phase 4: Frontend Components**
   - Modifier `Step1_Program.svelte`
   - Modifier `Step2_Courses.svelte` (changement majeur)
   - Modifier `Step5_Results.svelte` (changement majeur)

5. **Phase 5: Validation & Tests**
   - Tester la validation des prérequis
   - Tester la détection de conflits
   - Tester l'intégration complète

---

## Définition de Fin (Definition of Done)

- [ ] Schéma Prisma mis à jour et `db push` réussi
- [ ] Nouveaux services (Professors, CourseInstances) créés et fonctionnels
- [ ] Services existants modifiés et testés
- [ ] Frontend Types mis à jour avec nouvelles interfaces
- [ ] Frontend API mise à jour avec nouveaux endpoints
- [ ] Step1_Program.svelte modifié
- [ ] Step2_Courses.svelte migré vers tableau (PRD v2.0)
- [ ] Step5_Results.svelte mis à jour avec nouveau calendrier (PRD v2.0)
- [ ] Validation des prérequis fonctionnelle
- [ ] Détection de conflits d'horaire fonctionnelle
- [ ] Tests de bout en bout passent

---

## Notes pour le Développeur

1. **Données de test**: Utiliser les données de SD-001 pour les tests
2. **Professeur ratings**: Les ratings doivent être affichés avec 1 décimale (ex: "4.2")
3. **Format horaire**: Toujours utiliser le format "HH:MM" (24h)
4. **Jours**: Utiliser les noms complets en anglais (monday, tuesday, etc.)
5. **Prérequis**: La validation doit être bidirectionnelle (A→B et B→A pour les dépendances circulaires)

---

**Story créé le:** 2026-01-12  
**Créé par:** Mary (Business Analyst)  
**Validation:** Cochon (Product Owner)

---

## Tasks/Subtasks

### Phase 1: Database Schema
- [ ] Mettre à jour le modèle `program`
- [ ] Mettre à jour le modèle `course`
- [ ] Créer le modèle `professor`
- [ ] Créer le modèle `course_instance`
- [ ] Supprimer le modèle `scheduled_session`
- [ ] Exécuter `npx prisma db push`
- [ ] Exécuter `npx prisma db seed` (SD-001)

### Phase 2: Backend Services - Existing
- [ ] Modifier `ProgramsService`
- [ ] Modifier `CoursesService`
- [ ] Modifier `SchedulesService`
- [ ] Modifier `OptimizationService`

### Phase 3: Backend Services - New
- [ ] Créer `ProfessorsService`
- [ ] Créer `ProfessorsController`
- [ ] Créer `CourseInstancesService`
- [ ] Créer `CourseInstancesController`
- [ ] Ajouter les modules à `app.module.ts`

### Phase 4: DTOs
- [ ] Modifier `ProgramDto`
- [ ] Modifier `CourseDto`
- [ ] Créer `ProfessorDto`
- [ ] Créer `CourseInstanceDto`

### Phase 5: Frontend Types
- [ ] Mettre à jour `Program` interface
- [ ] Mettre à jour `Course` interface
- [ ] Ajouter `Professor` interface
- [ ] Ajouter `CourseInstance` interface
- [ ] Ajouter `ScheduleSlot` interface

### Phase 6: Frontend API
- [ ] Mettre à jour `programsApi`
- [ ] Mettre à jour `coursesApi`
- [ ] Ajouter `professorsApi`
- [ ] Ajouter `courseInstancesApi`

### Phase 7: Frontend Components
- [ ] Modifier `Step1_Program.svelte`
- [ ] Modifier `Step2_Courses.svelte`
- [ ] Modifier `Step5_Results.svelte`
- [ ] Mettre à jour `wizard.ts` store

### Phase 8: Validation Logic
- [ ] Implémenter `validatePrerequisites()`
- [ ] Implémenter `detectScheduleConflicts()`
- [ ] Tester les deux fonctions

---

## Dev Agent Record

### Implementation Notes

### Debug Log

### Change Log

---

## File List

### Modified Files - Backend
- `schedulegpt-backend/prisma/schema.prisma`
- `schedulegpt-backend/src/programs/programs.service.ts`
- `schedulegpt-backend/src/programs/programs.controller.ts`
- `schedulegpt-backend/src/programs/dto/program.dto.ts`
- `schedulegpt-backend/src/courses/courses.service.ts`
- `schedulegpt-backend/src/courses/courses.controller.ts`
- `schedulegpt-backend/src/courses/dto/course.dto.ts`
- `schedulegpt-backend/src/schedules/schedules.service.ts`
- `schedulegpt-backend/src/schedules/schedules.controller.ts`
- `schedulegpt-backend/src/optimization/optimization.service.ts`
- `schedulegpt-backend/src/app.module.ts`

### New Files - Backend
- `schedulegpt-backend/src/professors/professors.service.ts`
- `schedulegpt-backend/src/professors/professors.controller.ts`
- `schedulegpt-backend/src/professors/dto/professor.dto.ts`
- `schedulegpt-backend/src/professors/professors.module.ts`
- `schedulegpt-backend/src/course-instances/course-instances.service.ts`
- `schedulegpt-backend/src/course-instances/course-instances.controller.ts`
- `schedulegpt-backend/src/course-instances/dto/course-instance.dto.ts`
- `schedulegpt-backend/src/course-instances/course-instances.module.ts`

### Modified Files - Frontend
- `schedulegpt-frontend/src/lib/types.ts`
- `schedulegpt-frontend/src/lib/api.ts`
- `schedulegpt-frontend/src/components/wizard/Step1_Program.svelte`
- `schedulegpt-frontend/src/components/wizard/Step2_Courses.svelte`
- `schedulegpt-frontend/src/components/wizard/Step5_Results.svelte`
- `schedulegpt-frontend/src/stores/wizard.ts`

---

## Related Stories

**Previous Stories:**
- SD-001: Enhanced Mock Data Seeding

**Next Stories:**
- SD-003: Frontend Integration for Professor Ratings
- SD-004: Prerequisite Validation Logic
- SD-005: Schedule Conflict Detection

---

**Story Status:** Ready for Development
