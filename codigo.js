// Lista das 6 máquinas da fábrica
const maquinas = [
  {
    codigo: "R-01",
    nome: "Robô Solda Ponto KUKA KR-210",
    setor: "Solda Ponto",
    estado: "falha",
    statusTexto: "• FALHA",
    descricao: "Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático acionado.",
    temp: "94°C",
    oee: "61.5%",
    vibracao: "4.2",
    corrente: "48.5 A",
    ciclos: "142.890",
    modelo: "KUKA Robotics KR 210 R2700",
    subtitulo: "Célula principal de ponteamento estrutural do chassi — Linha Automotiva A."
  },
  {
    codigo: "R-02",
    nome: "Robô Solda MIG ABB IRB-2600",
    setor: "Solda MIG",
    estado: "atencao",
    statusTexto: "• ATENÇÃO",
    descricao: "Oscilação na vazão do gás de proteção e proximidade do limite térmico (76°C).",
    temp: "76°C",
    oee: "83%",
    vibracao: "3.1",
    corrente: "36.2 A",
    ciclos: "98.410",
    modelo: "ABB IRB 2600ID-15/1.85",
    subtitulo: "Célula de soldagem contínua MIG/MAG — Subconjunto Suspensão."
  },
  {
    codigo: "P-04",
    nome: "Prensa Hidráulica Schuler 800T",
    setor: "Estamparia",
    estado: "falha",
    statusTexto: "• FALHA",
    descricao: "Queda abrupta de pressão no circuito hidráulico secundário e vibração elevada.",
    temp: "88°C",
    oee: "54%",
    vibracao: "6.8",
    corrente: "112.0 A",
    ciclos: "310.500",
    modelo: "Schuler SMG 800 Ton",
    subtitulo: "Linha de estampagem pesada — Estamparia Setor Norte."
  },
  {
    codigo: "R-05",
    nome: "Robô Solda Ponto FANUC R-2000iC",
    setor: "Solda Ponto",
    estado: "ok",
    statusTexto: "• OK",
    descricao: "Operando dentro dos parâmetros ideais.",
    temp: "58°C",
    oee: "94.8%",
    vibracao: "1.4",
    corrente: "41.0 A",
    ciclos: "65.120",
    modelo: "FANUC R-2000iC/210F",
    subtitulo: "Célula auxiliar de ponteamento — Linha Automotiva B."
  },
  {
    codigo: "PT-02",
    nome: "Cabine Pintura Eletrostática Dürr",
    setor: "Pintura",
    estado: "ok",
    statusTexto: "• OK",
    descricao: "Pressão positiva de cabine e exaustão estabilizadas.",
    temp: "26°C",
    oee: "91.5%",
    vibracao: "0.9",
    corrente: "29.4 A",
    ciclos: "44.200",
    modelo: "Dürr EcoRP E043i",
    subtitulo: "Cabine automatizada de pintura base e verniz — Setor Pintura."
  },
  {
    codigo: "R-08",
    nome: "Robô Solda MIG Yaskawa Motoman",
    setor: "Solda MIG",
    estado: "atencao",
    statusTexto: "• ATENÇÃO",
    descricao: "Contador atingiu 90.6% da vida útil preventiva do redutor do eixo 3.",
    temp: "71°C",
    oee: "85.4%",
    vibracao: "2.7",
    corrente: "34.8 A",
    ciclos: "135.900",
    modelo: "Yaskawa Motoman AR2010",
    subtitulo: "Célula de solda robotizada — Longarinas."
  }
];

let estadoSelecionado = "todos";
let totalOS = 1;

// Troca entre as 4 telas no menu superior
function abrirTela(numero) {
  const telas = document.querySelectorAll(".tela");
  const abas = document.querySelectorAll(".aba");

  telas.forEach(t => t.classList.remove("ativa"));
  abas.forEach(a => a.classList.remove("ativo"));

  document.getElementById("tela-" + numero).classList.add("ativa");
  abas[numero].classList.add("ativo");
}

