import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

import SelectModal from "@/components/SelectModal";
import { DIAS, Dia, Hora, HORAS, franjaDe, nombreAsignatura } from "@/data/types";
import { useScheduleStore } from "@/state/ScheduleStore";

export default function AusenciaScreen() {
  const router = useRouter();
  const { docentes, cursos, cargando } = useScheduleStore();
  const [docenteId, setDocenteId] = useState<string | null>(null);
  const [dia, setDia] = useState<Dia | null>(null);
  const [horasExcluidas, setHorasExcluidas] = useState<Set<Hora>>(new Set());
  const [pickerVisible, setPickerVisible] = useState(false);

  const docente = docentes.find((d) => d.id === docenteId) ?? null;

  const horasConClase = useMemo(() => {
    if (!docente || !dia) return [];
    return HORAS.filter((h) => docente.schedule[dia][h] !== null);
  }, [docente, dia]);

  function toggleHora(h: Hora) {
    setHorasExcluidas((prev) => {
      const next = new Set(prev);
      if (next.has(h)) next.delete(h);
      else next.add(h);
      return next;
    });
  }

  function verImpacto() {
    if (!docente || !dia) return;
    const horas = horasConClase.filter((h) => !horasExcluidas.has(h));
    router.push({
      pathname: "/resultado",
      params: {
        docenteId: docente.id,
        dia: String(dia),
        horas: horas.join(","),
      },
    });
  }

  if (cargando) {
    return (
      <View style={styles.center}>
        <Text>Cargando horarios...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>¿Qué docente falta?</Text>

      <Pressable style={styles.selector} onPress={() => setPickerVisible(true)}>
        <Text style={styles.selectorText}>
          {docente ? docente.nombre : "Selecciona un docente"}
        </Text>
      </Pressable>

      <SelectModal
        visible={pickerVisible}
        title="Docente ausente"
        searchable
        options={docentes.map((d) => ({ value: d.id, label: d.nombre }))}
        onSelect={(value) => {
          setDocenteId(value);
          setDia(null);
          setHorasExcluidas(new Set());
          setPickerVisible(false);
        }}
        onClose={() => setPickerVisible(false)}
      />

      {docente && (
        <>
          <Text style={styles.heading}>¿Qué día?</Text>
          <View style={styles.diaRow}>
            {DIAS.map((d) => (
              <Pressable
                key={d}
                style={[styles.diaButton, dia === d && styles.diaButtonSelected]}
                onPress={() => {
                  setDia(d);
                  setHorasExcluidas(new Set());
                }}
              >
                <Text style={[styles.diaText, dia === d && styles.diaTextSelected]}>
                  Día {d}
                </Text>
              </Pressable>
            ))}
          </View>
        </>
      )}

      {docente && dia && (
        <>
          <Text style={styles.heading}>Horas en que falta</Text>
          <Text style={styles.hint}>
            Por defecto se asume que falta todo el día. Desmarca una hora si el
            docente sí alcanza a llegar o solo se retira más temprano.
          </Text>
          {horasConClase.length === 0 && (
            <Text style={styles.hint}>
              {docente.nombre} no tiene clases asignadas el Día {dia}.
            </Text>
          )}
          {horasConClase.map((h) => {
            const codigo = docente.schedule[dia][h]!;
            const franja = franjaDe(h);
            const esEspecial = codigo === "CDA" || codigo === "NIVEL";
            const curso = cursos.find((c) => c.id === codigo);
            const asignatura = curso ? curso.schedule[dia][h] : null;
            return (
              <View key={h} style={styles.horaRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.horaTitle}>
                    Hora {h} · {franja.inicio} - {franja.fin}
                  </Text>
                  <Text style={styles.horaSubtitle}>
                    {esEspecial
                      ? codigo === "CDA"
                        ? "CDA (sin curso a cargo)"
                        : "Nivelación (sin curso a cargo)"
                      : `Curso ${codigo}${
                          asignatura ? ` · ${nombreAsignatura(asignatura)}` : ""
                        }`}
                  </Text>
                </View>
                <Switch
                  value={!horasExcluidas.has(h)}
                  onValueChange={() => toggleHora(h)}
                />
              </View>
            );
          })}

          <Pressable
            style={[
              styles.calcularButton,
              horasConClase.length === 0 && styles.calcularButtonDisabled,
            ]}
            disabled={horasConClase.length === 0}
            onPress={verImpacto}
          >
            <Text style={styles.calcularButtonText}>Calcular impacto</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 48 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  heading: { fontSize: 17, fontWeight: "600", marginTop: 20, marginBottom: 8 },
  hint: { fontSize: 13, color: "#666", marginBottom: 12 },
  selector: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 14,
  },
  selectorText: { fontSize: 16 },
  diaRow: { flexDirection: "row", gap: 8 },
  diaButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },
  diaButtonSelected: { backgroundColor: "#007AFF", borderColor: "#007AFF" },
  diaText: { fontSize: 15 },
  diaTextSelected: { color: "white", fontWeight: "600" },
  horaRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    gap: 8,
  },
  horaTitle: { fontSize: 15, fontWeight: "500" },
  horaSubtitle: { fontSize: 13, color: "#666", marginTop: 2 },
  calcularButton: {
    backgroundColor: "#007AFF",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 20,
  },
  calcularButtonDisabled: { backgroundColor: "#aac6ea" },
  calcularButtonText: { color: "white", fontSize: 16, fontWeight: "600" },
});
