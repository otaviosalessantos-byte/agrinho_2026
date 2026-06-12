# agrinho_2026
🌱 AgroTech Sustentável

Um jogo educativo desenvolvido em p5.js que simula a gestão de uma fazenda tecnológica do futuro. O jogador utiliza drones para controlar pragas, aumentar a produtividade agrícola e manter o equilíbrio ambiental por meio do reflorestamento.

🎯 Objetivo

Alcançar alta produtividade agrícola sem comprometer a sustentabilidade ambiental.

O jogador deve:

Monitorar as plantações utilizando um drone.
Eliminar pragas que prejudicam a produção.
Plantar árvores para manter os índices de sustentabilidade.
Equilibrar produção de alimentos e preservação ambiental.
🛠 Tecnologias Utilizadas
JavaScript
p5.js
▶️ Como Executar
Opção 1: Editor Web p5.js
Acesse o editor online:
https://editor.p5js.org/
Crie um novo projeto.
Copie todo o conteúdo do arquivo sketch.js.
Cole no editor.
Clique em Play (▶) para iniciar o jogo.
Opção 2: Execução Local
Instale um servidor local ou utilize a extensão Live Server do VS Code.
Crie os arquivos:
index.html
sketch.js
No arquivo index.html, adicione:
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>AgroTech Sustentável</title>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.4/p5.js"></script>
  <script src="sketch.js"></script>
</head>

<body>
</body>
</html>
Salve o código principal no arquivo sketch.js.
Abra o projeto no navegador.
🎮 Controles
Ação	Controle
Movimentar Drone	Mouse
Disparar Bio-Defensivo	Clique esquerdo
Plantar Árvore	Barra de Espaço
📊 Indicadores do Sistema
Produtividade

Representa a quantidade de alimentos produzidos pela fazenda.

Aumenta quando as plantações permanecem saudáveis.
Recebe bônus ao eliminar pragas.
Sustentabilidade

Representa o equilíbrio ambiental da propriedade.

Aumenta ao plantar árvores.
Diminui quando o sistema entra em degradação ambiental.
Área de Preservação

Quantidade de árvores plantadas para compensação ambiental.

🐛 Sistema de Pragas

As pragas aparecem aleatoriamente ao longo da partida.

Consequências:

Reduzem a saúde das plantações.
Diminuem a produtividade futura.
Devem ser eliminadas rapidamente pelo drone.
🌳 Sistema de Reflorestamento

Pressione a tecla Espaço para plantar árvores.

Benefícios:

Aumenta a sustentabilidade.
Simula créditos de carbono.
Contribui para o equilíbrio entre produção e preservação.
🚨 Alerta Ambiental

Quando a sustentabilidade fica abaixo de 30%:

Um alerta visual é exibido.
O ambiente entra em estado crítico.
A sustentabilidade passa a diminuir continuamente.
💀 Condição de Derrota

O jogo termina quando:

Sustentabilidade <= 0%

Mensagem exibida:

FIM DE JOGO: Colapso Ecológico

Isso representa um cenário onde a produção agrícola deixou de respeitar os limites ambientais.

🏆 Possível Condição de Vitória

Caso seja implementada a versão com vitória:

Produtividade ≥ 500 toneladas
Sustentabilidade ≥ 70%

O jogador será reconhecido por alcançar uma agricultura altamente produtiva e ambientalmente responsável.

📚 Finalidade Educacional

Este projeto busca demonstrar conceitos de:

Agricultura de precisão
Monitoramento por drones
Controle biológico de pragas
Sustentabilidade
Créditos de carbono
Integração entre tecnologia e preservação ambiental
👨‍💻 Autor

Projeto desenvolvido para fins educacionais utilizando JavaScript e p5.js.
