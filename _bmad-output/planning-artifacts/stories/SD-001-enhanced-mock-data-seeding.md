---

# Story: Enhanced Mock Data Seeding

**Story ID:** SD-001  
**Epic:** Data Foundation  
**Priority:** P0 - Must Have  
**Estimated Effort:** 3-4 hours  
**Dependencies:** None (first story)  
**Status:** Ready for Development  
**Created:** 2026-01-12  
**Author:** Mary (Business Analyst)

---

## User Story

**En tant que** développeur et testeur de ScheduleGPT,  
**Je veux** un système de seeding de données complet et cohérent avec des cours, des instances de cours avec horaires, et des professeurs avec évaluations,  
**Afin que** je puisse tester l'application avec des données réalistes et que les relations de prérequis soient correctement validées.

---

## Contexte

Cette story implémente la spécification PRD v2.0 pour les données mock améliorées. Elle doit créer des données de test pour 3 programmes académiques avec :

1. **Programmes** : Software Development, Diagnostic Medical Sonography, Chemical Engineering Technology
2. **Cours** : ~63 cours au total (20 + 25 + 18)
3. **Instances** : 2-4 instances par cours avec horaires spécifiques
4. **Professeurs** : 8-12 professeurs par programme avec évaluations réalistes (1.5-5.0)

---

## Données à Créer

### Structure de Données

#### Programme
```typescript
interface Program {
  id: string;              // "SD" (Software Dev), "DMS" (Diagnostic Medical Sonography), "CET" (Chemical Engineering)
  name: string;
  description: string;
  semesters: number;       // 4, 7, ou 4
  totalCredits: number;
}
```

#### Cours
```typescript
interface Course {
  id: string;              // Format: "{programCode}-{courseCode}" (ex: "SD-CPRG-216")
  programId: string;
  code: string;            // "CPRG-216"
  name: string;            // "Object-Oriented Programming 1"
  description: string;
  credits: number;
  level: 1 | 2 | 3 | 4;    // Basé sur le semestre (1-2 = level 1, 3-4 = level 2, etc.)
  prerequisites: string[]; // Tableau d'IDs de cours (ex: ["SD-CPRG-216"])
}
```

#### Professeur
```typescript
interface Professor {
  id: string;
  firstName: string;
  lastName: string;
  department: string;
  rating: number;          // 1.5 - 5.0
  ratingCount: number;     // Nombre d'évaluations (10-200)
  email: string;
  bio: string;
}
```

#### Instance de Cours
```typescript
interface CourseInstance {
  id: string;              // Format: "{courseId}-INST-{n}" (ex: "SD-CPRG-216-INST-1")
  courseId: string;
  professorId: string;
  schedule: {
    day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';
    startTime: string;     // Format: "HH:MM" (08:00 - 19:00)
    endTime: string;
  }[];
  classroom: string;       // "A101", "B205", etc.
  seatsTotal: number;
  seatsAvailable: number;
  semester: number;        // 1-7
  year: number;            // 1 ou 2
}
```

---

## Programmes et Cours à Créer

### 1. Software Development (SD) - 20 cours

#### Semestre 1 (Level 1)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| SD-COMM-238 | Technical Communications I | 3.0 | - |
| SD-CPNT-217 | Introduction to Network Systems | 3.0 | - |
| SD-CPRG-213 | Web Development 1 | 3.0 | - |
| SD-CPRG-216 | Object-Oriented Programming 1 | 3.0 | - |
| SD-MATH-237 | Mathematics for Technologists | 3.0 | - |

#### Semestre 2 (Level 2)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| SD-CPRG-211 | Object-Oriented Programming 2 | 3.0 | SD-CPRG-216 |
| SD-CPRG-250 | Database Design and Programming | 3.0 | - |
| SD-CPSY-200 | Software Analysis and Design | 3.0 | - |
| SD-CPSY-202 | User Experience and Design | 3.0 | - |
| SD-PHIL-241 | Critical Thinking | 3.0 | - |

