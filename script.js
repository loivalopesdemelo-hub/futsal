// ======================================
// GUIA VISUAL DE FUTSAL INFANTIL
// ======================================

// Mostrar uma tela
function mostrarTela(numero) {

    // Esconde todas as telas
    const telas = document.querySelectorAll(".tela");

    telas.forEach(function(tela){
        tela.classList.remove("ativa");
    });

    // Mostra a tela escolhida
    document.getElementById("tela" + numero).classList.add("ativa");

    // Volta para o topo
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



// ===============================
// CORRIGIR O QUIZ
// ===============================

function corrigirQuiz(){

    let pontos = 0;

    let respostas = {

        q1:"1",
        q2:"1",
        q3:"1",
        q4:"1",
        q5:"1"

    };

    for(let pergunta in respostas){

        let resposta = document.querySelector(
            'input[name="' + pergunta + '"]:checked'
        );

        if(resposta){

            if(resposta.value == respostas[pergunta]){

                pontos++;

            }

        }

    }

    let resultado = document.getElementById("resultado");

    if(pontos == 5){

        resultado.innerHTML =
        "🏆🎉 PARABÉNS!<br><br>Você acertou TODAS as perguntas!<br><br>⚽ Você já é um craque do futsal!";

    }

    else if(pontos == 4){

        resultado.innerHTML =
        "🥇 Muito bem!<br><br>Você acertou 4 de 5 perguntas.";

    }

    else if(pontos == 3){

        resultado.innerHTML =
        "😊 Muito bom!<br><br>Você acertou 3 de 5 perguntas.";

    }

    else if(pontos == 2){

        resultado.innerHTML =
        "🙂 Você acertou 2 perguntas.<br><br>Continue aprendendo!";

    }

    else if(pontos == 1){

        resultado.innerHTML =
        "😀 Você acertou apenas 1 pergunta.<br><br>Tente novamente!";

    }

    else{

        resultado.innerHTML =
        "😄 Você ainda não acertou nenhuma.<br><br>Leia novamente e tente outra vez!";

    }

}



// ===============================
// REINICIAR O QUIZ
// ===============================

function reiniciarQuiz(){

    const radios = document.querySelectorAll("input[type='radio']");

    radios.forEach(function(item){

        item.checked = false;

    });

    document.getElementById("resultado").innerHTML = "";

    mostrarTela(1);

}



// ===============================
// PRIMEIRA TELA
// ===============================

window.onload = function(){

    mostrarTela(1);

};



// ===============================
// ENTER TAMBÉM RESPONDE O QUIZ
// ===============================

document.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        let telaQuiz = document.getElementById("tela8");

        if(telaQuiz.classList.contains("ativa")){

            corrigirQuiz();

        }

    }

});



// ===============================
// EFEITO NOS BOTÕES
// ===============================

const botoes = document.querySelectorAll("button");

botoes.forEach(function(botao){

    botao.addEventListener("mouseover",function(){

        botao.style.transform="scale(1.08)";

    });

    botao.addEventListener("mouseout",function(){

        botao.style.transform="scale(1)";

    });

});



// ===============================
// FIM
// ===============================
