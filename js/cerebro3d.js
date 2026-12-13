// Cérebro 3D em canvas, sem bibliotecas. Uma malha de pontos e linhas gira sozinha;
// arraste para girar. Cada ponto grande e brilhante é um tema do Mapa neural.

const FIBONACCI = 2.399963; // ângulo áureo

// Ponto da superfície do "cérebro" na direção (lon, lat): elipsoide com dobras e fissura central.
function superficie(lon, lat) {
  const dx = Math.cos(lat) * Math.sin(lon), dy = Math.sin(lat), dz = Math.cos(lat) * Math.cos(lon);
  const dobras = 1 + 0.045 * Math.sin(8 * lon + 2 * lat) * Math.cos(7 * lat) + 0.03 * Math.sin(13 * lat + 3 * lon);
  const x = 0.8 * dx * dobras;
  const z = 1.05 * dz * dobras;
  let y = (dy < 0 ? 0.42 : 0.6) * dy * dobras;
  y *= 1 - 0.3 * Math.max(0, dz - 0.35);          // lobo frontal mais baixo
  if (dy < 0) y -= 0.2 * Math.abs(dx) * Math.abs(dy); // lobo temporal desce nas laterais
  y -= 0.09 * Math.exp(-(dx * dx) / 0.01) * Math.max(0, dy); // fissura entre os hemisférios
  return [x, y, z];
}