#### Semestre 3 (Level 3)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| SD-CPRG-303 | Mobile Application Development | 3.0 | SD-CPRG-213 ou SD-CPRG-216 |
| SD-CPRG-304 | Object-Oriented Programming 3 | 3.0 | SD-CPRG-211 |
| SD-CPRG-306 | Web Development 2 | 3.0 | SD-CPRG-213 |
| SD-CPRG-307 | Database Programming | 3.0 | SD-CPRG-250 |
| SD-CPSY-301 | Software Projects: Analysis, Design, and Management | 3.0 | SD-CPSY-200 |

#### Semestre 4 (Level 4)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| SD-CPRG-305 | Software Testing and Deployment | 3.0 | SD-CPRG-304 |
| SD-CPSY-300 | Cloud Computing for Software Development | 3.0 | SD-CPRG-211 |
| SD-INTP-302 | Emerging Trends in Software Development | 3.0 | - |
| SD-ITSC-320 | Software Security | 3.0 | - |
| SD-PROJ-309 | Capstone Project | 3.0 | SD-CPRG-304, SD-CPSY-301 |

### 2. Diagnostic Medical Sonography (DMS) - 25 cours

#### Semestre 1 (Level 1)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| DMS-ANPH-205 | Sectional Anatomy | 3.0 | - |
| DMS-ANPH-209 | Anatomy and Physiology | 3.0 | - |
| DMS-DMST-202 | Ultrasound Scanning Fundamentals | 1.5 | - |
| DMS-DMST-217 | Professional Practice 1 | 3.0 | - |
| DMS-MEDT-211 | Medical Terminology 1 | 1.5 | - |
| DMS-PHYS-216 | Physics 1 | 3.0 | - |

#### Semestre 2 (Level 2)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| DMS-DMST-244 | Obstetrics and Gynecology Sonography 1 | 3.0 | DMS-ANPH-205, DMS-ANPH-209 |
| DMS-DMST-253 | Adult Echocardiography 1 | 3.0 | DMS-ANPH-205, DMS-ANPH-209 |
| DMS-DMST-254 | Abdomen and Superficial Structure 1 | 3.0 | DMS-ANPH-205, DMS-ANPH-209 |
| DMS-DMST-265 | Vascular Sonography 1 | 3.0 | DMS-ANPH-205, DMS-ANPH-209 |
| DMS-INFC-215 | Infection Prevention and Control | 1.5 | - |
| DMS-PHYS-254 | Physics 2 | 1.5 | DMS-PHYS-216 |

#### Semestre 3 (Level 3)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| DMS-DMST-283 | Adult Echocardiography 2 | 1.5 | DMS-DMST-253 |
| DMS-DMST-285 | Obstetrics and Gynecology Sonography 2 | 1.5 | DMS-DMST-244 |
| DMS-DMST-293 | Vascular Sonography 2 | 1.5 | DMS-DMST-265 |
| DMS-DMST-295 | Abdomen and Superficial Structures 2 | 1.5 | DMS-DMST-254 |
| DMS-MRAD-374 | Research in Allied Health | 1.5 | - |

#### Semestre 4 (Level 4)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| DMS-DMST-276 | Professional Practice 2 | 1.5 | DMS-DMST-217 |
| DMS-PHYS-314 | Physics 3 | 3.0 | DMS-PHYS-254 |
| DMS-DMST-315 | Obstetrics and Gynecology Sonography 3 | 3.0 | DMS-DMST-285 |
| DMS-DMST-326 | Abdomen and Superficial Structures 3 | 3.0 | DMS-DMST-295 |
| DMS-DMST-333 | Adult Echocardiography 3 | 3.0 | DMS-DMST-283 |
| DMS-DMST-343 | Vascular Sonography 3 | 3.0 | DMS-DMST-293 |