// Troca entre Modo Técnico e Modo Engenheiro
function mudarModo(tipo) {
  const btnTec = document.getElementById("btn-tecnico");
  const btnEng = document.getElementById("btn-engenheiro");

  if (tipo === "tecnico") {
    btnTec.classList.add("ativo");
    btnEng.classList.remove("ativo");
    document.getElementById("icone-modo").innerText = "🔧";
    document.getElementById("titulo-modo").innerText = "Visão: Técnico de Manutenção (Tablet Chão de Fábrica)";
    document.getElementById("desc-modo").innerText = "Controles ampliados para toque (touch-friendly), alertas críticos em destaque e acesso direto à Ordem de Serviço.";
  } else {
    btnEng.classList.add("ativo");
    btnTec.classList.remove("ativo");
    document.getElementById("icone-modo").innerText = "📈";
    document.getElementById("titulo-modo").innerText = "Visão: Engenheiro de Produção (Gestão & OEE)";
    document.getElementById("desc-modo").innerText = "Foco em indicadores de eficiência global (OEE), análise preditiva e planejamento de paradas.";
  }
}

// Desenha os cards das máquinas na Tela 1
function mostrarMaquinas() {
  const container = document.getElementById("lista-maquinas");
  const textoBusca = document.getElementById("busca").value.toLowerCase();
  const setorBusca = document.getElementById("filtro-setor").value;

  container.innerHTML = "";

  maquinas.forEach(m => {
    const bateTexto = m.nome.toLowerCase().includes(textoBusca) || m.codigo.toLowerCase().includes(textoBusca) || m.setor.toLowerCase().includes(textoBusca);
    const bateSetor = setorBusca === "todos" || m.setor === setorBusca;
    const bateEstado = estadoSelecionado === "todos" || m.estado === estadoSelecionado;

    if (bateTexto && bateSetor && bateEstado) {
      let corTag = "verde";
      let corBotao = "btn-azul";

      if (m.estado === "falha") {
        corTag = "vermelho";
        corBotao = "btn-vermelho";
      } else if (m.estado === "atencao") {
        corTag = "amarelo";
      }

      container.innerHTML += `
        <div class="maquina-card ${m.estado}">
          <div>
            <div class="maquina-topo">
              <span class="codigo">${m.codigo}</span>
              <span class="status-tag ${corTag}">${m.statusTexto}</span>
            </div>
            <h3>${m.nome}</h3>
            <small>Setor: ${m.setor}</small>
            <p class="descricao">${m.descricao}</p>
          </div>

          <div>
            <div class="dados">
              <div><small>TEMP.</small><b>${m.temp}</b></div>
              <div><small>OEE</small><b>${m.oee}</b></div>
              <div><small>VIBRAÇÃO</small><b>${m.vibracao}</b></div>
            </div>
            <div class="maquina-botoes">
              <button class="btn-branco" onclick="verDetalhes('${m.codigo}')">👁️ Detalhes</button>
              <button class="${corBotao}" onclick="irParaOS('${m.codigo}')">🔧 Abrir OS</button>
            </div>
          </div>
        </div>
      `;
    }
  });
}

function filtrarMaquinas() {
  mostrarMaquinas();
}

function mudarEstado(novoEstado, botao) {
  estadoSelecionado = novoEstado;
  document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("ativo"));
  botao.classList.add("ativo");
  mostrarMaquinas();
}

function limparFiltros() {
  document.getElementById("busca").value = "";
  document.getElementById("filtro-setor").value = "todos";
  estadoSelecionado = "todos";
  document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("ativo"));
  document.querySelector(".filtro-btn").classList.add("ativo");
  mostrarMaquinas();
}

// Vai para a Tela 2 já com o robô escolhido
function verDetalhes(codigo) {
  document.getElementById("select-ativo").value = codigo;
  carregarDetalhe(codigo);
  abrirTela(1);
}