function brilho(cor) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${cor},1)`);
  grad.addColorStop(0.25, `rgba(${cor},.55)`);
  grad.addColorStop(1, `rgba(${cor},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

/**
 * @param canvas    elemento <canvas>
 * @param opcoes    { temas: [{id, titulo}], sugeridos: [ids], aoPassar(id), aoEscolher(id) }
 * @returns função para parar a animação
 */
export function iniciarCerebro(canvas, { temas, sugeridos = [], aoPassar = () => {}, aoEscolher = () => {} }) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const reduzMovimento = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // ---------- Geometria (calculada uma vez) ----------
  const N = 640;
  const pontos = [];
  for (let i = 0; i < N; i++) {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / N);
    pontos.push({ p: superficie(i * FIBONACCI, lat), fase: Math.random() * 6.28, brilha: Math.random() < 0.1 });
  }
  // cerebelo: pequeno elipsoide atrás e embaixo
  for (let i = 0; i < 110; i++) {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / 110), lon = i * FIBONACCI;
    const dx = Math.cos(lat) * Math.sin(lon), dy = Math.sin(lat), dz = Math.cos(lat) * Math.cos(lon);
    pontos.push({ p: [0.42 * dx, -0.48 + 0.2 * dy, -0.7 + 0.26 * dz], fase: Math.random() * 6.28, brilha: Math.random() < 0.08 });
  }
  const M = temas.length;
  temas.forEach((tema, i) => {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / M) * 0.85;
    pontos.push({ p: superficie(i * FIBONACCI * 2.1 + 0.6, lat), tema, fase: i });
  });

  const ligacoes = [];
  const vistos = new Set();
  pontos.forEach((a, i) => {
    const vizinhos = pontos
      .map((b, j) => ({ j, d: (a.p[0] - b.p[0]) ** 2 + (a.p[1] - b.p[1]) ** 2 + (a.p[2] - b.p[2]) ** 2 }))
      .filter(v => v.j !== i).sort((x, y) => x.d - y.d).slice(0, a.tema ? 5 : 3);
    vizinhos.forEach(({ j, d }) => {
      const chave = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (d < 0.11 && !vistos.has(chave)) { vistos.add(chave); ligacoes.push([i, j]); }
    });
  });

  const spriteVerde = brilho("120,230,190");
  const spriteOuro = brilho("245,195,100");
  const spriteTema = brilho("170,255,225");

  // ---------- Estado ----------
  let w = 0, h = 0;
  let rotY = 1.15, rotX = -0.15, velY = 0;
  let arrastando = false, moveu = 0, ultimoX = 0, ultimoY = 0;
  let sobre = null; // id do tema sob o ponteiro
  let rafId = 0, visivel = true, parado = false, ultimoQuadro = 0;
  const proj = pontos.map(() => ({ x: 0, y: 0, z: 0 }));

  function tamanho() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function projetar() {
    const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
    const S = Math.min(w / 2.7, h / 1.85);
    pontos.forEach((pt, i) => {
      const [px, py, pz] = pt.p;
      const x = px * cy + pz * sy;
      let z = -px * sy + pz * cy;
      const y = py * cx - z * sx;
      z = py * sx + z * cx;
      const escala = 3.4 / (3.4 - z);
      const o = proj[i];
      o.x = w / 2 + x * escala * S;
      o.y = h / 2 - y * escala * S;
      o.z = z;
      o.t = Math.max(0, Math.min(1, (z + 1.2) / 2.4)); // 0 = ao fundo, 1 = à frente
      o.escala = escala;
    });
  }

  function desenhar(agora) {
    ctx.clearRect(0, 0, w, h);

    // linhas, em 3 faixas de profundidade (menos trocas de estilo)
    for (let faixa = 0; faixa < 3; faixa++) {
      ctx.beginPath();
      ligacoes.forEach(([a, b]) => {
        const t = (proj[a].t + proj[b].t) / 2;
        if (Math.min(2, Math.floor(t * 3)) !== faixa) return;
        ctx.moveTo(proj[a].x, proj[a].y);
        ctx.lineTo(proj[b].x, proj[b].y);
      });
      ctx.strokeStyle = `rgba(110,210,180,${0.07 + faixa * 0.12})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // pontos
    pontos.forEach((pt, i) => {
      if (pt.tema) return;
      const o = proj[i];
      const pulso = reduzMovimento ? 1 : 0.6 + 0.4 * Math.sin(agora * 0.002 + pt.fase);
      if (pt.brilha) {
        const r = (10 + 8 * pulso) * o.escala;
        ctx.globalAlpha = 0.25 + 0.6 * o.t;
        ctx.drawImage(spriteVerde, o.x - r, o.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 0.25 + 0.7 * o.t;
      ctx.fillStyle = "#bff5e2";
      ctx.fillRect(o.x - 1, o.y - 1, 2.2 * o.escala, 2.2 * o.escala);
    });

    // temas
    ctx.textBaseline = "middle";
    pontos.forEach((pt, i) => {
      if (!pt.tema) return;
      const o = proj[i];
      const ativo = sobre === pt.tema.id;
      const sugerido = sugeridos.includes(pt.tema.id);
      const pulso = reduzMovimento ? 1 : 0.8 + 0.2 * Math.sin(agora * 0.003 + pt.fase);
      const r = (24 + (ativo ? 12 : 0)) * o.escala * pulso;
      ctx.globalAlpha = 0.35 + 0.65 * o.t;
      ctx.drawImage(sugerido ? spriteOuro : spriteTema, o.x - r, o.y - r, r * 2, r * 2);
      ctx.beginPath();
      ctx.arc(o.x, o.y, (ativo ? 5 : 3.6) * o.escala, 0, 6.2832);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      if (sugerido || ativo) {
        ctx.beginPath();
        ctx.arc(o.x, o.y, 11 * o.escala, 0, 6.2832);
        ctx.strokeStyle = sugerido ? "#f5c364" : "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      if (o.t > 0.4) {
        ctx.globalAlpha = Math.min(1, o.t * 1.3);
        ctx.font = `${ativo ? 700 : 600} ${Math.round(12.5 * Math.min(1.15, o.escala))}px system-ui, sans-serif`;
        const x = o.x + 14 * o.escala;
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(8,18,15,.85)";
        ctx.strokeText(pt.tema.titulo, x, o.y);
        ctx.fillStyle = "#eaf7f1";
        ctx.fillText(pt.tema.titulo, x, o.y);
      }
    });
    ctx.globalAlpha = 1;
  }

  function quadro(agora) {
    if (parado) return;
    if (!canvas.isConnected) { parar(); return; }
    rafId = requestAnimationFrame(quadro);
    if (!visivel) return;
    const dt = Math.min(48, agora - (ultimoQuadro || agora));
    ultimoQuadro = agora;

    if (!arrastando) {
      rotY += velY;
      velY *= 0.94;
      if (!reduzMovimento && sobre === null && Math.abs(velY) < 0.0025) rotY += 0.00028 * dt; // giro automático
    }
    projetar();
    desenhar(agora);
  }

  // ---------- Interação ----------
  function temaPerto(x, y) {
    let melhor = null;
    let menor = 30 * 30;
    pontos.forEach((pt, i) => {
      if (!pt.tema || proj[i].t < 0.3) return;
      const d = (proj[i].x - x) ** 2 + (proj[i].y - y) ** 2;
      if (d < menor) { menor = d; melhor = pt.tema.id; }
    });
    return melhor;
  }

  const posicao = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

  canvas.addEventListener("pointerdown", e => {
    arrastando = true; moveu = 0; velY = 0;
    [ultimoX, ultimoY] = [e.clientX, e.clientY];
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener("pointermove", e => {
    if (arrastando) {
      const dx = e.clientX - ultimoX, dy = e.clientY - ultimoY;
      moveu += Math.abs(dx) + Math.abs(dy);
      rotY += dx * 0.008; velY = dx * 0.0016;
      rotX = Math.max(-0.7, Math.min(0.7, rotX + dy * 0.005));
      [ultimoX, ultimoY] = [e.clientX, e.clientY];
      canvas.style.cursor = "grabbing";
      return;
    }
    const [x, y] = posicao(e);
    const id = temaPerto(x, y);
    if (id !== sobre) { sobre = id; if (id) aoPassar(id); }
    canvas.style.cursor = id ? "pointer" : "grab";
  });

  canvas.addEventListener("pointerup", e => {
    arrastando = false;
    if (moveu < 8) { // toque/clique sem arrastar
      const [x, y] = posicao(e);
      const id = temaPerto(x, y);
      if (id) {
        if (id === sobre) aoEscolher(id); // já estava em prévia: abre
        else { sobre = id; aoPassar(id); } // 1º toque: mostra a prévia
      }
    }
    canvas.style.cursor = sobre ? "pointer" : "grab";
  });

  canvas.addEventListener("pointercancel", () => { arrastando = false; });
  canvas.addEventListener("pointerleave", () => { if (!arrastando) sobre = null; });

  // ---------- Ciclo de vida ----------
  const observador = new ResizeObserver(tamanho);
  observador.observe(canvas);
  const visibilidade = new IntersectionObserver(([entrada]) => { visivel = entrada.isIntersecting; });
  visibilidade.observe(canvas);
  tamanho();
  canvas.style.cursor = "grab";
  rafId = requestAnimationFrame(quadro);

  function parar() {
    parado = true;
    cancelAnimationFrame(rafId);
    observador.disconnect();
    visibilidade.disconnect();
  }
  return parar;
}
