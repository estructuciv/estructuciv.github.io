// ============================================================
//  CONFIGURACIÓN DE LA PÁGINA — EstructuCiv
//  Para cambiar el WhatsApp o agregar recursos, edita SOLO este archivo.
// ============================================================

// Número de WhatsApp con código de país, sin "+", sin espacios. Ej.: "59171234567"
const WHATSAPP = "591XXXXXXXX";

const REDES = {
  youtube: "https://www.youtube.com/@estructucivil",
  tiktok: "https://www.tiktok.com/@estructucivil",
};

// Recursos para descargar (el más nuevo primero).
// El archivo y su imagen van en la misma carpeta que index.html.
const RECURSOS = [
  {
    titulo: "Diseño de viga a flexión (Excel VBA)",
    descripcion:
      "Escribe la luz, las cargas y la sección: calcula Mu, el acero requerido y mínimo, " +
      "elige las varillas NB 732 que entran en una capa y verifica φMn ≥ Mu y εt ≥ 0,0051. " +
      "Dibuja la sección y los diagramas de momento y cortante.",
    etiquetas: ["Excel VBA", "ACI 318-19", "Concreto armado"],
    imagen: "recurso_viga.jpg",
    archivo: "Diseno_Viga_EstructuCiv.xlsm",
    tamano: "48 KB",
    macros: true,
    fecha: "2026-11-29",
  },
];
