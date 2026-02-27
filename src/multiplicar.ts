function multiplicar(numero1: number, numero2: number): number {
  return numero1 * numero2;
}

function saudacao(nome: string): string {
  return "Olá " + nome;
}

const resultadoMultiplicacao: number = multiplicar(15, 35);
const mensagemSaudacao: string = saudacao("Eduarda");

console.log(resultadoMultiplicacao);
console.log(mensagemSaudacao);
