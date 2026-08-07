// Funções de amostra para o usuário e para o desenvolvedor

/*let nome = prompt("Digite seu nome:")
let numero = prompt("Digite seu número:")
let cidade = prompt("Digite sua cidade:")

console.log(nome, numero, cidade)
alert(`Sua cidade é ${cidade}`)

numero = 1000
console.log(numero)
*/

// Condicionais

/*let num1 = Number(prompt("Digite um número na forma numérica:"))
let num2 = Number(prompt("Digite um segundo número também na forma numérica:"))

if(num1 > num2){
    console.log("O primeiro número digitado é maior que o segundo")
}

else{
    console.log("O primeiro número digitado é menor que o segundo")
}
*/

/*let opc_de_cursos = prompt('Escolha as seguintes opções de curso: 1 Desenvolvedor Full Stack; 2 Marketing Digital; 3 Análise de Dados.')

if(opc_de_cursos == 'Desenvolvedor full stack' || opc_de_cursos == 'Marketing digital' || opc_de_cursos == 'Análise de dados'){
    console.log(opc_de_cursos)
}

else{
    alert('Você não digitou um aopção válida, entre em contato com o setor de vendas')
}
*/

// Swicth Case

let materia_exatas = 'Biologia'

switch (materia_exatas) {
    case 'Física':
        console.log('Matéria de Física')
        break;

    case 'Química':
        console.log('Matéria de Química')
        break;
    
    case 'Biologia':
        console.log('Matéria de Biologia')
        break;
    default: 'Outra'
        console.log('Outra matéria de exatas')
        break;
}