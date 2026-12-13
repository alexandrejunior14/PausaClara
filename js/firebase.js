// Leitura dos temas no Firestore. O Firebase é carregado "sob demanda": se a internet
// cair, o site continua funcionando com os temas locais (data/temas.js).

const COLECAO = "mapa_neural";
const CAMPOS_EXTRA = ["aprofundamento", "glossario", "filmes", "citacoes", "referencias", "relacionados"];
const URL_APP = "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
const URL_FIRESTORE = "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// A apiKey do Firebase pode ficar pública. O que protege os dados são as
// REGRAS do Firestore (veja firestore.rules).
const firebaseConfig = {
  apiKey: "AIzaSyAauf_TFAdEUWR4dWgAt9RMGtLjwqMlgNU",
  authDomain: "pausa-clara.firebaseapp.com",
  projectId: "pausa-clara",
  storageBucket: "pausa-clara.firebasestorage.app",
  messagingSenderId: "466415473254",
  appId: "1:466415473254:web:9bf464713e1a908ad193a7",
  measurementId: "G-4NFXRTM56L"
};

let promessa = null;

function conectar() {
  if (!promessa) {
    promessa = (async () => {
      const [appMod, fsMod] = await Promise.all([import(URL_APP), import(URL_FIRESTORE)]);
      const app = appMod.initializeApp(firebaseConfig);
      return { db: fsMod.getFirestore(app), fs: fsMod };
    })().catch(erro => {
      console.warn("Firebase indisponível; usando base local.", erro);
      return null;
    });
  }
  return promessa;
}

// Combina os temas locais com os documentos do Firestore (Map id -> dados).
// Sempre devolve todos os temas locais: um tema ausente no banco usa a versão local,
// um campo ausente ou vazio usa o valor local, e documentos com id desconhecido são ignorados.
// Devolve null quando nenhum documento corresponde a um tema local.
export function combinarTemas(padrao, remotos) {
  if (!padrao.some(base => remotos.has(base.id))) return null;
  return padrao.map(base => {
    const dado = remotos.get(base.id);
    if (!dado) return base;
    const lista = campo => (Array.isArray(dado[campo]) && dado[campo].length ? dado[campo] : base[campo]);
    return {
      id: base.id,
      ordem: typeof dado.ordem === "number" ? dado.ordem : base.ordem,
      categoria: String(dado.categoria || base.categoria),
      titulo: String(dado.titulo || base.titulo),
      resumo: String(dado.resumo || base.resumo),
      secoesEstudo: lista("secoesEstudo"),
      estudiosos: lista("estudiosos"),
      livros: lista("livros"),
      frases: lista("frases"),
      ...Object.fromEntries(CAMPOS_EXTRA.map(c => [c, lista(c)]))
    };
  }).sort((a, b) => a.ordem - b.ordem);
}

// Devolve a lista de temas do Firestore, ou null quando deve-se usar a base local
// (sem internet, banco vazio ou erro de leitura).
export async function carregarTemasRemotos(padrao) {
  const conexao = await conectar();
  if (!conexao) return null;
  const { db, fs } = conexao;
  try {
    const snap = await fs.getDocs(fs.collection(db, COLECAO));
    if (!snap || snap.empty) return null;
    return combinarTemas(padrao, new Map(snap.docs.map(d => [d.id, d.data() || {}])));
  } catch (erro) {
    console.warn("Falha ao ler o Firestore.", erro);
    return null;
  }
}