function carregarDetalhe(codigo) {
  const m = maquinas.find(item => item.codigo === codigo);
  if (!m) return;

  document.getElementById("det-codigo").innerText = m.codigo;
  document.getElementById("det-nome").innerText = m.nome;
  document.getElementById("det-setor").innerText = "Setor: " + m.setor;
  document.getElementById("det-sub").innerText = m.subtitulo;
  document.getElementById("det-temp").innerText = m.temp;
  document.getElementById("det-corrente").innerText = m.corrente;
  document.getElementById("det-ciclos").innerText = m.ciclos;
  document.getElementById("det-vibracao").innerText = m.vibracao + " mm/s";
  document.getElementById("det-modelo").innerText = m.modelo;

  const tagStatus = document.getElementById("det-status");
  tagStatus.innerText = m.statusTexto.replace("• ", "");
  tagStatus.className = "status-tag " + (m.estado === "falha" ? "vermelho" : m.estado === "atencao" ? "amarelo" : "verde");
}

// Vai para a Tela 3 já selecionando o robô no formulário de OS
function irParaOS(codigo) {
  const m = maquinas.find(item => item.codigo === codigo);
  if (m) {
    document.getElementById("os-equipamento").value = `[${m.codigo}] ${m.nome}`;
  }
  abrirTela(2);
}

// Funções da Tela 3 (Ordem de Serviço)
function emitirOS(event) {
  event.preventDefault();

  const equip = document.getElementById("os-equipamento").value;
  const prio = document.getElementById("os-prioridade").value;
  const solic = document.getElementById("os-solicitante").value;
  const desc = document.getElementById("os-descricao").value;

  const numeroOS = "OS-2026-" + Math.floor(890 + Math.random() * 100);
  const lista = document.getElementById("lista-os");

  lista.innerHTML = `
    <div class="card-os">
      <div class="os-topo">
        <span class="codigo">${numeroOS}</span>
        <span class="tag-vermelha-clara">${prio}</span>
      </div>
      <h4>${equip}</h4>
      <p>${desc}</p>
      <div class="os-rodape">
        <small>Solicitante: ${solic}</small>
        <small>Agora mesmo</small>
      </div>
    </div>
  ` + lista.innerHTML;

  totalOS++;
  document.getElementById("contador-os-aba").innerText = totalOS;
  document.getElementById("total-os-texto").innerText = totalOS + " ativa(s)";

  limparFormOS();
  alert("Ordem de Serviço " + numeroOS + " emitida com sucesso!");
}

function salvarRascunho() {
  const dados = {
    equip: document.getElementById("os-equipamento").value,
    prio: document.getElementById("os-prioridade").value,
    solic: document.getElementById("os-solicitante").value,
    email: document.getElementById("os-email").value,
    tel: document.getElementById("os-telefone").value,
    desc: document.getElementById("os-descricao").value
  };
  localStorage.setItem("rascunho_os", JSON.stringify(dados));
  alert("Rascunho salvo no navegador!");
}

function limparFormOS() {
  document.getElementById("form-os").reset();
}

// Função da Tela 4 (Mural de Comunicados)
function publicarComunicado(event) {
  event.preventDefault();

  const titulo = document.getElementById("com-titulo").value;
  const categoria = document.getElementById("com-categoria").value;
  const autor = document.getElementById("com-autor").value;
  const texto = document.getElementById("com-texto").value;

  const lista = document.getElementById("lista-comunicados");

  lista.innerHTML = `
    <div class="box-branco card-mural">
      <div class="mural-topo">
        <span class="tag-azul">${categoria}</span>
        <small>Agora mesmo</small>
      </div>
      <h3>${titulo}</h3>
      <p>${texto}</p>
      <small class="autor">👤 Publicado por: <b>${autor}</b></small>
    </div>
  ` + lista.innerHTML;

  event.target.reset();
}

// Inicia a tela mostrando as máquinas
mostrarMaquinas();