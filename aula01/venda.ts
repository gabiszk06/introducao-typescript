import { Cliente } from "./cliente";
import { Produto } from "./produto";
export class Venda {
    codigo: number;
    data: number;
    cliente: Cliente;
    produtos: Produto[];
    constructor(codigo: number, data: number, cliente: Cliente, produtos: Produto[]) {
        this.codigo = codigo;
        this.data = data;
        this.cliente = cliente;
        this.produtos = produtos;
    }
    calcularTotal(): number {
        let total: number = 0;
        for (let produto of this.produtos) {
            total += produto.valor;
        }
        return total;
    }
}