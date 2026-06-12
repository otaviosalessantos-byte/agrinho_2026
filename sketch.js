function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}let plantacoes = [];
let drones = [];
let pragas = [];
let arvoresPreservadas = [];

let scoreProdutividade = 0;
let scoreSustentabilidade = 50; // Começa em equilíbrio (0 a 100)
let timerPraga = 0;

function setup() {
  createCanvas(800, 600);
  
  // Inicializa as fileiras de plantação tecnológica (Smart Crops)
  for (let i = 0; i < 5; i++) {
    plantacoes.push({
      x: 100 + i * 150,
      y: 450,
      saude: 100,
      nivelNutrientes: 100
    });
  }
}

function draw() {
  // Cenário: Céu tecnológico e Solo tratado
  background(220, 245, 230); // Verde bem claro/tecnológico
  
  // Linha do horizonte / Solo
  fill(101, 67, 33);
  rect(0, 380, 800, 220);
  
  // 1. Desenhar e Atualizar Elementos
  gerenciarPlantacoes();
  gerenciarPragas();
  gerenciarArvores();
  desenharDroneJogador();
  
  // 2. Painel de Controle (HUD)
  desenharHUD();
  
  // 3. Condições de Fim de Jogo
  verificarEstadoJogo();
}

function desenharDroneJogador() {
  // O mouse controla o Drone de Monitoramento Agrícola
  let dx = mouseX;
  let dy = constrain(mouseY, 50, 300); // Fica apenas na parte aérea
  
  // Corpo do Drone
  fill(50, 50, 100);
  rect(dx - 30, dy - 10, 60, 20, 5);
  // Hélices
  stroke(0);
  line(dx - 30, dy - 10, dx - 45, dy - 15);
  line(dx + 30, dy - 10, dx + 45, dy - 15);
  noStroke();
  
  // Laser de Bio-defensivo (ao clicar)
  if (mouseIsPressed) {
    stroke(0, 255, 255);
    strokeWeight(3);
    line(dx, dy + 10, dx, 600); // Linha vertical de escaneamento/ação
    noStroke();
    
    // Verificar se o laser atingiu uma praga
    for (let i = pragas.length - 1; i >= 0; i--) {
      if (abs(pragas[i].x - dx) < 20) {
        pragas.splice(i, 1);
        scoreProdutividade += 5;
        if (scoreSustentabilidade < 100) scoreSustentabilidade += 2;
      }
    }
  }
}

function gerenciarPlantacoes() {
  for (let p of plantacoes) {
    // Cor muda de verde para amarelo se a saúde cair
    if (p.saude > 50) {
      fill(34, 139, 34); // Verde saudável
    } else {
      fill(218, 165, 32); // Alerta
    }
    
    // Desenha folhas tecnológicas (formas geométricas limpas)
    rect(p.x - 20, p.y - 40, 40, 60, 10);
    
    // Barra de saúde individual de cada planta
    fill(255, 0, 0);
    rect(p.x - 20, p.y - 55, 40, 5);
    fill(0, 255, 0);
    rect(p.x - 20, p.y - 55, map(p.saude, 0, 100, 0, 40), 5);
    
    // Produção contínua se estiver saudável
    if (p.saude > 20) {
      scoreProdutividade += 0.01;
    }
  }
}

function gerenciarPragas() {
  // Spawna pragas (nuvens de insetos/lagartas) ao longo do tempo
  if (millis() > timerPraga) {
    pragas.push({
      x: random(50, 750),
      y: random(350, 370),
      velocidade: random(0.5, 1.5)
    });
    timerPraga = millis() + random(2000, 4000);
  }
  
  // Atualiza e desenha pragas
  for (let p of pragas) {
    fill(139, 0, 0);
    ellipse(p.x, p.y, 15, 15);
    
    // Causa dano à plantação mais próxima
    for (let pl of plantacoes) {
      if (abs(pl.x - p.x) < 40) {
        pl.saude -= 0.1;
        if (pl.saude < 0) pl.saude = 0;
      }
    }
  }
}

function gerenciarArvores() {
  // Desenha a Área de Preservação Ambiental (ILPF - Integração Lavoura-Pecuária-Floresta)
  for (let a of arvoresPreservadas) {
    fill(139, 69, 19);
    rect(a.x - 5, a.y - 30, 10, 30);
    fill(0, 100, 80);
    ellipse(a.x, a.y - 35, 30, 30);
  }
}

function keyPressed() {
  // Pressionar ESPAÇO planta uma árvore de reflorestamento para neutralizar emissões
  if (key === ' ') {
    if (arvoresPreservadas.length < 12) {
      let xPos = random(20, 780);
      arvoresPreservadas.push({ x: xPos, y: 400 });
      scoreSustentabilidade += 5;
      if (scoreSustentabilidade > 100) scoreSustentabilidade = 100;
    }
  }
}

function desenharHUD() {
  // Fundo do Painel
  fill(0, 0, 0, 180);
  rect(15, 15, 400, 120, 10);
  
  // Textos do Painel de Controle
  fill(255);
  textSize(14);
  textFont('Courier New');
  text(`PRODUTIVIDADE (ALIMENTOS): ${Math.floor(scoreProdutividade)} t`, 30, 40);
  text(`SUSTENTABILIDADE (CO2):    ${Math.floor(scoreSustentabilidade)}%`, 30, 65);
  text(`ÁREA DE PRESERVAÇÃO:       ${arvoresPreservadas.length} ha`, 30, 90);
  text(`SISTEMA: Ativo`, 30, 115);
  
  // Instruções no canto da tela
  fill(50);
  textAlign(RIGHT);
  text("Mova o Mouse: Controla o Drone", 780, 35);
  text("Clique Esquerdo: Laser Bio-Defensivo", 780, 55);
  text("[Barra de Espaço]: Plantar Árvores (Crédito de Carbono)", 780, 75);
  textAlign(LEFT);
}

function verificarEstadoJogo() {
  // Se parar de cuidar do meio ambiente, o jogo alerta
  if (scoreSustentabilidade < 30) {
    fill(255, 0, 0, 100 + sin(frameCount * 0.1) * 50);
    rect(0, 0, width, height);
    fill(255, 0, 0);
    textSize(20);
    text("ALERTA: Alto impacto ambiental! Plante árvores [Espaço]!", 150, 300);
    
    // Perda passiva por degradação
    scoreSustentabilidade -= 0.02;
  }
  
  if (scoreSustentabilidade <= 0) {
    background(0);
    fill(255, 0, 0);
    textSize(32);
    textAlign(CENTER);
    text("FIM DE JOGO: Colapso Ecológico", width/2, height/2);
    textSize(18);
    text("O agronegócio do futuro exige equilíbrio com a natureza.", width/2, height/2 + 40);
    noLoop();
  }
}