### 3. Chemical Engineering Technology (CET) - 18 cours

#### Semestre 1 (Level 1)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| CET-CHEM-224 | Engineering Chemistry I | 1.5 | - |
| CET-COMM-256 | Professional Communication and Presentation Skills | 3.0 | - |
| CET-COMP-220 | Computer Fundamentals | 3.0 | - |
| CET-INRY-200 | Introduction to Chemical Engineering | 1.5 | - |
| CET-MATH-238 | Math for Engineering and Tech I | 3.0 | - |
| CET-THRM-235 | Thermodynamics | 3.0 | - |

#### Semestre 2 (Level 2)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| CET-INST-256 | Instrumentation and Process Control | 3.0 | - |
| CET-ENGD-275 | Flow Diagram Development and AutoCAD | 1.5 | - |
| CET-FLDS-255 | Industrial Fluid Systems | 3.0 | - |
| CET-CHEM-264 | Engineering Chemistry II | 3.0 | CET-CHEM-224 |
| CET-MATH-288 | Mathematics for Engineering and Technology II | 3.0 | CET-MATH-238 |
| CET-STAT-245 | Statistics for Engineering and Technology I | 3.0 | CET-MATH-238 |

#### Semestre 3 (Level 3)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| CET-CHEN-308 | Chemical Engineering Calculations | 3.0 | CET-MATH-288 |
| CET-CHEN-309 | Process Computer Simulation Lab | 1.5 | - |
| CET-CHEN-312 | Unit Operations Laboratory | 1.5 | - |
| CET-CHEN-313 | Heat Transfer | 3.0 | CET-THRM-235, CET-CHEM-224 |
| CET-CHEN-314 | Mass Transfer | 3.0 | CET-CHEM-264 |
| CET-PROJ-327 | Technical Project Management | 3.0 | - |

#### Semestre 4 (Level 4)
| Code | Nom | Crédits | Prérequis |
|------|-----|---------|-----------|
| CET-CHEN-350 | Analytical Instrumentation | 3.0 | CET-INST-256 |
| CET-EMTL-350 | Materials | 1.5 | - |
| CET-ENVS-365 | Environmental Engineering and Management | 3.0 | - |
| CET-OCHS-350 | Occupational Health and Safety | 3.0 | - |
| CET-PETR-310 | Petroleum Production | 1.5 | - |
| CET-PROJ-396 | Energy Capstone Project | 3.0 | CET-PROJ-327 |

---

## Exemples d'Instances de Cours

### Exemple: SD-CPRG-216 (Object-Oriented Programming 1)

```json
{
  "id": "SD-CPRG-216-INST-1",
  "courseId": "SD-CPRG-216",
  "professorId": "SD-PROF-001",
  "schedule": [
    {
      "day": "monday",
      "startTime": "13:00",
      "endTime": "15:30"
    },
    {
      "day": "thursday",
      "startTime": "15:00",
      "endTime": "17:00"
    }
  ],
  "classroom": "A201",
  "seatsTotal": 30,
  "seatsAvailable": 12,
  "semester": 1,
  "year": 1
}
```

```json
{
  "id": "SD-CPRG-216-INST-2",
  "courseId": "SD-CPRG-216",
  "professorId": "SD-PROF-002",
  "schedule": [
    {
      "day": "friday",
      "startTime": "14:00",
      "endTime": "17:00"
    },
    {
      "day": "thursday",
      "startTime": "08:00",
      "endTime": "10:00"
    }
  ],
  "classroom": "B105",
  "seatsTotal": 25,
  "seatsAvailable": 8,
  "semester": 1,
  "year": 1
}
```

```json
{
  "id": "SD-CPRG-216-INST-3",
  "courseId": "SD-CPRG-216",
  "professorId": "SD-PROF-003",
  "schedule": [
    {
      "day": "tuesday",
      "startTime": "12:00",
      "endTime": "14:30"
    },
    {
      "day": "wednesday",
      "startTime": "08:00",
      "endTime": "10:00"
    }
  ],
  "classroom": "C310",
  "seatsTotal": 28,
  "seatsAvailable": 15,
  "semester": 1,
  "year": 1
}
```

