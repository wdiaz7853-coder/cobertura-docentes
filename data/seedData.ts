import { CourseSchedule, TeacherSchedule } from "./types";

// Datos transcritos de HORARIO DOCENTES.pdf y HORARIO DE LOS CURSOS.pdf
// (I.E. Dante Alighieri, generado 20/01/2026), extraidos por coordenadas
// exactas del PDF, con deteccion de celdas fusionadas (clases de 2 periodos)
// y validados cruzando ambas tablas (cada clase de un docente coincide con
// una clase del curso en el mismo dia/hora, sin huecos ni duplicados). Aun
// asi, revisa y corrige desde la pestana Horarios si detectas algun error.

export const SEED_DOCENTES: TeacherSchedule[] = [
  {
    id: "salazar-alfredo",
    nombre: "Salazar Alfredo",
    schedule: {
      1: { 1: "902", 2: "902", 3: "804", 4: "804", 5: null, 6: null },
      2: { 1: "1003", 2: "801", 3: "801", 4: null, 5: "802", 6: "802" },
      3: { 1: "1102", 2: "1101", 3: "901", 4: "901", 5: "CDA", 6: "802" },
      4: { 1: "1001", 2: "1002", 3: null, 4: "801", 5: null, 6: "NIVEL" },
      5: { 1: "803", 2: "803", 3: null, 4: "1103", 5: "903", 6: "903" },
    },
  },
  {
    id: "claros-liliana",
    nombre: "Claros Liliana",
    schedule: {
      1: { 1: "1003", 2: null, 3: "903", 4: "1103", 5: "901", 6: "901" },
      2: { 1: "1001", 2: "1002", 3: "903", 4: "1101", 5: "CDA", 6: "901" },
      3: { 1: "901", 2: "901", 3: null, 4: null, 5: "902", 6: "902" },
      4: { 1: null, 2: "1001", 3: "903", 4: "903", 5: "902", 6: "902" },
      5: { 1: "NIVEL", 2: "903", 3: "902", 4: null, 5: "1102", 6: null },
    },
  },
  {
    id: "oyola-pedro",
    nombre: "Oyola Pedro",
    schedule: {
      1: { 1: "605", 2: "605", 3: "CDA", 4: null, 5: "603", 6: "603" },
      2: { 1: "602", 2: "602", 3: "602", 4: "602", 5: "603", 6: "601" },
      3: { 1: null, 2: "605", 3: "604", 4: "604", 5: null, 6: null },
      4: { 1: "604", 2: "601", 3: "601", 4: "NIVEL", 5: "603", 6: "603" },
      5: { 1: "601", 2: "601", 3: null, 4: null, 5: "602", 6: null },
    },
  },
  {
    id: "rivera-diego",
    nombre: "Rivera Diego",
    schedule: {
      1: { 1: "604", 2: "604", 3: "603", 4: "603", 5: "602", 6: "602" },
      2: { 1: "605", 2: "605", 3: null, 4: null, 5: "604", 6: "604" },
      3: { 1: null, 2: null, 3: "602", 4: "602", 5: "601", 6: "601" },
      4: { 1: "601", 2: "CDA", 3: null, 4: "NIVEL", 5: null, 6: "602" },
      5: { 1: "605", 2: "605", 3: "601", 4: "601", 5: "603", 6: "603" },
    },
  },
  {
    id: "roa-kely",
    nombre: "Roa Kely",
    schedule: {
      1: { 1: null, 2: null, 3: "CDA", 4: "702", 5: "702", 6: "702" },
      2: { 1: null, 2: "NIVEL", 3: null, 4: "701", 5: "702", 6: "702" },
      3: { 1: "704", 2: "704", 3: "704", 4: "704", 5: "701", 6: "701" },
      4: { 1: "801", 2: "801", 3: "704", 4: "703", 5: "701", 6: "701" },
      5: { 1: "703", 2: "703", 3: "703", 4: "703", 5: null, 6: null },
    },
  },
  {
    id: "cuellar-ronaldo",
    nombre: "Cuellar Ronaldo",
    schedule: {
      1: { 1: null, 2: null, 3: "801", 4: "801", 5: "803", 6: null },
      2: { 1: "802", 2: "802", 3: null, 4: "804", 5: "803", 6: "803" },
      3: { 1: "802", 2: "802", 3: "NIVEL", 4: null, 5: "801", 6: "801" },
      4: { 1: null, 2: "CDA", 3: "801", 4: "802", 5: "804", 6: "804" },
      5: { 1: "901", 2: "901", 3: "803", 4: "803", 5: "804", 6: "804" },
    },
  },
  {
    id: "aguirre-elisenia",
    nombre: "Aguirre Elisenia",
    schedule: {
      1: { 1: null, 2: null, 3: "602", 4: "602", 5: "703", 6: "703" },
      2: { 1: "701", 2: "701", 3: "802", 4: "802", 5: "CDA", 6: null },
      3: { 1: "801", 2: "801", 3: "NIVEL", 4: null, 5: "604", 6: "604" },
      4: { 1: "704", 2: "704", 3: "605", 4: "605", 5: "601", 6: "601" },
      5: { 1: "603", 2: "603", 3: "702", 4: "702", 5: null, 6: null },
    },
  },
  {
    id: "arias-maria-edith",
    nombre: "Arias María Edith",
    schedule: {
      1: { 1: null, 2: "701", 3: "701", 4: "701", 5: "601", 6: "601" },
      2: { 1: "604", 2: "NIVEL", 3: "701", 4: "604", 5: "CDA", 6: null },
      3: { 1: "605", 2: null, 3: "605", 4: null, 5: "603", 6: "603" },
      4: { 1: "603", 2: "603", 3: "602", 4: "601", 5: "605", 6: "605" },
      5: { 1: null, 2: null, 3: "602", 4: "602", 5: "604", 6: "604" },
    },
  },
  {
    id: "ortiz-melissa",
    nombre: "Ortiz Melissa",
    schedule: {
      1: { 1: "601", 2: "601", 3: "CDA", 4: null, 5: null, 6: null },
      2: { 1: "803", 2: "604", 3: "604", 4: "801", 5: "602", 6: "602" },
      3: { 1: null, 2: null, 3: "NIVEL", 4: "605", 5: "605", 6: "804" },
      4: { 1: "802", 2: null, 3: "603", 4: "603", 5: "803", 6: "803" },
      5: { 1: "804", 2: "804", 3: "802", 4: "802", 5: "801", 6: "801" },
    },
  },
  {
    id: "rengifo-angel",
    nombre: "Rengifo Ángel",
    schedule: {
      1: { 1: "602", 2: "602", 3: "601", 4: "601", 5: "CDA", 6: null },
      2: { 1: "702", 2: "702", 3: "605", 4: "605", 5: "801", 6: "801" },
      3: { 1: "603", 2: "603", 3: "701", 4: "701", 5: "703", 6: "703" },
      4: { 1: null, 2: "802", 3: "802", 4: "NIVEL", 5: null, 6: null },
      5: { 1: null, 2: null, 3: "604", 4: "604", 5: "704", 6: "704" },
    },
  },
  {
    id: "cubillos-cristian-javier",
    nombre: "Cubillos Cristian Javier",
    schedule: {
      1: { 1: "1103", 2: "1103", 3: "1002", 4: "1002", 5: "1102", 6: "1102" },
      2: { 1: "1102", 2: "1102", 3: "1001", 4: "1001", 5: "1003", 6: "1003" },
      3: { 1: null, 2: null, 3: "1101", 4: "1101", 5: "1003", 6: "1003" },
      4: { 1: null, 2: "CDA", 3: "1002", 4: "1002", 5: null, 6: "NIVEL" },
      5: { 1: "1001", 2: "1001", 3: "1101", 4: "1101", 5: "1103", 6: "1103" },
    },
  },
  {
    id: "garzon-jenny",
    nombre: "Garzón Jenny",
    schedule: {
      1: { 1: "803", 2: "803", 3: "802", 4: "802", 5: "CDA", 6: "902" },
      2: { 1: "1002", 2: "803", 3: "803", 4: null, 5: "901", 6: "903" },
      3: { 1: null, 2: null, 3: "804", 4: "804", 5: "1102", 6: null },
      4: { 1: "804", 2: "804", 3: "1101", 4: "1003", 5: "801", 6: "801" },
      5: { 1: "NIVEL", 2: null, 3: "1103", 4: null, 5: "1001", 6: null },
    },
  },
  {
    id: "bustos-julieth",
    nombre: "Bustos Julieth",
    schedule: {
      1: { 1: "1002", 2: "1002", 3: "1102", 4: "1102", 5: null, 6: "1003" },
      2: { 1: "NIVEL", 2: "1103", 3: null, 4: "903", 5: "903", 6: "1001" },
      3: { 1: "1001", 2: "1001", 3: "1002", 4: "1102", 5: "CDA", 6: "1101" },
      4: { 1: "902", 2: "902", 3: null, 4: null, 5: "1103", 6: "1103" },
      5: { 1: "1003", 2: "1003", 3: "901", 4: "901", 5: "1101", 6: "1101" },
    },
  },
  {
    id: "rivera-carolina",
    nombre: "Rivera Carolina",
    schedule: {
      1: { 1: "903", 2: "903", 3: "902", 4: null, 5: "1003", 6: "903" },
      2: { 1: "901", 2: "901", 3: "902", 4: "902", 5: "1001", 6: "603" },
      3: { 1: "902", 2: "902", 3: "1102", 4: null, 5: "1101", 6: null },
      4: { 1: "1002", 2: "CDA", 3: "901", 4: "901", 5: null, 6: null },
      5: { 1: "NIVEL", 2: "1103", 3: "903", 4: "903", 5: null, 6: "901" },
    },
  },
  {
    id: "lara-yudy",
    nombre: "Lara Yudy",
    schedule: {
      1: { 1: "702", 2: "702", 3: "CDA", 4: "903", 5: "903", 6: null },
      2: { 1: "704", 2: "704", 3: null, 4: null, 5: "1002", 6: null },
      3: { 1: "703", 2: "703", 3: "902", 4: "902", 5: "901", 6: "901" },
      4: { 1: "605", 2: "605", 3: "701", 4: "701", 5: null, 6: "NIVEL" },
      5: { 1: "903", 2: null, 3: null, 4: "1003", 5: "901", 6: "902" },
    },
  },
  {
    id: "belalcazar-euler",
    nombre: "Belalcazar Euler",
    schedule: {
      1: { 1: "1001", 2: "1001", 3: "901", 4: "901", 5: "CDA", 6: null },
      2: { 1: "902", 2: "902", 3: "1102", 4: "1102", 5: "804", 6: "804" },
      3: { 1: "803", 2: "803", 3: "NIVEL", 4: null, 5: "903", 6: "903" },
      4: { 1: "1101", 2: "1101", 3: "1103", 4: "1103", 5: "1003", 6: "1003" },
      5: { 1: null, 2: null, 3: "1002", 4: "1002", 5: null, 6: null },
    },
  },
  {
    id: "sterling-diego",
    nombre: "Sterling Diego",
    schedule: {
      1: { 1: "603", 2: "603", 3: "605", 4: "605", 5: "704", 6: "704" },
      2: { 1: "1101", 2: "NIVEL", 3: "703", 4: "703", 5: null, 6: null },
      3: { 1: "604", 2: "604", 3: null, 4: null, 5: "CDA", 6: "704" },
      4: { 1: "702", 2: "702", 3: null, 4: "602", 5: "602", 6: "703" },
      5: { 1: "701", 2: "701", 3: null, 4: null, 5: "601", 6: "601" },
    },
  },
  {
    id: "yepes-zul-maria",
    nombre: "Yepes Zul María",
    schedule: {
      1: { 1: "703", 2: "703", 3: "702", 4: null, 5: null, 6: "803" },
      2: { 1: "801", 2: "NIVEL", 3: "804", 4: "702", 5: "CDA", 6: null },
      3: { 1: "804", 2: "804", 3: "702", 4: "702", 5: "802", 6: null },
      4: { 1: "803", 2: "803", 3: null, 4: "704", 5: "703", 6: null },
      5: { 1: "704", 2: "704", 3: "801", 4: "801", 5: "802", 6: "802" },
    },
  },
  {
    id: "guillin-hno-william",
    nombre: "Guillin Hno. William",
    schedule: {
      1: { 1: "802", 2: "802", 3: "1103", 4: "902", 5: "902", 6: "1101" },
      2: { 1: "NIVEL", 2: null, 3: "901", 4: "901", 5: "CDA", 6: "1002" },
      3: { 1: null, 2: "1102", 3: "903", 4: "903", 5: "803", 6: "803" },
      4: { 1: "1003", 2: null, 3: "804", 4: "804", 5: null, 6: "1001" },
      5: { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null },
    },
  },
  {
    id: "quintero-maria-andy",
    nombre: "Quintero María Andy",
    schedule: {
      1: { 1: null, 2: null, 3: "CDA", 4: null, 5: "605", 6: "605" },
      2: { 1: "603", 2: "603", 3: "601", 4: "601", 5: "601", 6: null },
      3: { 1: "601", 2: "601", 3: "603", 4: "603", 5: "602", 6: "602" },
      4: { 1: "602", 2: "602", 3: null, 4: "NIVEL", 5: "604", 6: "604" },
      5: { 1: "604", 2: "604", 3: "605", 4: "605", 5: null, 6: "602" },
    },
  },
  {
    id: "mosquera-marlenis",
    nombre: "Mosquera Marlenis",
    schedule: {
      1: { 1: "801", 2: "801", 3: "CDA", 4: null, 5: "802", 6: "802" },
      2: { 1: "703", 2: "703", 3: null, 4: null, 5: "704", 6: "704" },
      3: { 1: "701", 2: "701", 3: "801", 4: "801", 5: "702", 6: "702" },
      4: { 1: null, 2: "703", 3: "703", 4: "NIVEL", 5: "704", 6: "704" },
      5: { 1: "802", 2: "802", 3: "701", 4: "701", 5: "702", 6: "702" },
    },
  },
  {
    id: "triana-maria-enith",
    nombre: "Triana María Enith",
    schedule: {
      1: { 1: "901", 2: "901", 3: "CDA", 4: null, 5: "804", 6: "804" },
      2: { 1: "903", 2: "903", 3: null, 4: "803", 5: "902", 6: "902" },
      3: { 1: null, 2: null, 3: "NIVEL", 4: null, 5: "804", 6: null },
      4: { 1: "901", 2: "901", 3: "803", 4: "803", 5: "903", 6: "903" },
      5: { 1: "902", 2: "902", 3: "804", 4: "804", 5: "803", 6: "803" },
    },
  },
  {
    id: "garzon-hober",
    nombre: "Garzón Hober",
    schedule: {
      1: { 1: null, 2: null, 3: "1101", 4: null, 5: "1002", 6: "1002" },
      2: { 1: "1103", 2: "1101", 3: "1101", 4: null, 5: null, 6: "1102" },
      3: { 1: "1103", 2: "1103", 3: "1003", 4: "1003", 5: "1002", 6: "1002" },
      4: { 1: "1103", 2: "1003", 3: "1003", 4: "1001", 5: "1001", 6: "NIVEL" },
      5: { 1: "1102", 2: "1102", 3: "1001", 4: "1001", 5: null, 6: null },
    },
  },
  {
    id: "toledo-adrian",
    nombre: "Toledo Adrián",
    schedule: {
      1: { 1: "701", 2: null, 3: "704", 4: "704", 5: "701", 6: "701" },
      2: { 1: null, 2: "NIVEL", 3: "702", 4: null, 5: "703", 6: "703" },
      3: { 1: null, 2: null, 3: "703", 4: "703", 5: "704", 6: "605" },
      4: { 1: "703", 2: "CDA", 3: null, 4: "604", 5: "702", 6: "702" },
      5: { 1: "702", 2: "702", 3: "704", 4: "704", 5: "701", 6: "701" },
    },
  },
  {
    id: "remplazo-jose-edgar",
    nombre: "Remplazo José Edgar",
    schedule: {
      1: { 1: "804", 2: "804", 3: "803", 4: "803", 5: null, 6: null },
      2: { 1: "804", 2: "804", 3: null, 4: null, 5: "1102", 6: null },
      3: { 1: "903", 2: "903", 3: "803", 4: "803", 5: "CDA", 6: null },
      4: { 1: null, 2: "1103", 3: "1001", 4: "1101", 5: "901", 6: "901" },
      5: { 1: "NIVEL", 2: null, 3: "1003", 4: "902", 5: "902", 6: "1002" },
    },
  },
  {
    id: "mauricio-conde-jorge",
    nombre: "Mauricio Conde Jorge",
    schedule: {
      1: { 1: null, 2: "1003", 3: "1003", 4: "1101", 5: "1101", 6: null },
      2: { 1: "NIVEL", 2: "1003", 3: "1002", 4: "1002", 5: "1103", 6: "1103" },
      3: { 1: "1101", 2: null, 3: "1001", 4: "1001", 5: "CDA", 6: "1102" },
      4: { 1: "903", 2: "903", 3: "902", 4: "902", 5: "1102", 6: "1102" },
      5: { 1: "1103", 2: null, 3: null, 4: null, 5: "1002", 6: "1001" },
    },
  },
  {
    id: "jossa-dagoberto",
    nombre: "Jossa Dagoberto",
    schedule: {
      1: { 1: "704", 2: "704", 3: "703", 4: "703", 5: "801", 6: "801" },
      2: { 1: null, 2: "NIVEL", 3: "704", 4: "704", 5: "701", 6: "701" },
      3: { 1: "702", 2: "702", 3: "802", 4: "802", 5: "CDA", 6: null },
      4: { 1: "701", 2: "701", 3: "702", 4: "702", 5: "802", 6: "802" },
      5: { 1: "801", 2: "801", 3: null, 4: null, 5: "703", 6: "703" },
    },
  },
  {
    id: "olaya-mauricio",
    nombre: "Olaya Mauricio",
    schedule: {
      1: { 1: null, 2: null, 3: "604", 4: "604", 5: "604", 6: "604" },
      2: { 1: "601", 2: "601", 3: "603", 4: "603", 5: "605", 6: "605" },
      3: { 1: "602", 2: "602", 3: "601", 4: "601", 5: "CDA", 6: null },
      4: { 1: null, 2: "604", 3: "604", 4: "NIVEL", 5: null, 6: null },
      5: { 1: "602", 2: "602", 3: "603", 4: "603", 5: "605", 6: "605" },
    },
  },
  {
    id: "martinez-yancy",
    nombre: "Martínez Yancy",
    schedule: {
      1: { 1: "1102", 2: "1102", 3: "CDA", 4: "1003", 5: "1001", 6: "1001" },
      2: { 1: "NIVEL", 2: "1001", 3: "1103", 4: "1103", 5: "1101", 6: "1101" },
      3: { 1: "1003", 2: "1003", 3: null, 4: "1002", 5: "1103", 6: "1103" },
      4: { 1: null, 2: null, 3: "1102", 4: "1102", 5: "1002", 6: "1002" },
      5: { 1: "1101", 2: "1101", 3: null, 4: null, 5: null, 6: "1102" },
    },
  },
  {
    id: "gonzalez-william",
    nombre: "Gonzalez William",
    schedule: {
      1: { 1: "1101", 2: "1101", 3: "1001", 4: "1001", 5: "1103", 6: "1103" },
      2: { 1: "NIVEL", 2: null, 3: "1003", 4: "1003", 5: "CDA", 6: null },
      3: { 1: "1002", 2: "1002", 3: "1103", 4: "1103", 5: "1001", 6: "1001" },
      4: { 1: "1102", 2: "1102", 3: null, 4: null, 5: "1101", 6: "1101" },
      5: { 1: "1002", 2: "1002", 3: "1102", 4: "1102", 5: "1003", 6: "1003" },
    },
  },
];

