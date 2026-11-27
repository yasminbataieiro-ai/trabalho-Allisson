// Base de dados pronta para os alunos usarem no script
const dadosPesquisa = {
  mediaNacionalDiaria: 4, // Média de horas que o brasileiro passa nas redes
  alertaSaude: 6,         // Limite recomendado por especialistas
  sugestoes: [
    { limite: 2, mensagem: "Parabéns! Seu uso está equilibrado. Você tem mais tempo livre para hobbies e descanso." },
    { limite: 5, mensagem: "Atenção. Você está na média nacional, mas já gasta quase um dia inteiro da sua semana olhando para a tela." },
    { limite: 24, mensagem: "Cuidado! Seu uso é considerado muito alto. Isso pode afetar seu sono, foco e saúde mental. Que tal um detox digital?" }
  ]
};

// 1. Pegar os elementos da página
const campoHoras = document.getElementById("horas");
const botao = document.getElementById("botaoCalcular");
const resultado = document.getElementById("resultado");

// 2. Capturar o clique no botão
botao.addEventListener("click", function () {
  // 3. Pegar o valor digitado
  const horasDia = Number(campoHoras.value);

  // Validação: campo vazio ou valor fora de 0 a 24
  if (campoHoras.value === "" || horasDia < 0 || horasDia > 24) {
    resultado.className = "vermelho";
    resultado.innerText = "Digite um número de horas entre 0 e 24.";
    return;
  }

  // 4. Fazer as contas
  const horasSemana = horasDia * 7;
  const horasMes = horasDia * 30;

  // 5. Comparar com a média nacional (if/else)
  let comparacao;
  if (horasDia > dadosPesquisa.mediaNacionalDiaria) {
    comparacao = "Isso é mais do que a média nacional de " + dadosPesquisa.mediaNacionalDiaria + " horas por dia.";
  } else if (horasDia < dadosPesquisa.mediaNacionalDiaria) {
    comparacao = "Isso é menos do que a média nacional de " + dadosPesquisa.mediaNacionalDiaria + " horas por dia.";
  } else {
    comparacao = "Isso é igual à média nacional de " + dadosPesquisa.mediaNacionalDiaria + " horas por dia.";
  }

  // 6. Escolher a mensagem de reflexão (if/else)
  let mensagem;
  let cor;
  if (horasDia <= dadosPesquisa.sugestoes[0].limite) {
    mensagem = dadosPesquisa.sugestoes[0].mensagem;
    cor = "verde";
  } else if (horasDia <= dadosPesquisa.sugestoes[1].limite) {
    mensagem = dadosPesquisa.sugestoes[1].mensagem;
    cor = "amarelo";
  } else {
    mensagem = dadosPesquisa.sugestoes[2].mensagem;
    cor = "vermelho";
  }

  // Alerta extra quando passa do limite de saúde
  let alerta = "";
  if (horasDia >= dadosPesquisa.alertaSaude) {
    alerta = "<p>⚠️ Você atingiu o limite de alerta à saúde (" + dadosPesquisa.alertaSaude + " horas por dia).</p>";
  }

  // 7. Exibir na tela
  resultado.className = cor;
  resultado.innerHTML =
    "<p>Você passa <strong>" + horasSemana + " horas por semana</strong> e <strong>" +
    horasMes + " horas por mês</strong> nas redes sociais. " + comparacao + "</p>" +
    "<p>" + mensagem + "</p>" +
    alerta;
});
