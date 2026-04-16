// Função para validar se o campo contém apenas números
function validateNumber(input) {
    // Remove qualquer caractere que não seja número, ponto ou vírgula
    let value = input.value;
    
    // Permite apenas números, ponto e vírgula
    value = value.replace(/[^0-9.,]/g, '');
    
    // Se houver mais de um ponto ou vírgula, mantém apenas o primeiro
    const dots = (value.match(/\./g) || []).length;
    const commas = (value.match(/,/g) || []).length;
    
    if (dots > 1) {
        value = value.replace(/\./g, '');
    }
    if (commas > 1) {
        value = value.replace(/,/g, '');
    }
    
    input.value = value;
}

// Prevenir que o usuário cole texto
function preventTextPaste(e) {
    const pastedText = (e.clipboardData || window.clipboardData).getData('text');
    if (isNaN(pastedText) && pastedText !== '.' && pastedText !== ',') {
        e.preventDefault();
    }
}

// Adicionar event listeners quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    const numberInputs = ['peso', 'altura', 'idade'];
    
    numberInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            // Prevenir colagem de texto
            input.addEventListener('paste', preventTextPaste);
            
            // Prevenir entrada de teclas não numéricas
            input.addEventListener('keypress', function(e) {
                const char = String.fromCharCode(e.which);
                if (!/[0-9.,]/.test(char) && e.which !== 8 && e.which !== 46) {
                    e.preventDefault();
                }
            });
        }
    });
});

function calcular() {
  let peso = document.getElementById("peso").value.replace(",", ".");
  let altura = document.getElementById("altura").value.replace(",", ".");
  let idade = document.getElementById("idade").value;

  // Validar se os campos estão vazios
  if (!peso || !altura || !idade) {
    document.getElementById("resultado").innerHTML = 
      "<p style='color:red;'>Preencha todos os campos corretamente</p>";
    return;
  }

  peso = parseFloat(peso);
  altura = parseFloat(altura);
  idade = parseInt(idade);

  // Verificar se são números válidos
  if (isNaN(peso) || isNaN(altura) || isNaN(idade) || peso <= 0 || altura <= 0 || idade <= 0) {
    document.getElementById("resultado").innerHTML = 
      "<p style='color:red;'>Por favor, insira valores numéricos válidos maiores que zero</p>";
    return;
  }

  let sexo = document.getElementById("sexo").value;
  let atividade = parseFloat(document.getElementById("atividade").value);
  let objetivo = document.getElementById("objetivo").value;

  let atividadeFisica = "nenhum";
  let elAtividade = document.getElementById("atividadeFisica");
  if (elAtividade) atividadeFisica = elAtividade.value;

  if (isNaN(peso) || isNaN(altura) || isNaN(idade)) {
    document.getElementById("resultado").innerHTML =
      "<p style='color:red;'>Preencha corretamente todos os campos</p>";
    return;
  }

  if (altura > 3) altura = altura / 100;

  let imc = peso / (altura * altura);

  if (!isFinite(imc) || imc <= 0) {
    document.getElementById("resultado").innerHTML =
      "<p style='color:red;'>Erro no cálculo</p>";
    return;
  }

  imc = parseFloat(imc.toFixed(2));

  let classificacao = "";
  let cor = "";

  if (imc < 18.5) {
    classificacao = "Regular";
    cor = "orange";
  } else if (imc < 25) {
    classificacao = "Bom";
    cor = "green";
  } else if (imc < 30) {
    classificacao = "Regular";
    cor = "orange";
  } else {
    classificacao = "Ruim";
    cor = "red";
  }

  let tmb = sexo === "masculino"
    ? 88.36 + 13.4 * peso + 4.8 * (altura * 100) - 5.7 * idade
    : 447.6 + 9.2 * peso + 3.1 * (altura * 100) - 4.3 * idade;

  let caloriasManutencao = tmb * atividade;

  let caloriasFinal = caloriasManutencao;
  let deficit = 0;

  if (objetivo === "emagrecer") {
    deficit = Math.round(caloriasManutencao * 0.2);
    caloriasFinal -= deficit;
  }

  if (objetivo === "ganhar") {
    caloriasFinal += 500;
  }

  if (caloriasFinal < 800) caloriasFinal = 800;
  if (caloriasFinal > 5000) caloriasFinal = 5000;

  // 💧 CÁLCULO DE ÁGUA
  let aguaBase = peso * 35;

  if (atividadeFisica === "corrida" || atividadeFisica === "musculacao") {
    aguaBase += 500;
  }

  let agua = (aguaBase / 1000).toFixed(2);

  let html = `
    <div class="card">
      <h2>IMC: ${imc}</h2>
      <p><strong>Status:</strong> <span style="color:${cor};">${classificacao}</span></p>

      <p>Manutenção: ${Math.round(caloriasManutencao).toLocaleString("pt-BR")} kcal</p>
      <p>Meta: ${Math.round(caloriasFinal).toLocaleString("pt-BR")} kcal</p>

      <p style="margin-top:10px;">
        💧 <strong>Água recomendada:</strong> ${agua} L/dia
      </p>
  `;

  if (deficit > 0) {
    html += `
      <p style="color:white;">
        Déficit: -${deficit} kcal 
        <span class="info-icon" onclick="toggleInfo()">?</span>
      </p>

      <div class="info-box">
        Déficit calórico é consumir menos calorias do que o corpo gasta.
      </div>
    `;
  }

  html += `</div>`;

  // 🔥 BLOCO DE OFERTAS
  if (imc > 25) {
    html += `
      <div class="card afiliado">
        <h3>🔥 Ofertas recomendadas</h3>
        <p>Produtos ideais para seu objetivo</p>

        <button onclick="mostrarProdutos('${atividadeFisica}')">
          🔥 Ver ofertas
        </button>

        <div id="listaProdutos" style="display:none; margin-top:10px;"></div>
      </div>
    `;
  }

  // 💧 BLOCO EXTRA DE VENDA (ÁGUA)
  html += `
    <div class="card afiliado">
      <h3>💧 Hidrate-se melhor</h3>
      <p>Ter uma garrafa adequada ajuda você a bater sua meta diária</p>

      <button onclick="window.open('https://meli.la/2o4ULH7')">
        Ver garrafas recomendadas
      <button onclick="window.open('https://meli.la/1T81Kns')">
        Ver garrafas recomendadas
      </button>
    </div>
  `;

  document.getElementById("resultado").innerHTML = html;
}

