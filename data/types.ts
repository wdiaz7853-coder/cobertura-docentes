export type Dia = 1 | 2 | 3 | 4 | 5;
export type Hora = 1 | 2 | 3 | 4 | 5 | 6;

export const DIAS: Dia[] = [1, 2, 3, 4, 5];
export const HORAS: Hora[] = [1, 2, 3, 4, 5, 6];

export const CODIGOS_ESPECIALES = ["CDA", "NIVEL"] as const;
export type CodigoEspecial = (typeof CODIGOS_ESPECIALES)[number];

export interface FranjaHoraria {
  hora: Hora;
  inicio: string;
  fin: string;
}

// Franja horaria fija, igual todos los días. El descanso cae entre la hora 3 y la 4.
export const FRANJAS_HORARIAS: FranjaHoraria[] = [
  { hora: 1, inicio: "6:30 am", fin: "7:25 am" },
  { hora: 2, inicio: "7:25 am", fin: "8:20 am" },
  { hora: 3, inicio: "8:20 am", fin: "9:15 am" },
  { hora: 4, inicio: "9:45 am", fin: "10:40 am" },
  { hora: 5, inicio: "10:40 am", fin: "11:35 am" },
  { hora: 6, inicio: "11:35 am", fin: "12:30 pm" },
];

export function franjaDe(hora: Hora): FranjaHoraria {
  return FRANJAS_HORARIAS[hora - 1];
}

export interface Subject {
  codigo: string;
  nombre: string;
}

export const SUBJECTS: Subject[] = [
  { codigo: "ART", nombre: "Artes" },
  { codigo: "ED. FIS", nombre: "Educación Física" },
  { codigo: "TEC INF", nombre: "Tecnología e informática" },
  { codigo: "MAT", nombre: "Matemáticas" },
  { codigo: "ING", nombre: "Inglés" },
  { codigo: "GEO", nombre: "Geometría" },
  { codigo: "LEC", nombre: "Lectura Crítica" },
  { codigo: "SOC", nombre: "Sociales" },
  { codigo: "BIO", nombre: "Biología" },
  { codigo: "LEN CAS", nombre: "Lengua Castellana" },
  { codigo: "EPP", nombre: "Ética para la paz" },
  { codigo: "ERE", nombre: "Religión" },
  { codigo: "FIS", nombre: "Física" },
  { codigo: "QUI", nombre: "Química" },
  { codigo: "FIL", nombre: "Filosofía" },
  { codigo: "EcYPo", nombre: "Economía y Política" },
  { codigo: "EST", nombre: "Estadística" },
];

export function nombreAsignatura(codigo: string): string {
  return SUBJECTS.find((s) => s.codigo === codigo)?.nombre ?? codigo;
}

// Celda del horario de un docente: código de curso (ej. "902"), un código especial
// (CDA / NIVEL, sin curso asociado), o null si el docente no tiene clase esa hora.
export type CeldaDocente = string | CodigoEspecial | null;

// Celda del horario de un curso: abreviatura de asignatura, o null si no hay clase.
export type CeldaCurso = string | null;

export type GrillaSemanal<T> = Record<Dia, Record<Hora, T>>;

export interface TeacherSchedule {
  id: string;
  nombre: string;
  schedule: GrillaSemanal<CeldaDocente>;
}

export interface CourseSchedule {
  id: string;
  schedule: GrillaSemanal<CeldaCurso>;
}

export const CURSOS_IDS = [
  "601", "602", "603", "604", "605",
  "701", "702", "703", "704",
  "801", "802", "803", "804",
  "901", "902", "903",
  "1001", "1002", "1003",
  "1101", "1102", "1103",
];

export function grillaVacia<T>(valor: T): GrillaSemanal<T> {
  const grilla = {} as GrillaSemanal<T>;
  for (const dia of DIAS) {
    grilla[dia] = {} as Record<Hora, T>;
    for (const hora of HORAS) {
      grilla[dia][hora] = valor;
    }
  }
  return grilla;
}
