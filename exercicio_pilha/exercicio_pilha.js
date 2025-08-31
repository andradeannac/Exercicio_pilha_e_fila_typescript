"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline_sync_1 = require("readline-sync");
var Stack_ts_1 = require("./Stack.ts");
var pilha = new Stack_ts_1.Stack();
var option;
do {
    option = readline_sync_1.default.questionInt("Escolha a opcao desejada:\n1 - Adicionar um novo livro na pilha\n2 - Listar todos os livros na pilha\n3 - Retirar um livro da pilha\n0 - Sair\n");
    switch (option) {
        case 1:
            var name_1 = readline_sync_1.default.question("Digite o nome do livro: ");
            pilha.push(name_1);
            break;
        case 2:
            pilha.printStack();
            break;
        case 3:
            if (pilha.isEmpty() === true) {
                console.log("A pilha está vazia");
            }
            else {
                console.log("Retirando livro: ".concat(pilha.peek()));
                pilha.pop();
            }
            break;
        case 0:
            console.log("saindo");
            break;
        default:
            console.log("Escolha uma opcao valida");
    }
} while (option != 0);
