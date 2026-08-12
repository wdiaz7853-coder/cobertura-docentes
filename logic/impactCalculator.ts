import {
  CourseSchedule,
  Dia,
  franjaDe,
  Hora,
  HORAS,
  nombreAsignatura,
  TeacherSchedule,
} from "@/data/types";

export type Diagnostico = "llega_tarde" | "sale_temprano" | "hueco";

export interface HallazgoCurso {
  cursoId: string;
  diagnostico: Diagnostico;
  horasBloque: Hora[];
  asignaturas: string[];
  // Para "llega_tarde": hora de entrada real ("HH:MM am/pm").
  // Para "sale_temprano": hora de salida real.
  // Para "hueco": no aplica (undefined).
  horaLimite?: string;
}

function bloquesContiguos(horas: Hora[]): Hora[][] {
  const ordenadas = [...horas].sort((a, b) => a - b);
  const bloques: Hora[][] = [];
  for (const h of ordenadas) {
    const ultimo = bloques[bloques.length - 1];
    if (ultimo && ultimo[ultimo.length - 1] === h - 1) {
      ultimo.push(h);
    } else {
      bloques.push([h]);
    }
  }
  return bloques;
}

function horasOcupadasDelCurso(curso: CourseSchedule, dia: Dia): Hora[] {
  return HORAS.filter((h) => curso.schedule[dia][h] !== null);
}

function asignaturasDelBloque(
  curso: CourseSchedule,
  dia: Dia,
  bloque: Hora[]
): string[] {
  const codigos = new Set<string>();
  for (const h of bloque) {
    const codigo = curso.schedule[dia][h];
    if (codigo) codigos.add(nombreAsignatura(codigo));
  }
  return Array.from(codigos);
}

/**
 * Calcula, para un docente ausente en un día y un conjunto de horas, qué cursos quedan
 * afectados y si cada bloque de horas afectado permite entrar tarde, salir temprano, o
 * si queda un hueco a mitad de jornada que requiere cobertura manual.
 */
export function calcularImpacto(
  docente: TeacherSchedule,
  dia: Dia,
  horasAusente: Hora[],
  cursos: CourseSchedule[]
): HallazgoCurso[] {
  const cursosPorId = new Map(cursos.map((c) => [c.id, c]));

  // Agrupar las horas ausentes por curso afectado (ignora CDA/NIVEL/vacío).
  const horasPorCurso = new Map<string, Hora[]>();
  for (const hora of horasAusente) {
    const celda = docente.schedule[dia][hora];
    if (!celda || celda === "CDA" || celda === "NIVEL") continue;
    const lista = horasPorCurso.get(celda) ?? [];
    lista.push(hora);
    horasPorCurso.set(celda, lista);
  }

  const hallazgos: HallazgoCurso[] = [];

  for (const [cursoId, horas] of horasPorCurso) {
    const curso = cursosPorId.get(cursoId);
    if (!curso) continue; // curso desconocido: se ignora, no debería ocurrir con datos válidos

    const ocupadas = horasOcupadasDelCurso(curso, dia);
    if (ocupadas.length === 0) continue;
    const inicioJornada = ocupadas[0];
    const finJornada = ocupadas[ocupadas.length - 1];

    for (const bloque of bloquesContiguos(horas)) {
      const tocaInicio = bloque[0] === inicioJornada;
      const tocaFin = bloque[bloque.length - 1] === finJornada;
      const asignaturas = asignaturasDelBloque(curso, dia, bloque);

      if (tocaInicio && tocaFin) {
        // Todo el día de este curso queda sin docente.
        hallazgos.push({
          cursoId,
          diagnostico: "hueco",
          horasBloque: bloque,
          asignaturas,
        });
        continue;
      }

      if (tocaInicio) {
        const siguienteHora = ocupadas.find((h) => h > bloque[bloque.length - 1]);
        hallazgos.push({
          cursoId,
          diagnostico: "llega_tarde",
          horasBloque: bloque,
          asignaturas,
          horaLimite: siguienteHora ? franjaDe(siguienteHora).inicio : undefined,
        });
      } else if (tocaFin) {
        const horaAnterior = [...ocupadas].reverse().find((h) => h < bloque[0]);
        hallazgos.push({
          cursoId,
          diagnostico: "sale_temprano",
          horasBloque: bloque,
          asignaturas,
          horaLimite: horaAnterior ? franjaDe(horaAnterior).fin : undefined,
        });
      } else {
        hallazgos.push({
          cursoId,
          diagnostico: "hueco",
          horasBloque: bloque,
          asignaturas,
        });
      }
    }
  }

  return hallazgos.sort((a, b) => a.cursoId.localeCompare(b.cursoId, "es"));
}
