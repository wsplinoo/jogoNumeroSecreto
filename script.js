alert('Olá! Bem-vindo(a) ao jogo do Número Secreto (˶ᵔ ᵕ ᵔ˶)');
let chute;
let numeroMaximo = parseInt(prompt('Digite o número máximo para o jogo'));
let numeroSecreto = parseInt(Math.random()*numeroMaximo + 1);
let contador = 0;

while(chute!=numeroSecreto){
    let chute = parseInt(prompt(`Digite um número entre 1 e ${numeroMaximo}:`));
    contador ++;
        if (chute==numeroSecreto){
            let resultado = contador>1 ? 'tentativas! ദ്ദി(˶ˆᗜˆ˵)' : 'tentativa! ദ്ദി(˶ˆᗜˆ˵)'
            alert(`Parabéns! Você acertou o número secreto (${numeroSecreto}) com ${contador} ${resultado}`);
        }
        else{
            let dica = chute<numeroSecreto ? 'maior (ᵕ—ᴗ—)' : 'menor (,,¬﹏¬,,)'
            alert(`O número secreto é maior ${dica}`);
        }
}