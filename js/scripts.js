//Função para  a atividade 1

function dadosValidos() {
    ocultarErro();
    ocultarSucesso();

    let data = frmRegistro.inData.value;
    let nome = frmRegistro.inCli.value;
    let telefone = frmRegistro.inFone.value;
    let mail = frmRegistro.inMail.value;
    let produto = frmRegistro.inProd.value;
    let qtd = frmRegistro.inQtd.value;
    let valor = frmRegistro.inVal.value;

    if (data == '') {
        mostrarErro('O campo data não pode estar vazio!');
        frmRegistro.inData.focus();
        return false;
    }
    if (nome == '') {
        mostrarErro('O campo nome não pode estar vazio!');
        frmRegistro.inCli.focus();
        return false;
    }
    if (telefone == '') {
        mostrarErro('O campo telefone não pode estar vazio!');
        frmRegistro.inFone.focus();
        return false;
    }
    if (mail == '') {
        mostrarErro('O campo e-mail não pode estar vazio!');
        frmRegistro.inMail.focus();
        return false;
    }
    if (produto == '') {
        mostrarErro('O campo produto não pode estar vazio!');
        frmRegistro.inProd.focus();
        return false;
    }
    if (qtd == '' || parseInt(qtd) <= 0) {
        mostrarErro('A quantidade deve ser positiva!');
        frmRegistro.inQtd.focus();
        return false;
    }
    if (valor == '' || parseFloat(valor) <= 0) {
        mostrarErro('O valor unitário deve ser positivo!');
        frmRegistro.inVal.focus();
        return false;
    }

    mostrarSucesso();
    frmRegistro.reset();
    return true;
}


function mostrarErro(mensagem) {
    let erro = document.getElementById('erro');
    erro.innerText = mensagem;
    erro.style.display = "block";
}

function ocultarErro() {
    document.getElementById('erro').style.display = "none";
}

function mostrarSucesso() {
    document.getElementById('sucesso').style.display = "block";
}

function ocultarSucesso() {
    document.getElementById('sucesso').style.display = "none";
}

function dadosValidos() {
    ocultarErro();
    ocultarSucesso();
    //Obtendo os valores digtados pelo usúario
    let data = frmRegistro.inData.value;
    let cliente = frmRegistro.inCli.value;
    let telefone = frmRegistro.inFone.value;
    let email = frmRegistro.inMail.value;
    let produto = frmRegistro.inProd.value;
    let quantidade = frmRegistro.inQtd.value;
    let valor = frmRegistro.inVal.value;


    //Testando inputs válidos
    if (data == '') {
        mostrarErro('O campo "Data" é obrigatório!');
        frmRegistro.inData.focus();
        return false
    }
    if (cliente.trim() == '') {
        mostrarErro('O campo "Cliente" é obrigatório!')
        frmRegistro.inCli.focus();
        return false;
    }
    if (telefone == '') {
        mostrarErro('O campo "Telefone" é obrigatório!')
        frmRegistro.inFone.focus();
        return false;
    }
    if (email.trim() == '') {
        mostrarErro('O campo "E-mail" é obrigatório!')
        frmRegistro.inMail.focus();
        return false;
        
    }
   
    if (produto.trim() == '') {
        mostrarErro('O campo "Produto" é obrigatório!')
        frmRegistro.inProd.focus();
        return false;
    }
    if (quantidade == '') {
        mostrarErro('O campo "Quantidade" é obrigatório!')
        frmRegistro.inQtd.focus();
        return false;
    }
    if (valor == '') {
        mostrarErro('O campo "Valor" é obrigatório!')
        frmRegistro.inVal.focus();
        return false;
    }
    if (cliente.trim() >= 5) {
        mostrarErro('O nome deve ter no mínimo 5 caracteres!')
        frmRegistro.inCli.focus()

    }
     if (email.trim() >= 5) {
        mostrarErro('O email deve ter no mínimo 5 caracteres!')
        frmRegistro.inMail.focus()

    }
    
    if (produto.trim() >= 5) {
        mostrarErro('O produto deve ter no mínimo 5 caracteres!')
        frmRegistro.inProd.focus()

    }

      if (parseInt(quantidade) < 0) {
        mostrarErro('A Quantidade deve ser positiva!')
        frmRegistro.inQtd.focus()

    }

    if (parseInt(valor) < 0) {
        mostrarErro('O Valor deve ser positiva!')
        frmRegistro.inVal.focus()

    }
  


    mostrarSucesso();
    frmRegistro.reset();
    return true;
} 

//Função para a atividade 2
async function obterDados(){
    esconderErro();
    await fetch ('')
    .then (response => response.json())
    .then (dados=> montarImagem(dados))
    .catch (e => mostrarErro(e.message))
}

//Funçao para montar a tabela

function adicionarImagens() {
    let quantidade = document.getElementById("inQtdImg").value;
    let canvas = document.getElementById("canvas");
 
    canvas.innerHTML = "";
 
    if (quantidade > 0) {
      let imagensHTML = "";
      for (let i = 0; i < quantidade; i++) {
        imagensHTML += '<img src="img/computador.png" class="imagens">';
      }
      canvas.innerHTML = imagensHTML;
    } else {
      canvas.innerHTML = "Informe uma quantidade válida!";
    }
  }


//Função para a atividade 3
function acenderLampada() {
    let imagem = document.getElementById('lampada'); //pega a tag de imagem
    let caminho = imagem.src; // pega o caminho da imagem
    let posicaoUltimaBarra = caminho.lastIndexOf('/'); // pega a posição da última 'barra'
    let arquivo = caminho.substring(posicaoUltimaBarra + 1); //pega o nome do arquivo
  
    if (arquivo == 'acesa.jpg' || arquivo == '')
  
      imagem.src = 'img/apagada.jpg'
  
    else
      imagem.src = 'img/acesa.jpg'
  
}



//Função para a atividade 4

function obterDados() {
    let qtd = document.getElementById("inQtdImg").value;
    let canvas = document.getElementById("canvas");
  
    // limpa antes de inserir novamente
    canvas.innerHTML = "";
  
    for (let i = 0; i < qtd; i++) {
      let img = document.createElement("img");
      img.src = "img/computador.png"; // caminho da pasta img
   
      canvas.appendChild(img);
    }
  }


  //Função para a atividade 4
  function calcular() {
    let valorPedido = parseFloat(document.getElementById("inValorPedido").value);
  
    // se não digitou nada, não calcula
    if (valorPedido == "" || valorPedido <= 0) {
      alert("Digite um valor válido para o pedido!");
      return;
    }
  
    let percDesc = 0;
  
    // regras de desconto
    if (valorPedido >= 2000) {
      percDesc = 1.5;
    } else if (valorPedido >= 1500) {
      percDesc = 1.0;
    } else if (valorPedido >= 1000) {
      percDesc = 0.8;
    } else if (valorPedido >= 500) {
      percDesc = 0.5;
    }
  
    // cálculos
    let valorDesconto = (valorPedido * percDesc) / 100;
    let valorFinal = valorPedido - valorDesconto;
  
    // mostra nos inputs
    document.getElementById("inPercDesc").value = percDesc;
    document.getElementById("inValDesc").value = valorDesconto.toFixed(2);
    document.getElementById("inValFinal").value = valorFinal.toFixed(2);
  }  
  