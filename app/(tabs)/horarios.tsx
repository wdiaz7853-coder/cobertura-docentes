import { useRouter } from "expo-router";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { useScheduleStore } from "@/state/ScheduleStore";

export default function HorariosScreen() {
  const router = useRouter();
  const { docentes, cursos, restaurarDatosOriginales } = useScheduleStore();

  function confirmarRestaurar() {
    Alert.alert(
      "Restaurar datos originales",
      "Esto reemplaza todos los horarios (docentes y cursos) por los datos originales transcritos del PDF, descartando cualquier edición manual que hayas hecho. ¿Continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Restaurar",
          style: "destructive",
          onPress: restaurarDatosOriginales,
        },
      ]
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={[{ tipo: "docentes" }, { tipo: "cursos" }] as const}
      keyExtractor={(item) => item.tipo}
      ListHeaderComponent={
        <Pressable style={styles.restaurarButton} onPress={confirmarRestaurar}>
          <Text style={styles.restaurarText}>Restaurar datos originales del PDF</Text>
        </Pressable>
      }
      renderItem={({ item }) =>
        item.tipo === "docentes" ? (
          <View>
            <Text style={styles.heading}>Docentes</Text>
            {docentes.map((d) => (
              <Pressable
                key={d.id}
                style={styles.row}
                onPress={() => router.push(`/docente/${d.id}`)}
              >
                <Text style={styles.rowText}>{d.nombre}</Text>
              </Pressable>
            ))}
          </View>
        ) : (
          <View>
            <Text style={styles.heading}>Cursos</Text>
            {cursos.map((c) => (
              <Pressable
                key={c.id}
                style={styles.row}
                onPress={() => router.push(`/curso/${c.id}`)}
              >
                <Text style={styles.rowText}>Curso {c.id}</Text>
              </Pressable>
            ))}
          </View>
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 48 },
  heading: { fontSize: 18, fontWeight: "700", marginTop: 12, marginBottom: 8 },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  rowText: { fontSize: 16 },
  restaurarButton: {
    backgroundColor: "#fdecea",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  restaurarText: { color: "#b42318", fontWeight: "600", textAlign: "center" },
});
