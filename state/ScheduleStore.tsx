import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { CeldaCurso, CeldaDocente, CourseSchedule, Dia, Hora, TeacherSchedule } from "@/data/types";
import { SEED_CURSOS, SEED_DOCENTES } from "@/data/seedData";

const STORAGE_KEY = "cobertura-docentes:horarios:v1";

interface HorariosData {
  docentes: TeacherSchedule[];
  cursos: CourseSchedule[];
}

interface ScheduleStoreValue extends HorariosData {
  cargando: boolean;
  setCeldaDocente: (docenteId: string, dia: Dia, hora: Hora, valor: CeldaDocente) => void;
  setCeldaCurso: (cursoId: string, dia: Dia, hora: Hora, valor: CeldaCurso) => void;
  restaurarDatosOriginales: () => void;
}

const ScheduleStoreContext = createContext<ScheduleStoreValue | null>(null);

export function ScheduleStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<HorariosData>({ docentes: [], cursos: [] });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const guardado = await AsyncStorage.getItem(STORAGE_KEY);
        if (guardado) {
          setData(JSON.parse(guardado));
        } else {
          setData({ docentes: SEED_DOCENTES, cursos: SEED_CURSOS });
        }
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (cargando) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {});
  }, [data, cargando]);

  const setCeldaDocente = useCallback(
    (docenteId: string, dia: Dia, hora: Hora, valor: CeldaDocente) => {
      setData((prev) => ({
        ...prev,
        docentes: prev.docentes.map((d) =>
          d.id !== docenteId
            ? d
            : {
                ...d,
                schedule: {
                  ...d.schedule,
                  [dia]: { ...d.schedule[dia], [hora]: valor },
                },
              }
        ),
      }));
    },
    []
  );

  const setCeldaCurso = useCallback(
    (cursoId: string, dia: Dia, hora: Hora, valor: CeldaCurso) => {
      setData((prev) => ({
        ...prev,
        cursos: prev.cursos.map((c) =>
          c.id !== cursoId
            ? c
            : {
                ...c,
                schedule: {
                  ...c.schedule,
                  [dia]: { ...c.schedule[dia], [hora]: valor },
                },
              }
        ),
      }));
    },
    []
  );

  const restaurarDatosOriginales = useCallback(() => {
    setData({ docentes: SEED_DOCENTES, cursos: SEED_CURSOS });
  }, []);

  const value = useMemo<ScheduleStoreValue>(
    () => ({
      ...data,
      cargando,
      setCeldaDocente,
      setCeldaCurso,
      restaurarDatosOriginales,
    }),
    [data, cargando, setCeldaDocente, setCeldaCurso, restaurarDatosOriginales]
  );

  return (
    <ScheduleStoreContext.Provider value={value}>{children}</ScheduleStoreContext.Provider>
  );
}

export function useScheduleStore(): ScheduleStoreValue {
  const ctx = useContext(ScheduleStoreContext);
  if (!ctx) {
    throw new Error("useScheduleStore debe usarse dentro de ScheduleStoreProvider");
  }
  return ctx;
}
