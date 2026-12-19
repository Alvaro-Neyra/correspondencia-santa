import {
  FieldValue,
  Firestore,
  type Timestamp,
} from "@google-cloud/firestore";
import {
  COLECCION_CARTAS_FIRESTORE,
  MAXIMO_CARTAS_RECIENTES,
} from "@/lib/constantes";
import type { CartaReciente, DatosCarta } from "@/types/carta";

interface AlmacenGlobalFirestore {
  __correspondenciaSantaFirestore?: Firestore;
}

interface DocumentoCartaFirestore {
  nombre?: unknown;
  ciudad?: unknown;
  respuesta?: unknown;
  createdAt?: Timestamp | Date | string;
  nivel_espiritu_navideno?: unknown;
}

function obtenerClienteFirestore(): Firestore {
  const ambitoGlobal = globalThis as unknown as AlmacenGlobalFirestore;
  if (!ambitoGlobal.__correspondenciaSantaFirestore) {
    const proyecto = process.env.GOOGLE_CLOUD_PROJECT?.trim();
    ambitoGlobal.__correspondenciaSantaFirestore = new Firestore(
      proyecto ? { projectId: proyecto } : {}
    );
  }
  return ambitoGlobal.__correspondenciaSantaFirestore;
}

function formatearCreatedAt(valor: DocumentoCartaFirestore["createdAt"]): string {
  if (valor && typeof valor === "object" && "toDate" in valor && typeof valor.toDate === "function") {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string" && valor.trim()) {
    return valor;
  }
  return new Date().toISOString();
}

/**
 * Guarda una carta en la colección "cartas" de Firestore usando ADC y timestamp del servidor.
 * Si falla la escritura, registra el error y devuelve null sin interrumpir la respuesta al usuario.
 */
export async function guardarCartaEnFirestore(
  datos: DatosCarta,
  respuesta: string,
  nivelEspirituNavideno: number
): Promise<string | null> {
  try {
    const db = obtenerClienteFirestore();
    const referencia = await db.collection(COLECCION_CARTAS_FIRESTORE).add({
      nombre: datos.nombre,
      ciudad: datos.ciudad,
      carta: datos.carta,
      respuesta,
      nivel_espiritu_navideno: nivelEspirituNavideno,
      createdAt: FieldValue.serverTimestamp(),
    });
    return referencia.id;
  } catch (error) {
    console.error("Error al guardar la carta en Firestore:", error);
    return null;
  }
}

/**
 * Consulta las 20 cartas más recientes ordenadas por createdAt descendente.
 * Devuelve únicamente id, nombre, ciudad, respuesta y createdAt.
 */
export async function obtenerCartasRecientesFirestore(): Promise<CartaReciente[]> {
  const db = obtenerClienteFirestore();
  const snapshot = await db
    .collection(COLECCION_CARTAS_FIRESTORE)
    .orderBy("createdAt", "desc")
    .limit(MAXIMO_CARTAS_RECIENTES)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data() as DocumentoCartaFirestore;
    const nivelEspiritu =
      typeof data.nivel_espiritu_navideno === "number"
        ? data.nivel_espiritu_navideno
        : undefined;

    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt: formatearCreatedAt(data.createdAt),
      ...(nivelEspiritu !== undefined
        ? { nivel_espiritu_navideno: nivelEspiritu }
        : {}),
    };
  });
}
