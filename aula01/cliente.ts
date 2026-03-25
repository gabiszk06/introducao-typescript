import { Endereco } from "./endereco";
import { Telefone } from "./telefone";
export class Cliente {
    nome: string;
    cpf: number;
    data_nascimento: number;
    sexo: string;
    endereco: Endereco;
    telefones: Telefone[];
    constructor(nome: string,cpf: number,data_nascimento: number,sexo: string,endereco: Endereco,telefones: Telefone[]) {
        this.nome = nome;
        this.cpf = cpf;
        this.data_nascimento = data_nascimento;
        this.sexo = sexo;
        this.endereco = endereco;
        this.telefones = telefones;
    }
}