### Exemple: DMS-DMST-253 (Adult Echocardiography 1)

```json
{
  "id": "DMS-DMST-253-INST-1",
  "courseId": "DMS-DMST-253",
  "professorId": "DMS-PROF-001",
  "schedule": [
    {
      "day": "monday",
      "startTime": "09:00",
      "endTime": "12:00"
    },
    {
      "day": "wednesday",
      "startTime": "09:00",
      "endTime": "12:00"
    }
  ],
  "classroom": "LAB-A",
  "seatsTotal": 15,
  "seatsAvailable": 5,
  "semester": 2,
  "year": 1
}
```

---

## Professeurs à Créer (Exemple pour Software Development)

| ID | Nom | Département | Rating | Évaluations |
|----|-----|-------------|--------|-------------|
| SD-PROF-001 | Dr. Sarah Chen | Software Development | 4.7 | 156 |
| SD-PROF-002 | Prof. James Wilson | Software Development | 3.9 | 89 |
| SD-PROF-003 | Dr. Emily Rodriguez | Software Development | 4.2 | 124 |
| SD-PROF-004 | Prof. Michael Thompson | Software Development | 4.8 | 178 |
| SD-PROF-005 | Dr. Lisa Park | Software Development | 3.5 | 67 |
| SD-PROF-006 | Prof. David Kumar | Software Development | 4.1 | 112 |
| SD-PROF-007 | Dr. Jennifer Lee | Software Development | 4.5 | 145 |
| SD-PROF-008 | Prof. Robert Garcia | Software Development | 3.8 | 93 |

---

## Acceptance Criteria

### Données de Base

**Given** le système de seeding est exécuté,  
**When** l'application est lancée,  
**Then** les 3 programmes (SD, DMS, CET) sont créés avec les bonnes informations.

**Given** les programmes sont créés,  
**When** les cours sont seedés,  
**Then** 20 cours SD, 25 cours DMS, et 18 cours CET sont créés (63 total).

**Given** les cours sont créés,  
**When** les prérequis sont assignés,  
**Then** toutes les relations de prérequis sont valides (pas de circularité, tous les prérequis existent).

### Instances de Cours

**Given** les cours sont créés,  
**When** les instances sont générées,  
**Then** chaque cours a entre 2 et 4 instances.

**Given** les instances sont créées,  
**When** les horaires sont assignés,  
**Then** tous les horaires sont entre 08:00 et 19:00.

**Given** les instances sont créées,  
**When** les professeurs sont assignés,  
**Then** chaque instance a exactement un professeur.

### Cohérence des Données

**Given** les données sont seedées,  
**When** un étudiant sélectionne des cours,  
**Then** le système peut valider que tous les prérequis sont respectés.

**Given** un étudiant sélectionne des cours avec conflits d'horaire,  
**When** le système vérifie les conflits,  
**Then** les conflits sont détectés correctement.

**Given** les données sont seedées,  
**When** l'IA génère des schedules,  
**Then** les schedules respectent les contraintes de temps et de prérequis.

---

## Implémentation Requise

### Fichiers à Modifier/Créer

1. **`prisma/schema.prisma`** - Ajouter/mettre à jour les modèles:
   - `Program`
   - `Course`
   - `Professor`
   - `CourseInstance`

2. **`prisma/seed.ts`** - Créer le script de seeding:
   - Fonction `seedPrograms()`
   - Fonction `seedProfessors()`
   - Fonction `seedCourses()`
   - Fonction `seedCourseInstances()`

### Structure du Schéma Prisma (suggestion)

