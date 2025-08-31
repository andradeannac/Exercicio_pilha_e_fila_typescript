import readlineSync from "readline-sync";

import { Stack } from "./Stack.ts";

const pilha = new Stack<string>();

let option;

do{

    option = readlineSync.questionInt("Escolha a opcao desejada:\n1 - Adicionar um novo livro na pilha\n2 - Listar todos os livros na pilha\n3 - Retirar um livro da pilha\n0 - Sair\n")
    
    switch (option){
        case 1:
            let name = readlineSync.question("Digite o nome do livro: ");
            pilha.push(name);
            break;
        case 2:
            pilha.printStack();
            break;
        case 3:
            if (pilha.isEmpty() === true){
                console.log("A pilha está vazia")
            }
            else{
                console.log(`Retirando livro: ${pilha.peek()}`);
                pilha.pop();
            }
            break;
        case 0:
            console.log("saindo")
            break;
        default:
            console.log("Escolha uma opcao valida")
    }
}while(option != 0);