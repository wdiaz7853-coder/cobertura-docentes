import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import SelectModal from "@/components/SelectModal";
import { CURSOS_IDS, DIAS, Dia, HORAS, Hora, franjaDe } from "@/data/types";
import { useScheduleStore } from "@/state/ScheduleStore";

const OPCIONES_CELDA = [
  { value: "__VACIO__", label: "(Vacío / sin clase)" },
  { value: "CDA", label: "CDA" },
  { value: "NIVEL", label: "Nivelación (NIVEL)" },
  ...CURSOS_IDS.map((id) => ({ value: id, label: `Curso ${id}` })),
];

export default function EditarDocenteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { docentes, setCeldaDocente } = useScheduleStore();
  const [dia, setDia] = useState<Dia>(1);
  const [horaEditando, setHoraEditando] = useState<Hora | null>(null);

  const docente = docentes.find((d) => d.id === id);
  if (!docente) {
    return (
      <View style={styles.center}>
        <Text>No se encontró el docente.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: docente.nombre }} />

      <View style={styles.diaRow}>
        {DIAS.map((d) => (
          <Pressable
            key={d}
            style={[styles.diaButton, dia === d && styles.diaButtonSelected]}
            onPress={() => setDia(d)}
          >
            <Text style={[styles.diaText, dia === d && styles.diaTextSelected]}>
              Día {d}
            </Text>
          </Pressable>
        ))}
      </View>

      {HORAS.map((h) => {
        const franja = franjaDe(h);
        const valor = docente.schedule[dia][h];
        return (
          <Pressable
            key={h}
            style={styles.row}
            onPress={() => setHoraEditando(h)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.horaTitle}>
                Hora {h} · {franja.inicio} - {franja.fin}
              </Text>
              <Text style={styles.horaValor}>{valor ?? "(vacío)"}</Text>
            </View>
            <Text style={styles.editar}>Editar</Text>
          </Pressable>
        );
      })}

      <SelectModal
        visible={horaEditando !== null}
        title={horaEditando ? `Día ${dia} · Hora ${horaEditando}` : ""}
        options={OPCIONES_CELDA}
        searchable
        onSelect={(value) => {
          if (horaEditando === null) return;
          setCeldaDocente(
            docente.id,
            dia,
            horaEditando,
            value === "__VACIO__" ? null : (value as any)
          );
          setHoraEditando(null);
        }}
        onClose={() => setHoraEditando(null)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 48 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  diaRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  diaButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },
  diaButtonSelected: { backgroundColor: "#007AFF", borderColor: "#007AFF" },
  diaText: { fontSize: 14 },
  diaTextSelected: { color: "white", fontWeight: "600" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  horaTitle: { fontSize: 15, fontWeight: "500" },
  horaValor: { fontSize: 14, color: "#666", marginTop: 2 },
  editar: { color: "#007AFF", fontSize: 14 },
});
