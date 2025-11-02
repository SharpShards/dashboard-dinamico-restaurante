// Funções
function alternarSenha(){
    let status = this.getAttribute("data-status");
    
    if(status == "fechado"){
        this.setAttribute("src", "assets/icons/cadeado_aberto.svg");

        this.setAttribute("data-status", "aberto");

        senha.setAttribute("type", "text");
    }else{
        this.setAttribute("src", "assets/icons/cadeado_fechado.svg");

        this.setAttribute("data-status", "fechado");

        senha.setAttribute("type", "password");
    }
}

function autenticarUsuario(){    
    const credenciais = ["cliente.0001@gmail.com", "senha1234"]

    let em = email.value;
    let sen = senha.value;

    if((em == credenciais[0]) && (sen == credenciais[1])){
        window.location.replace("../../home.html");
    }else{
        erro.style.display = "flex";
    }
}

// Declarações
let erro = document.querySelector("#dvErro");
let email = document.querySelector("#emEmail");
let senha = document.querySelector("#pwSenha");
let cadeado = document.querySelector("#imgCadeado");
    cadeado.addEventListener("click", alternarSenha);
let botao = document.querySelector("button");
    botao.addEventListener("click", autenticarUsuario);