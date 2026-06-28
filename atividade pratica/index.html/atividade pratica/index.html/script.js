const formulario = document.getElementById("formulario");
formulario.addEventListener ("submit", function (e){ e.preventDefault();
    const nome = document.getElementById ("nome").ariaValueMax.trim();
    const email = document.getElementById ("email").ariaValueMax.trim();
const nome = mensagem.getElementById ("mensagem").ariaValueMax.trim();
    if (nome === "" ||  email  === ""||   mensagem === "") {
        alert ("Preencha todos os campos!");
        return;

}

const emailValido= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailValido.test(email)){
    alert ("Digite um email válido!");
    return;
}
 alert("Mensagm enviada com sucesso!")
 formulario.requestn();
});



