
const nomes = ["Ana", "Carlos", "Beatriz", "Daniel", "Eduarda"];
console.log("Array original de nomes:", nomes);

console.log("O terceiro nome é:", nomes[2]); 

nomes.push("Fernanda"); // Adiciona ao final
nomes.unshift("Zacarias"); // Adiciona no início
console.log("Array após adicionar nomes:", nomes);

nomes.pop(); 
console.log("Array após remover o último nome:", nomes);


// ---
console.log("\n----------------------------------\n"); 


// Atividade 2: Métodos map() e filter()

const numerosParaDobrar = [2, 4, 6, 8];
const valoresDobrados = numerosParaDobrar.map(function(numero) {
  return numero * 2;
});
console.log("Valores originais:", numerosParaDobrar);
console.log("Valores dobrados com map():", valoresDobrados); 


const numerosParaFiltrar = [1, 3, 5, 7, 9];
const numerosMaioresQue5 = numerosParaFiltrar.filter(function(numero) {
  return numero > 5;
});
console.log("Valores originais:", numerosParaFiltrar);
console.log("Valores maiores que 5 com filter():", numerosMaioresQue5); 