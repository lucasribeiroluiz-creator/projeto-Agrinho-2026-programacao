const cropOptions = {
  soja: { name: "Soja", icon: "🌱" },
  milho: { name: "Milho", icon: "🌽" },
  graos: { name: "Grãos em geral", icon: "🚜" }
};

const initialStats = {
  agua: 55,
  solo: 55,
  producao: 55,
  lucro: 55,
  sustentabilidade: 55
};

const indicatorInfo = {
  agua: { label: "Água", icon: "💧" },
  solo: { label: "Solo", icon: "🌱" },
  producao: { label: "Produção", icon: "🌾" },
  lucro: { label: "Lucro", icon: "💰" },
  sustentabilidade: { label: "Sustentabilidade", icon: "♻️" }
};

const destinationLayout = [
  { x: 18, y: 28 },
  { x: 50, y: 17 },
  { x: 82, y: 28 }
];

const phases = [
  {
    title: "Como aumentar a produção?",
    scenario: "A demanda por grãos aumentou. Você precisa produzir mais sem comprometer a nascente e a área de preservação.",
    learning: "Produzir mais não significa apenas abrir novas áreas. Manejo eficiente pode aumentar produtividade sem destruir recursos naturais.",
    choices: [
      {
        label: "Desmatar até perto da nascente",
        description: "Aumenta área plantada rapidamente, mas prejudica a água e a sustentabilidade.",
        feedback: "Essa escolha aumenta a produção no curto prazo, mas prejudica a água e a sustentabilidade. A nascente protegida é parte da segurança produtiva.",
        effects: { agua: -18, solo: -10, producao: 8, lucro: 5, sustentabilidade: -22 }
      },
      {
        label: "Irrigação eficiente e manejo adequado",
        description: "Melhora a produtividade na mesma área com planejamento e tecnologia.",
        feedback: "Boa decisão! Produzir mais na mesma área reduz pressão sobre o ambiente e melhora a produtividade.",
        effects: { agua: 8, solo: 10, producao: 12, lucro: -4, sustentabilidade: 15 }
      },
      {
        label: "Plantar mais apertado sem orientação",
        description: "Parece simples, mas pode gerar competição entre plantas e queda na produção.",
        feedback: "Sem planejamento, a lavoura pode produzir menos. No campo, achismo custa caro.",
        effects: { agua: -6, solo: -8, producao: -5, lucro: -6, sustentabilidade: -8 }
      }
    ]
  },
  {
    title: "O solo está pronto?",
    scenario: "Antes do plantio, você precisa avaliar a fertilidade do solo e decidir como usar fertilizantes.",
    learning: "Análise de solo evita desperdício, melhora a aplicação de corretivos e ajuda a reduzir prejuízos.",
    choices: [
      {
        label: "Fazer análise de solo",
        description: "Você decide com base em dados e orientação técnica.",
        feedback: "Excelente! A análise evita aplicação desnecessária e ajuda a lavoura a expressar seu potencial produtivo.",
        effects: { agua: 2, solo: 14, producao: 10, lucro: -4, sustentabilidade: 10 }
      },
      {
        label: "Aplicar fertilizante no olho",
        description: "Você tenta economizar tempo, mas pode desperdiçar dinheiro e insumos.",
        feedback: "Aplicar sem análise pode desequilibrar o solo. O campo gosta de ciência, não de chute com bota.",
        effects: { agua: -5, solo: -8, producao: 3, lucro: -8, sustentabilidade: -9 }
      },
      {
        label: "Não corrigir o solo",
        description: "Você reduz custo agora, mas pode perder produtividade depois.",
        feedback: "Economia inicial nem sempre vira lucro. Solo mal cuidado cobra a conta na produtividade.",
        effects: { agua: 0, solo: -10, producao: -12, lucro: -10, sustentabilidade: -5 }
      }
    ]
  },
  {
    title: "Quando plantar?",
    scenario: "A janela de plantio chegou, mas a previsão do tempo está instável.",
    learning: "Previsão do tempo, umidade do solo e calendário agrícola ajudam o produtor a reduzir riscos.",
    choices: [
      {
        label: "Plantar sem olhar previsão",
        description: "Você ganha tempo, mas aumenta o risco de falha por chuva ou seca.",
        feedback: "Plantar sem avaliar o clima aumenta o risco de prejuízo. A pressa é inimiga da lavoura.",
        effects: { agua: -5, solo: -5, producao: -10, lucro: -8, sustentabilidade: -5 }
      },
      {
        label: "Consultar previsão e umidade do solo",
        description: "Você toma decisão com dados e reduz risco.",
        feedback: "Boa escolha! Planejamento climático protege o investimento e melhora a chance de boa safra.",
        effects: { agua: 5, solo: 5, producao: 10, lucro: 5, sustentabilidade: 8 }
      },
      {
        label: "Esperar demais",
        description: "Você evita risco imediato, mas pode perder a janela ideal.",
        feedback: "Esperar demais também prejudica. No agro, decisão boa precisa de informação e tempo certo.",
        effects: { agua: 0, solo: 0, producao: -8, lucro: -10, sustentabilidade: -2 }
      }
    ]
  },
  {
    title: "A chuva falhou",
    scenario: "A lavoura começou bem, mas a chuva não veio. As plantas estão sofrendo estresse hídrico.",
    learning: "O desafio não é apenas usar água, mas usar com eficiência, no momento certo e com planejamento.",
    choices: [
      {
        label: "Irrigar no horário mais quente",
        description: "Você tenta resolver rápido, mas perde muita água por evaporação.",
        feedback: "Irrigar de qualquer jeito desperdiça água e dinheiro. Água precisa entrar na estratégia, não no desespero.",
        effects: { agua: -16, solo: -2, producao: 2, lucro: -8, sustentabilidade: -10 }
      },
      {
        label: "Monitorar umidade e irrigar bem",
        description: "Você usa a água com mais eficiência.",
        feedback: "Ótima decisão! A irrigação eficiente protege a produção e evita desperdício.",
        effects: { agua: 9, solo: 3, producao: 9, lucro: -4, sustentabilidade: 10 }
      },
      {
        label: "Esperar a chuva voltar",
        description: "Você não gasta agora, mas a lavoura pode perder potencial.",
        feedback: "Esperar sem plano pode custar caro. O produtor lida com incertezas o tempo todo.",
        effects: { agua: 0, solo: -3, producao: -12, lucro: -10, sustentabilidade: -4 }
      }
    ]
  },
  {
    title: "Erva daninha na lavoura",
    scenario: "A área apresenta buva e capim-amargoso competindo por água, luz e nutrientes.",
    learning: "Erva daninha não é inseto-praga. Ela compete com a cultura e exige manejo específico.",
    choices: [
      {
        label: "Monitorar e fazer manejo correto",
        description: "Você usa estratégia integrada e evita que o problema se espalhe.",
        feedback: "Boa! Manejar ervas daninhas exige atenção. Resolver cedo evita prejuízo maior.",
        effects: { agua: 1, solo: 6, producao: 8, lucro: -3, sustentabilidade: 9 }
      },
      {
        label: "Aplicar herbicida sem critério",
        description: "Você tenta resolver rápido, mas pode gerar impacto e desperdício.",
        feedback: "Uso sem critério pode prejudicar solo, água e aumentar custos. Herbicida precisa de técnica.",
        effects: { agua: -8, solo: -7, producao: 2, lucro: -6, sustentabilidade: -12 }
      },
      {
        label: "Ignorar a erva daninha",
        description: "Você deixa o problema crescer e competir com a lavoura.",
        feedback: "Ignorar pode reduzir muito a produtividade. Erva daninha não manda aviso antes de tomar conta.",
        effects: { agua: 0, solo: -5, producao: -14, lucro: -12, sustentabilidade: -4 }
      }
    ]
  },
  {
    title: "Inseto-praga apareceu",
    scenario: "Durante o monitoramento, aparecem sinais de lagarta-do-cartucho, pulgões ou outro inseto-praga.",
    learning: "Inseto-praga exige manejo integrado, monitoramento e decisão conforme o nível de dano.",
    choices: [
      {
        label: "Usar manejo integrado de pragas",
        description: "Você monitora e escolhe o controle adequado.",
        feedback: "Excelente! O manejo integrado reduz aplicação desnecessária e protege a produção.",
        effects: { agua: 2, solo: 2, producao: 10, lucro: 2, sustentabilidade: 12 }
      },
      {
        label: "Pulverizar tudo sem monitorar",
        description: "Você tenta eliminar o problema rápido, mas pode gastar mais e causar desequilíbrio.",
        feedback: "Pulverizar sem monitoramento pode ser desperdício. Às vezes o medo da praga vira prejuízo.",
        effects: { agua: -8, solo: -4, producao: 4, lucro: -8, sustentabilidade: -10 }
      },
      {
        label: "Não agir",
        description: "Você evita custo agora, mas a perda pode ser grande.",
        feedback: "A praga pode reduzir muito a produção. Deixar para depois pode virar 'depois eu choro'.",
        effects: { agua: 0, solo: 0, producao: -16, lucro: -13, sustentabilidade: -5 }
      }
    ]
  },
  {
    title: "Pode pulverizar hoje?",
    scenario: "A previsão indica vento forte e possibilidade de chuva. Você precisa decidir se pulveriza agora.",
    learning: "Vento e chuva interferem na pulverização. Aplicar em condição inadequada causa deriva e desperdício.",
    choices: [
      {
        label: "Pulverizar com vento forte",
        description: "Você tenta não perder tempo, mas o produto pode se espalhar.",
        feedback: "Decisão arriscada! O vento pode causar deriva e perda de material.",
        effects: { agua: -12, solo: -5, producao: 0, lucro: -12, sustentabilidade: -16 }
      },
      {
        label: "Esperar condições adequadas",
        description: "Você respeita vento, umidade, temperatura e possibilidade de chuva.",
        feedback: "Muito bom! Essa decisão evita desperdício e melhora a eficiência da aplicação.",
        effects: { agua: 5, solo: 2, producao: 8, lucro: 3, sustentabilidade: 10 }
      },
      {
        label: "Aumentar a dose",
        description: "Você tenta compensar o vento usando mais produto.",
        feedback: "Aumentar dose não resolve vento. Só aumenta custo, risco e impacto.",
        effects: { agua: -16, solo: -8, producao: -2, lucro: -12, sustentabilidade: -20 }
      }
    ]
  },
  {
    title: "Erosão depois da chuva",
    scenario: "Depois de uma chuva intensa, partes da área apresentam erosão e perda de solo.",
    learning: "Solo é patrimônio produtivo. Cobertura, plantio direto e práticas conservacionistas mantêm a produtividade.",
    choices: [
      {
        label: "Manter solo coberto",
        description: "Você protege o solo contra a chuva e reduz erosão.",
        feedback: "Ótima escolha! Solo protegido segura mais água, reduz erosão e sustenta a produtividade.",
        effects: { agua: 7, solo: 16, producao: 7, lucro: 2, sustentabilidade: 13 }
      },
      {
        label: "Continuar com solo exposto",
        description: "Você evita trabalho agora, mas o solo perde qualidade.",
        feedback: "Solo exposto é risco alto. A chuva leva embora nutrientes, estrutura e dinheiro.",
        effects: { agua: -9, solo: -18, producao: -7, lucro: -8, sustentabilidade: -12 }
      },
      {
        label: "Corrigir sem orientação",
        description: "Você tenta resolver rápido, mas pode gastar mal.",
        feedback: "Sem orientação, a correção pode virar gasto sem resultado. Manejo de solo precisa de planejamento.",
        effects: { agua: -3, solo: -6, producao: -2, lucro: -5, sustentabilidade: -5 }
      }
    ]
  },
  {
    title: "Hora da colheita",
    scenario: "A lavoura está pronta, mas o clima está instável. É preciso colher e armazenar bem.",
    learning: "Colheita exige estratégia. Umidade, máquina, logística e armazenamento interferem no resultado.",
    choices: [
      {
        label: "Colher no ponto ideal",
        description: "Você reduz perdas e protege a qualidade dos grãos.",
        feedback: "Excelente! Boa colheita depende de organização e janela correta.",
        effects: { agua: 0, solo: 0, producao: 13, lucro: 12, sustentabilidade: 5 }
      },
      {
        label: "Atrasar a colheita",
        description: "Você espera demais e pode perder qualidade ou quantidade.",
        feedback: "Atrasar pode gerar perdas. A lavoura não fica pausada esperando o produtor terminar o café.",
        effects: { agua: 0, solo: 0, producao: -12, lucro: -12, sustentabilidade: -5 }
      },
      {
        label: "Armazenar sem planejamento",
        description: "Você colhe, mas parte da produção perde qualidade.",
        feedback: "Colher mal pode jogar fora meses de trabalho. Armazenamento também faz parte da produção.",
        effects: { agua: 0, solo: 0, producao: -8, lucro: -10, sustentabilidade: -4 }
      }
    ]
  },
  {
    title: "Como vender a produção?",
    scenario: "A safra foi colhida. Agora é preciso vender, organizar transporte e evitar perdas.",
    learning: "Commodities dependem de mercado, logística, custo de produção e planejamento.",
    choices: [
      {
        label: "Planejar venda e logística",
        description: "Você negocia melhor e evita perdas no fim da cadeia.",
        feedback: "Muito bom! Comercialização bem planejada aumenta o lucro e reduz desperdícios.",
        effects: { agua: 2, solo: 2, producao: 4, lucro: 12, sustentabilidade: 10 }
      },
      {
        label: "Vender rápido sem calcular margem",
        description: "Você recebe logo, mas pode vender abaixo do melhor retorno.",
        feedback: "Vender rápido pode aliviar, mas sem conta o lucro pode sumir.",
        effects: { agua: 0, solo: 0, producao: 2, lucro: 2, sustentabilidade: -4 }
      },
      {
        label: "Perder por má logística",
        description: "A falta de organização gera perda de grãos e prejuízo.",
        feedback: "Má logística derruba o resultado final. Depois de tanto trabalho, perder na saída é de fazer o trator chorar.",
        effects: { agua: -2, solo: 0, producao: -10, lucro: -12, sustentabilidade: -5 }
      }
    ]
  }
];

