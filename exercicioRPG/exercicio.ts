export class Heroi{
    nome: string
    categoria: string
    ataque: number
    custo: number
    recurso: number

    constructor(nome: string, categoria: string, ataque: number, custo: number, recurso: number){
        this.nome = nome 
        this.categoria = categoria
        this.ataque = ataque
        this.custo = custo
        if(categoria == "Espadachim")
            this.recurso = 50;
        else if(categoria == "Mago")
            this.recurso = 40;
        else if(categoria == "Arqueiro")
            this.recurso = 10;
    }

    atacar(): void{
        if(this.recurso >= this.custo){
            this.recurso = this.recurso - this.custo;
            console.log (`Ataque de ${this.nome} bem sucedido, restando ${this.recurso}`);
        } else
            console.log (`Ataque de ${this.nome} falhou por falta de recurso`);
    }
}