// 🔥 LISTA DE PRODUTOS
function mostrarProdutos(tipo) {
  let div = document.getElementById("listaProdutos");

  if (div.style.display === "block") {
    div.style.display = "none";
    return;
  }

  let produtos = [];

  if (tipo === "corrida") {
    produtos = [
      { nome: "Tênis de corrida", link: "https://meli.la/28Scocz" },
      { nome: "Relógio esportivo", link: "https://meli.la/1rAibL3" },
      { nome: "Fone bluetooth", link: "https://meli.la/3364Fh8" }
    ];
  }

  else if (tipo === "musculacao") {
    produtos = [
      { nome: "Whey Protein", link: "https://meli.la/1rraazj" },
      { nome: "Creatina", link: "https://meli.la/1ACZLY4" },
      { nome: "Luva academia", link: "https://meli.la/332dwGe" }
    ];
  }

  else {
    produtos = [
      { nome: "Termogênico", link: "https://meli.la/24Awbg9" },
      { nome: "Balança digital", link: "https://meli.la/1KnN2kG" },
      { nome: "Pre-treino", link: "https://meli.la/2KjGBCC" }
    ];
  }

  let html = "";

  produtos.forEach(p => {
    html += `
      <button onclick="window.open('${p.link}')">
        🔥 ${p.nome}
      </button>
    `;
  });

  div.innerHTML = html;
  div.style.display = "block";
}

// Limpar
function limpar() {
  document.getElementById("peso").value = "";
  document.getElementById("altura").value = "";
  document.getElementById("idade").value = "";
  document.getElementById("resultado").innerHTML = "";
}

// Tooltip
function toggleInfo() {
  let el = document.querySelector(".info-box");
  if (!el) return;

  el.style.display = el.style.display === "block" ? "none" : "block";
}