export const SEED_CURSOS: CourseSchedule[] = [
  {
    id: "601",
    schedule: {
      1: { 1: "ART", 2: "ART", 3: "ED. FIS", 4: "ED. FIS", 5: "SOC", 6: "SOC" },
      2: { 1: "BIO", 2: "BIO", 3: "LEC", 4: "LEN CAS", 5: "LEN CAS", 6: "ING" },
      3: { 1: "LEN CAS", 2: "LEN CAS", 3: "BIO", 4: "BIO", 5: "MAT", 6: "MAT" },
      4: { 1: "GEO", 2: "ING", 3: "ING", 4: "SOC", 5: "ERE", 6: "ERE" },
      5: { 1: "EPP", 2: "EPP", 3: "MAT", 4: "MAT", 5: "TEC INF", 6: "TEC INF" },
    },
  },
  {
    id: "602",
    schedule: {
      1: { 1: "ED. FIS", 2: "ED. FIS", 3: "ERE", 4: "ERE", 5: "MAT", 6: "MAT" },
      2: { 1: "EPP", 2: "EPP", 3: "ING", 4: "ING", 5: "ART", 6: "ART" },
      3: { 1: "BIO", 2: "BIO", 3: "MAT", 4: "MAT", 5: "LEN CAS", 6: "LEN CAS" },
      4: { 1: "LEN CAS", 2: "LEN CAS", 3: "SOC", 4: "TEC INF", 5: "TEC INF", 6: "GEO" },
      5: { 1: "BIO", 2: "BIO", 3: "SOC", 4: "SOC", 5: "ING", 6: "LEC" },
    },
  },
  {
    id: "603",
    schedule: {
      1: { 1: "TEC INF", 2: "TEC INF", 3: "MAT", 4: "MAT", 5: "ING", 6: "ING" },
      2: { 1: "LEN CAS", 2: "LEN CAS", 3: "BIO", 4: "BIO", 5: "ING", 6: "GEO" },
      3: { 1: "ED. FIS", 2: "ED. FIS", 3: "LEN CAS", 4: "LEN CAS", 5: "SOC", 6: "LEC" },
      4: { 1: "SOC", 2: "SOC", 3: "ART", 4: "ART", 5: "EPP", 6: "EPP" },
      5: { 1: "ERE", 2: "ERE", 3: "BIO", 4: "BIO", 5: "MAT", 6: "MAT" },
    },
  },
  {
    id: "604",
    schedule: {
      1: { 1: "MAT", 2: "MAT", 3: "EPP", 4: "EPP", 5: "BIO", 6: "BIO" },
      2: { 1: "SOC", 2: "ART", 3: "ART", 4: "LEC", 5: "MAT", 6: "MAT" },
      3: { 1: "TEC INF", 2: "TEC INF", 3: "ING", 4: "ING", 5: "ERE", 6: "ERE" },
      4: { 1: "ING", 2: "BIO", 3: "BIO", 4: "GEO", 5: "LEN CAS", 6: "LEN CAS" },
      5: { 1: "LEN CAS", 2: "LEN CAS", 3: "ED. FIS", 4: "ED. FIS", 5: "SOC", 6: "SOC" },
    },
  },
  {
    id: "605",
    schedule: {
      1: { 1: "ING", 2: "ING", 3: "TEC INF", 4: "TEC INF", 5: "LEN CAS", 6: "LEN CAS" },
      2: { 1: "MAT", 2: "MAT", 3: "ED. FIS", 4: "ED. FIS", 5: "BIO", 6: "BIO" },
      3: { 1: "SOC", 2: "ING", 3: "LEC", 4: "ART", 5: "ART", 6: "GEO" },
      4: { 1: "EPP", 2: "EPP", 3: "ERE", 4: "ERE", 5: "SOC", 6: "SOC" },
      5: { 1: "MAT", 2: "MAT", 3: "LEN CAS", 4: "LEN CAS", 5: "BIO", 6: "BIO" },
    },
  },
  {
    id: "701",
    schedule: {
      1: { 1: "GEO", 2: "LEC", 3: "SOC", 4: "SOC", 5: "MAT", 6: "MAT" },
      2: { 1: "ERE", 2: "ERE", 3: "SOC", 4: "ING", 5: "BIO", 6: "BIO" },
      3: { 1: "LEN CAS", 2: "LEN CAS", 3: "ED. FIS", 4: "ED. FIS", 5: "EPP", 6: "EPP" },
      4: { 1: "BIO", 2: "BIO", 3: "ART", 4: "ART", 5: "ING", 6: "ING" },
      5: { 1: "TEC INF", 2: "TEC INF", 3: "LEN CAS", 4: "LEN CAS", 5: "MAT", 6: "MAT" },
    },
  },
  {
    id: "702",
    schedule: {
      1: { 1: "ART", 2: "ART", 3: "LEC", 4: "EPP", 5: "EPP", 6: "ING" },
      2: { 1: "ED. FIS", 2: "ED. FIS", 3: "GEO", 4: "SOC", 5: "ING", 6: "ING" },
      3: { 1: "BIO", 2: "BIO", 3: "SOC", 4: "SOC", 5: "LEN CAS", 6: "LEN CAS" },
      4: { 1: "TEC INF", 2: "TEC INF", 3: "BIO", 4: "BIO", 5: "MAT", 6: "MAT" },
      5: { 1: "MAT", 2: "MAT", 3: "ERE", 4: "ERE", 5: "LEN CAS", 6: "LEN CAS" },
    },
  },
  {
    id: "703",
    schedule: {
      1: { 1: "SOC", 2: "SOC", 3: "BIO", 4: "BIO", 5: "ERE", 6: "ERE" },
      2: { 1: "LEN CAS", 2: "LEN CAS", 3: "TEC INF", 4: "TEC INF", 5: "MAT", 6: "MAT" },
      3: { 1: "ART", 2: "ART", 3: "MAT", 4: "MAT", 5: "ED. FIS", 6: "ED. FIS" },
      4: { 1: "GEO", 2: "LEN CAS", 3: "LEN CAS", 4: "ING", 5: "SOC", 6: "LEC" },
      5: { 1: "EPP", 2: "EPP", 3: "ING", 4: "ING", 5: "BIO", 6: "BIO" },
    },
  },
  {
    id: "704",
    schedule: {
      1: { 1: "BIO", 2: "BIO", 3: "MAT", 4: "MAT", 5: "TEC INF", 6: "TEC INF" },
      2: { 1: "ART", 2: "ART", 3: "BIO", 4: "BIO", 5: "LEN CAS", 6: "LEN CAS" },
      3: { 1: "EPP", 2: "EPP", 3: "ING", 4: "ING", 5: "GEO", 6: "LEC" },
      4: { 1: "ERE", 2: "ERE", 3: "ING", 4: "SOC", 5: "LEN CAS", 6: "LEN CAS" },
      5: { 1: "SOC", 2: "SOC", 3: "MAT", 4: "MAT", 5: "ED. FIS", 6: "ED. FIS" },
    },
  },
  {
    id: "801",
    schedule: {
      1: { 1: "LEN CAS", 2: "LEN CAS", 3: "MAT", 4: "MAT", 5: "BIO", 6: "BIO" },
      2: { 1: "SOC", 2: "TEC INF", 3: "TEC INF", 4: "ING", 5: "ED. FIS", 6: "ED. FIS" },
      3: { 1: "ERE", 2: "ERE", 3: "LEN CAS", 4: "LEN CAS", 5: "MAT", 6: "MAT" },
      4: { 1: "EPP", 2: "EPP", 3: "GEO", 4: "LEC", 5: "ART", 6: "ART" },
      5: { 1: "BIO", 2: "BIO", 3: "SOC", 4: "SOC", 5: "ING", 6: "ING" },
    },
  },
  {
    id: "802",
    schedule: {
      1: { 1: "EPP", 2: "EPP", 3: "ART", 4: "ART", 5: "LEN CAS", 6: "LEN CAS" },
      2: { 1: "MAT", 2: "MAT", 3: "ERE", 4: "ERE", 5: "TEC INF", 6: "TEC INF" },
      3: { 1: "MAT", 2: "MAT", 3: "BIO", 4: "BIO", 5: "SOC", 6: "LEC" },
      4: { 1: "ING", 2: "ED. FIS", 3: "ED. FIS", 4: "GEO", 5: "BIO", 6: "BIO" },
      5: { 1: "LEN CAS", 2: "LEN CAS", 3: "ING", 4: "ING", 5: "SOC", 6: "SOC" },
    },
  },
  {
    id: "803",
    schedule: {
      1: { 1: "ERE", 2: "ERE", 3: "BIO", 4: "BIO", 5: "GEO", 6: "SOC" },
      2: { 1: "ING", 2: "ART", 3: "ART", 4: "LEC", 5: "MAT", 6: "MAT" },
      3: { 1: "ED. FIS", 2: "ED. FIS", 3: "BIO", 4: "BIO", 5: "EPP", 6: "EPP" },
      4: { 1: "SOC", 2: "SOC", 3: "LEN CAS", 4: "LEN CAS", 5: "ING", 6: "ING" },
      5: { 1: "TEC INF", 2: "TEC INF", 3: "MAT", 4: "MAT", 5: "LEN CAS", 6: "LEN CAS" },
    },
  },
  {
    id: "804",
    schedule: {
      1: { 1: "BIO", 2: "BIO", 3: "TEC INF", 4: "TEC INF", 5: "LEN CAS", 6: "LEN CAS" },
      2: { 1: "BIO", 2: "BIO", 3: "SOC", 4: "GEO", 5: "ED. FIS", 6: "ED. FIS" },
      3: { 1: "SOC", 2: "SOC", 3: "ART", 4: "ART", 5: "LEC", 6: "ING" },
      4: { 1: "ERE", 2: "ERE", 3: "EPP", 4: "EPP", 5: "MAT", 6: "MAT" },
      5: { 1: "ING", 2: "ING", 3: "LEN CAS", 4: "LEN CAS", 5: "MAT", 6: "MAT" },
    },
  },
  {
    id: "901",
    schedule: {
      1: { 1: "LEN CAS", 2: "LEN CAS", 3: "ED. FIS", 4: "ED. FIS", 5: "SOC", 6: "SOC" },
      2: { 1: "MAT", 2: "MAT", 3: "ERE", 4: "ERE", 5: "ART", 6: "LEC" },
      3: { 1: "EPP", 2: "SOC", 3: "TEC INF", 4: "TEC INF", 5: "ING", 6: "ING" },
      4: { 1: "LEN CAS", 2: "LEN CAS", 3: "MAT", 4: "MAT", 5: "BIO", 6: "BIO" },
      5: { 1: "FIS", 2: "FIS", 3: "QUI", 4: "QUI", 5: "ING", 6: "EST" },
    },
  },
  {
    id: "902",
    schedule: {
      1: { 1: "TEC INF", 2: "TEC INF", 3: "EST", 4: "ERE", 5: "ERE", 6: "ART" },
      2: { 1: "ED. FIS", 2: "ED. FIS", 3: "MAT", 4: "MAT", 5: "LEN CAS", 6: "LEN CAS" },
      3: { 1: "MAT", 2: "MAT", 3: "ING", 4: "ING", 5: "SOC", 6: "SOC" },
      4: { 1: "QUI", 2: "QUI", 3: "FIS", 4: "FIS", 5: "SOC", 6: "EPP" },
      5: { 1: "LEN CAS", 2: "LEN CAS", 3: "LEC", 4: "BIO", 5: "BIO", 6: "ING" },
    },
  },
  {
    id: "903",
    schedule: {
      1: { 1: "MAT", 2: "MAT", 3: "SOC", 4: "ING", 5: "ING", 6: "EST" },
      2: { 1: "LEN CAS", 2: "LEN CAS", 3: "LEC", 4: "QUI", 5: "QUI", 6: "ART" },
      3: { 1: "BIO", 2: "BIO", 3: "ERE", 4: "ERE", 5: "ED. FIS", 6: "ED. FIS" },
      4: { 1: "FIS", 2: "FIS", 3: "SOC", 4: "SOC", 5: "LEN CAS", 6: "LEN CAS" },
      5: { 1: "ING", 2: "EPP", 3: "MAT", 4: "MAT", 5: "TEC INF", 6: "TEC INF" },
    },
  },
  {
    id: "1001",
    schedule: {
      1: { 1: "ED. FIS", 2: "ED. FIS", 3: "EcYPo", 4: "EcYPo", 5: "ING", 6: "ING" },
      2: { 1: "EPP", 2: "ING", 3: "MAT", 4: "MAT", 5: "EST", 6: "QUI" },
      3: { 1: "QUI", 2: "QUI", 3: "FIS", 4: "FIS", 5: "FIL", 6: "FIL" },
      4: { 1: "TEC INF", 2: "LEC", 3: "BIO", 4: "LEN CAS", 5: "LEN CAS", 6: "ERE" },
      5: { 1: "MAT", 2: "MAT", 3: "LEN CAS", 4: "LEN CAS", 5: "ART", 6: "FIS" },
    },
  },
  {
    id: "1002",
    schedule: {
      1: { 1: "QUI", 2: "QUI", 3: "MAT", 4: "MAT", 5: "LEN CAS", 6: "LEN CAS" },
      2: { 1: "ART", 2: "EPP", 3: "FIS", 4: "FIS", 5: "LEC", 6: "ERE" },
      3: { 1: "EcYPo", 2: "EcYPo", 3: "QUI", 4: "ING", 5: "LEN CAS", 6: "LEN CAS" },
      4: { 1: "EST", 2: "TEC INF", 3: "MAT", 4: "MAT", 5: "ING", 6: "ING" },
      5: { 1: "FIL", 2: "FIL", 3: "ED. FIS", 4: "ED. FIS", 5: "FIS", 6: "BIO" },
    },
  },
  {
    id: "1003",
    schedule: {
      1: { 1: "EPP", 2: "FIS", 3: "FIS", 4: "ING", 5: "EST", 6: "QUI" },
      2: { 1: "TEC INF", 2: "FIS", 3: "EcYPo", 4: "EcYPo", 5: "MAT", 6: "MAT" },
      3: { 1: "ING", 2: "ING", 3: "LEN CAS", 4: "LEN CAS", 5: "MAT", 6: "MAT" },
      4: { 1: "ERE", 2: "LEN CAS", 3: "LEN CAS", 4: "ART", 5: "ED. FIS", 6: "ED. FIS" },
      5: { 1: "QUI", 2: "QUI", 3: "BIO", 4: "LEC", 5: "FIL", 6: "FIL" },
    },
  },
  {
    id: "1101",
    schedule: {
      1: { 1: "EcYPo", 2: "EcYPo", 3: "LEN CAS", 4: "FIS", 5: "FIS", 6: "ERE" },
      2: { 1: "LEC", 2: "LEN CAS", 3: "LEN CAS", 4: "EPP", 5: "ING", 6: "ING" },
      3: { 1: "FIS", 2: "TEC INF", 3: "MAT", 4: "MAT", 5: "EST", 6: "QUI" },
      4: { 1: "ED. FIS", 2: "ED. FIS", 3: "ART", 4: "BIO", 5: "FIL", 6: "FIL" },
      5: { 1: "ING", 2: "ING", 3: "MAT", 4: "MAT", 5: "QUI", 6: "QUI" },
    },
  },
  {
    id: "1102",
    schedule: {
      1: { 1: "ING", 2: "ING", 3: "QUI", 4: "QUI", 5: "MAT", 6: "MAT" },
      2: { 1: "MAT", 2: "MAT", 3: "ED. FIS", 4: "ED. FIS", 5: "BIO", 6: "LEN CAS" },
      3: { 1: "TEC INF", 2: "ERE", 3: "EST", 4: "QUI", 5: "ART", 6: "FIS" },
      4: { 1: "EcYPo", 2: "EcYPo", 3: "ING", 4: "ING", 5: "FIS", 6: "FIS" },
      5: { 1: "LEN CAS", 2: "LEN CAS", 3: "FIL", 4: "FIL", 5: "EPP", 6: "LEC" },
    },
  },
  {
    id: "1103",
    schedule: {
      1: { 1: "MAT", 2: "MAT", 3: "ERE", 4: "EPP", 5: "EcYPo", 6: "EcYPo" },
      2: { 1: "LEC", 2: "QUI", 3: "ING", 4: "ING", 5: "FIS", 6: "FIS" },
      3: { 1: "LEN CAS", 2: "LEN CAS", 3: "FIL", 4: "FIL", 5: "ING", 6: "ING" },
      4: { 1: "LEN CAS", 2: "BIO", 3: "ED. FIS", 4: "ED. FIS", 5: "QUI", 6: "QUI" },
      5: { 1: "FIS", 2: "EST", 3: "ART", 4: "TEC INF", 5: "MAT", 6: "MAT" },
    },
  },
];