```prisma
model Program {
  id          String   @id // "SD", "DMS", "CET"
  name        String
  description String
  semesters   Int
  totalCredits Float
  courses     Course[]
}

model Course {
  id             String   @id // "SD-CPRG-216"
  programId      String
  program        Program  @relation(fields: [programId], references: [id])
  code           String
  name           String
  description    String
  credits        Float
  level          Int
  prerequisites  Course[] @relation("CoursePrerequisites")
  prerequisiteOf Course[] @relation("CoursePrerequisites")
  instances      CourseInstance[]
}

model Professor {
  id         String   @id
  firstName  String
  lastName   String
  department String
  rating     Float
  ratingCount Int
  email      String
  bio        String
  courses    CourseInstance[]
}

model CourseInstance {
  id           String   @id
  courseId     String
  course       Course   @relation(fields: [courseId], references: [id])
  professorId  String
  professor    Professor @relation(fields: [professorId], references: [id])
  schedule     Json     // Tableau de {day, startTime, endTime}
  classroom    String
  seatsTotal   Int
  seatsAvailable Int
  semester     Int
  year         Int
}
```

---

## Définition de Fin (Definition of Done)

- [ ] Schéma Prisma mis à jour avec les nouveaux modèles
- [ ] Script de seed complet créé et fonctionnel
- [ ] 3 programmes créés avec données correctes
- [ ] 63 cours créés avec prérequis valides
- [ ] ~150 instances de cours créées avec horaires
- [ ] ~30 professeurs créés avec évaluations réalistes
- [ ] `npx prisma db push` réussi
- [ ] `npx prisma db seed` réussi
- [ ] Tests de validation des prérequis passent
- [ ] Tests de détection de conflits d'horaire passent

---

## Notes pour le Développeur

1. **Horaires réalistes**: Les cours ont généralement 2-3 créneaux par semaine (total 3-6 heures)
2. **Prérequis**: Les cours de niveau 2+ ont généralement 1-2 prérequis
3. **Professeurs**: Répartir les cours uniformément entre les professeurs
4. **Salles**: Utiliser des codes de salle réalistes (A101, B205, etc.)
5. **Capacité**: 15-35 places par instance selon le type de cours

---

**Story créé le:** 2026-01-12  
**Créé par:** Mary (Business Analyst)  
**Validation:** Cochon (Product Owner)

---

## Tasks/Subtasks

- [x] Analyser le schéma Prisma existant
- [x] Créer le modèle Program
- [x] Créer le modèle Professor
- [x] Créer le modèle Course avec relations de prérequis
- [x] Créer le modèle CourseInstance avec données de schedule
- [x] Valider les relations et contraintes

### Phase 2: Script de Seeding
- [x] Créer la fonction seedPrograms()
- [x] Créer la fonction seedProfessors()
- [x] Créer la fonction seedCourses() avec prérequis
- [x] Créer la fonction seedCourseInstances()
- [x] Intégrer toutes les fonctions dans seed.ts
- [x] Tester le seeding localement

### Phase 3: Validation et Documentation
- [x] Exécuter npx prisma db push
- [x] Exécuter npx prisma db seed
- [x] Vérifier les données dans la base
- [ ] Documenter la structure des données
- [ ] Créer des tests de validation

---

## Dev Agent Record

### Implementation Notes

### Debug Log

### Change Log

---

## File List

### New Files
- `_bmad-output/planning-artifacts/stories/SD-001-enhanced-mock-data-seeding.md`

### Modified Files
- `prisma/schema.prisma`
- `prisma/seed.ts`

### Files to Review After Implementation
- Tous les fichiers API qui interagissent avec les cours
- Tous les composants frontend qui affichent les cours

---

## Related Stories

**Previous Stories:** None (first story)  
**Next Stories:** 
- SD-002: API Updates for New Data Structure
- SD-003: Frontend Integration for Professor Ratings
- SD-004: Prerequisite Validation Logic
- SD-005: Schedule Conflict Detection

---

**Story Status:** Ready for Development