let selectedCrop = null;
let stats = { ...initialStats };
let currentPhase = 0;
let history = [];
let choiceLocked = false;
let playerPosition = { x: 50, y: 86 };

const screens = document.querySelectorAll(".screen");
const player = document.getElementById("player");

function showScreen(id) {
  screens.forEach(function(screen) {
    screen.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (target) {
    target.classList.add("active");
  }

  window.scrollTo(0, 0);

  if (id === "screen-game") {
    setTimeout(function() {
      document.getElementById("game-map").focus();
    }, 200);
  }
}

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function getAverageScore() {
  const total = stats.agua + stats.solo + stats.producao + stats.lucro + stats.sustentabilidade;
  return Math.round(total / 5);
}

function updateIndicators() {
  const container = document.getElementById("indicators");
  container.innerHTML = "";

  Object.keys(indicatorInfo).forEach(function(key) {
    const info = indicatorInfo[key];
    const value = stats[key];

    const item = document.createElement("div");
    item.className = "indicator";

    item.innerHTML = `
      <div class="indicator-top">
        <span class="indicator-name">${info.icon} ${info.label}</span>
        <span class="indicator-value">${value}</span>
      </div>
      <div class="bar">
        <div class="bar-fill" style="width:${value}%"></div>
      </div>
    `;

    container.appendChild(item);
  });

  const progress = Math.round(((currentPhase + 1) / phases.length) * 100);

  document.getElementById("progress-text").textContent = `${currentPhase + 1}/${phases.length}`;
  document.getElementById("progress-fill").style.width = `${progress}%`;
}

function resetPlayerPosition() {
  playerPosition = { x: 50, y: 86 };
  updatePlayer();
}

function updatePlayer() {
  player.style.left = playerPosition.x + "%";
  player.style.top = playerPosition.y + "%";
}

function movePlayer(direction) {
  if (choiceLocked) {
    return;
  }

  const step = 4;

  if (direction === "up") {
    playerPosition.y -= step;
  }

  if (direction === "down") {
    playerPosition.y += step;
  }

  if (direction === "left") {
    playerPosition.x -= step;
  }

  if (direction === "right") {
    playerPosition.x += step;
  }

  playerPosition.x = Math.max(5, Math.min(95, playerPosition.x));
  playerPosition.y = Math.max(10, Math.min(90, playerPosition.y));

  updatePlayer();
  checkCollision();
}

function checkCollision() {
  destinationLayout.forEach(function(destination, index) {
    const distanceX = playerPosition.x - destination.x;
    const distanceY = playerPosition.y - destination.y;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < 9) {
      choosePath(index);
    }
  });
}

function renderRouteList() {
  const routeList = document.getElementById("route-list");
  const phase = phases[currentPhase];
  const letters = ["A", "B", "C"];

  routeList.innerHTML = "";

  phase.choices.forEach(function(choice, index) {
    const card = document.createElement("div");
    card.className = "route-card";

    card.innerHTML = `
      <strong>Caminho ${letters[index]}</strong>
      <span>${choice.label}</span>
    `;

    routeList.appendChild(card);
  });
}

function renderDestinations() {
  const container = document.getElementById("destinations");
  const phase = phases[currentPhase];
  const letters = ["A", "B", "C"];

  container.innerHTML = "";

  phase.choices.forEach(function(choice, index) {
    const destination = destinationLayout[index];
    const div = document.createElement("div");

    div.className = "destination";
    div.id = "destination-" + index;
    div.style.left = destination.x + "%";
    div.style.top = destination.y + "%";

    div.innerHTML = `
      <span class="letter">${letters[index]}</span>
      <strong>${choice.label}</strong>
    `;

    container.appendChild(div);
  });
}

function resetRoadVisual() {
  document.querySelectorAll(".road-main").forEach(function(road) {
    road.classList.remove("selected");
  });
}

function formatEffects(effects) {
  const names = {
    agua: "Água",
    solo: "Solo",
    producao: "Produção",
    lucro: "Lucro",
    sustentabilidade: "Sustentabilidade"
  };

  const icons = {
    agua: "💧",
    solo: "🌱",
    producao: "🌾",
    lucro: "💰",
    sustentabilidade: "♻️"
  };

  return Object.keys(effects).map(function(key) {
    const value = effects[key];
    const sign = value > 0 ? "+" : "";
    const className = value >= 0 ? "effect-positive" : "effect-negative";

    return `<span class="effect-pill ${className}">${icons[key]} ${names[key]} ${sign}${value}</span>`;
  }).join("");
}

function applyEffects(effects) {
  Object.keys(effects).forEach(function(key) {
    stats[key] = clamp(stats[key] + effects[key]);
  });
}

function renderPhase() {
  choiceLocked = false;

  const phase = phases[currentPhase];

  document.getElementById("phase-pill").textContent = `Fase ${currentPhase + 1} de ${phases.length}`;
  document.getElementById("phase-title").textContent = phase.title;
  document.getElementById("phase-scenario").textContent = phase.scenario;
  document.getElementById("phase-learning").innerHTML =
    `<strong>O que esta fase ensina:</strong> ${phase.learning}`;

  document.getElementById("feedback").classList.remove("show");
  document.getElementById("feedback").innerHTML = "";

  document.getElementById("btn-next-phase").disabled = true;
  document.getElementById("btn-next-phase").textContent =
    currentPhase === phases.length - 1 ? "Ver resultado" : "Próxima fase";

  renderRouteList();
  renderDestinations();
  resetRoadVisual();
  resetPlayerPosition();
  updateIndicators();
}

function choosePath(choiceIndex) {
  if (choiceLocked) {
    return;
  }

  choiceLocked = true;

  const phase = phases[currentPhase];
  const choice = phase.choices[choiceIndex];

  applyEffects(choice.effects);
  updateIndicators();

  const destination = document.getElementById("destination-" + choiceIndex);

  if (destination) {
    destination.classList.add("selected");
  }

  const selectedRoad = document.getElementById("road-main-" + choiceIndex);

  if (selectedRoad) {
    selectedRoad.classList.add("selected");
  }

  player.classList.add("bump");

  setTimeout(function() {
    player.classList.remove("bump");
  }, 300);

  history.push({
    phase: currentPhase + 1,
    title: phase.title,
    choice: choice.label,
    feedback: choice.feedback,
    effects: choice.effects
  });

  const feedback = document.getElementById("feedback");

  feedback.innerHTML = `
    <h3>Resultado da decisão</h3>
    <p>${choice.feedback}</p>
    <div class="effect-list">${formatEffects(choice.effects)}</div>
  `;

  feedback.classList.add("show");

  document.getElementById("btn-next-phase").disabled = false;
}

function nextPhase() {
  if (currentPhase < phases.length - 1) {
    currentPhase += 1;
    renderPhase();
  } else {
    renderResult();
    showScreen("screen-result");
  }
}

function startGame() {
  if (!selectedCrop) {
    return;
  }

  stats = { ...initialStats };
  currentPhase = 0;
  history = [];
  choiceLocked = false;

  const crop = cropOptions[selectedCrop];

  document.getElementById("crop-icon").textContent = crop.icon;
  document.getElementById("crop-name").textContent = crop.name;

  renderPhase();
  showScreen("screen-game");
}

function getFinalData() {
  const avg = getAverageScore();

  if (
    stats.sustentabilidade <= 25 ||
    stats.agua <= 20 ||
    stats.solo <= 20 ||
    avg <= 35
  ) {
    return {
      title: "Safra em Colapso",
      message:
        "As decisões aumentaram riscos ambientais e econômicos. A produção em grande escala sem planejamento pode comprometer água, solo, lucro e continuidade da propriedade.",
      reflection:
        "O resultado mostra que produzir sem cuidar dos recursos naturais gera prejuízo para o ambiente e também para o produtor. Agro forte depende de equilíbrio."
    };
  }

  if (avg <= 52) {
    return {
      title: "Safra em Risco",
      message:
        "Sua propriedade conseguiu avançar, mas acumulou problemas importantes. Algumas decisões trouxeram ganho rápido, porém causaram perda em solo, água ou sustentabilidade.",
      reflection:
        "No campo, decisões de curto prazo podem gerar custos altos depois. Planejamento, assistência técnica e manejo correto são essenciais."
    };
  }

  if (avg <= 72) {
    return {
      title: "Safra em Equilíbrio",
      message:
        "Você enfrentou os desafios da produção e manteve a propriedade funcionando. Ainda existem pontos para melhorar, mas houve equilíbrio entre produtividade e responsabilidade.",
      reflection:
        "O resultado mostra que ser produtor rural exige análise, adaptação e tomada de decisão constante. Não é fácil, mas é possível produzir com responsabilidade."
    };
  }

  return {
    title: "Safra Sustentável de Alta Performance",
    message:
      "Você conseguiu equilibrar produção, lucro, água, solo e sustentabilidade. Suas decisões mostraram visão técnica e responsabilidade ambiental.",
    reflection:
      "Esse é o grande desafio do Agrinho: compreender que o futuro do agro depende de ciência, tecnologia, preservação e boas escolhas."
  };
}

function renderFinalIndicators() {
  const container = document.getElementById("final-indicators");
  container.innerHTML = "";

  Object.keys(indicatorInfo).forEach(function(key) {
    const info = indicatorInfo[key];
    const value = stats[key];

    const card = document.createElement("div");
    card.className = "result-card";

    card.innerHTML = `
      <strong>${info.icon} ${info.label}: ${value}/100</strong>
      <div class="bar">
        <div class="bar-fill" style="width:${value}%"></div>
      </div>
    `;

    container.appendChild(card);
  });
}

function renderHistory() {
  const list = document.getElementById("history-list");
  list.innerHTML = "";

  history.forEach(function(item) {
    const div = document.createElement("div");
    div.className = "history-item";

    div.innerHTML = `
      <strong>Fase ${item.phase}: ${item.title}</strong>
      <p><b>Caminho escolhido:</b> ${item.choice}</p>
      <p>${item.feedback}</p>
      <div class="effect-list">${formatEffects(item.effects)}</div>
    `;

    list.appendChild(div);
  });
}

function renderResult() {
  const avg = getAverageScore();
  const finalData = getFinalData();

  document.getElementById("final-title").textContent = finalData.title;
  document.getElementById("final-score").textContent = avg;
  document.getElementById("final-message").textContent = finalData.message;
  document.getElementById("final-reflection").textContent = finalData.reflection;

  renderFinalIndicators();
  renderHistory();
}

function buildReportText() {
  const crop = cropOptions[selectedCrop] || cropOptions.graos;
  const finalData = getFinalData();
  const avg = getAverageScore();

  let text = "";

  text += "RELATÓRIO DO GAME - SAFRA EM JOGO: PRODUTOR POR UM DIA\n";
  text += "Projeto Agrinho 2026 - Programação - 1º ano do Ensino Médio\n\n";
  text += "Cultura escolhida: " + crop.name + "\n";
  text += "Resultado final: " + finalData.title + "\n";
  text += "Pontuação média: " + avg + "/100\n\n";

  text += "Indicadores finais:\n";
  text += "- Água: " + stats.agua + "/100\n";
  text += "- Solo: " + stats.solo + "/100\n";
  text += "- Produção: " + stats.producao + "/100\n";
  text += "- Lucro: " + stats.lucro + "/100\n";
  text += "- Sustentabilidade: " + stats.sustentabilidade + "/100\n\n";

  text += "Trilha de decisões:\n";

  history.forEach(function(item) {
    text += "\nFase " + item.phase + " - " + item.title + "\n";
    text += "Caminho escolhido: " + item.choice + "\n";
    text += "Consequência: " + item.feedback + "\n";
  });

  text += "\nReflexão:\n";
  text += finalData.reflection + "\n\n";
  text += "Observação: os indicadores são uma simulação educativa para compreender a relação entre produção, meio ambiente, clima, solo, água, lucro e sustentabilidade.";

  return text;
}

function copyReport() {
  const text = buildReportText();

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() {
      alert("Relatório copiado! Agora é só colar onde precisar. 🌱");
    }).catch(function() {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";

  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    alert("Relatório copiado! Agora é só colar onde precisar. 🌱");
  } catch (error) {
    alert("Não consegui copiar automaticamente. Selecione o texto do relatório manualmente.");
  }

  document.body.removeChild(textarea);
}

function resetAll() {
  selectedCrop = null;
  stats = { ...initialStats };
  currentPhase = 0;
  history = [];
  choiceLocked = false;

  document.querySelectorAll(".crop-card").forEach(function(card) {
    card.classList.remove("selected");
  });

  document.getElementById("btn-confirm-crop").disabled = true;
  showScreen("screen-crop");
}

document.getElementById("btn-start").addEventListener("click", function() {
  showScreen("screen-crop");
});

document.getElementById("btn-how").addEventListener("click", function() {
  showScreen("screen-how");
});

document.querySelectorAll("[data-go]").forEach(function(button) {
  button.addEventListener("click", function() {
    showScreen(button.dataset.go);
  });
});

document.querySelectorAll(".crop-card").forEach(function(card) {
  card.addEventListener("click", function() {
    selectedCrop = card.dataset.crop;

    document.querySelectorAll(".crop-card").forEach(function(item) {
      item.classList.remove("selected");
    });

    card.classList.add("selected");
    document.getElementById("btn-confirm-crop").disabled = false;
  });
});

document.getElementById("btn-confirm-crop").addEventListener("click", startGame);
document.getElementById("btn-next-phase").addEventListener("click", nextPhase);
document.getElementById("btn-copy-report").addEventListener("click", copyReport);
document.getElementById("btn-restart").addEventListener("click", resetAll);

document.querySelectorAll(".move-btn").forEach(function(button) {
  button.addEventListener("click", function() {
    movePlayer(button.dataset.move);
  });
});

document.addEventListener("keydown", function(event) {
  const gameIsActive = document.getElementById("screen-game").classList.contains("active");

  if (!gameIsActive) {
    return;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    movePlayer("up");
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    movePlayer("down");
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    movePlayer("left");
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    movePlayer("right");
  }
});