import { useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Dia, Hora, franjaDe, nombreAsignatura } from "@/data/types";
import { HallazgoCurso, calcularImpacto } from "@/logic/impactCalculator";
import { useScheduleStore } from "@/state/ScheduleStore";

const ESTILO_POR_DIAGNOSTICO: Record<
  HallazgoCurso["diagnostico"],
  { color: string; fondo: string; etiqueta: string }
> = {
  llega_tarde: { color: "#1a7f37", fondo: "#e6f6ea", etiqueta: "Puede llegar más tarde" },
  sale_temprano: { color: "#0969da", fondo: "#e8f1fd", etiqueta: "Puede salir más temprano" },
  hueco: { color: "#b42318", fondo: "#fdecea", etiqueta: "⚠️ Hueco a mitad de jornada" },
};

function describirHallazgo(h: HallazgoCurso): string {
  const franjaInicio = franjaDe(h.horasBloque[0]);
  const franjaFin = franjaDe(h.horasBloque[h.horasBloque.length - 1]);
  const rangoHoras =
    h.horasBloque.length === 1
      ? `hora ${h.horasBloque[0]} (${franjaInicio.inicio} - ${franjaInicio.fin})`
      : `horas ${h.horasBloque[0]}-${h.horasBloque[h.horasBloque.length - 1]} (${franjaInicio.inicio} - ${franjaFin.fin})`;

  if (h.diagnostico === "llega_tarde") {
    return h.horaLimite
      ? `Sin clase en ${rangoHoras}. Los estudiantes pueden entrar directo a las ${h.horaLimite}.`
      : `Sin clase en ${rangoHoras}. Es el día completo para este curso.`;
  }
  if (h.diagnostico === "sale_temprano") {
    return h.horaLimite
      ? `Sin clase en ${rangoHoras}. Los estudiantes pueden salir desde las ${h.horaLimite}.`
      : `Sin clase en ${rangoHoras}. Es el día completo para este curso.`;
  }
  return `Sin clase en ${rangoHoras}, en medio de la jornada. Requiere cobertura manual.`;
}

export default function ResultadoScreen() {
  const params = useLocalSearchParams<{
    docenteId: string;
    dia: string;
    horas: string;
  }>();
  const { docentes, cursos } = useScheduleStore();

  const docente = docentes.find((d) => d.id === params.docenteId);
  const dia = Number(params.dia) as Dia;
  const horas = (params.horas ?? "")
    .split(",")
    .filter(Boolean)
    .map((h) => Number(h) as Hora);

  const hallazgos = useMemo(() => {
    if (!docente) return [];
    return calcularImpacto(docente, dia, horas, cursos);
  }, [docente, dia, horas, cursos]);

  if (!docente) {
    return (
      <View style={styles.center}>
        <Text>No se encontró el docente.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.summary}>
        {docente.nombre} · Día {dia} · {horas.length} hora(s) ausente
      </Text>

      {hallazgos.length === 0 && (
        <Text style={styles.hint}>
          Ninguna hora seleccionada corresponde a un curso (puede que solo
          coincidan con CDA/Nivelación, sin impacto en estudiantes).
        </Text>
      )}

      {hallazgos.map((h, idx) => {
        const estilo = ESTILO_POR_DIAGNOSTICO[h.diagnostico];
        return (
          <View
            key={`${h.cursoId}-${idx}`}
            style={[styles.card, { backgroundColor: estilo.fondo }]}
          >
            <Text style={styles.cursoTitulo}>Curso {h.cursoId}</Text>
            {h.asignaturas.length > 0 && (
              <Text style={styles.asignatura}>{h.asignaturas.join(", ")}</Text>
            )}
            <Text style={[styles.badge, { color: estilo.color }]}>
              {estilo.etiqueta}
            </Text>
            <Text style={styles.detalle}>{describirHallazgo(h)}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 48 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  summary: { fontSize: 16, fontWeight: "600", marginBottom: 16 },
  hint: { fontSize: 14, color: "#666" },
  card: { borderRadius: 12, padding: 14, marginBottom: 12 },
  cursoTitulo: { fontSize: 17, fontWeight: "700" },
  asignatura: { fontSize: 14, color: "#444", marginTop: 2 },
  badge: { fontSize: 14, fontWeight: "700", marginTop: 8 },
  detalle: { fontSize: 14, marginTop: 4, color: "#333" },
});
