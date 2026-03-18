class Prisma{
    constructor(lado, altura){
        this.lado = lado
        this.altura = altura
    }
    
    areaBase(){
        return (this.lado * this.lado * Math.sqrt(3)) / 4
    }

    areaLateral(){
        return 3 * this.lado * this.altura
    }

    areaTotalpri(){
        return 2 * this.areaBase() + this.areaLateral()
    }

    VolumePri(){
        return (this.lado * this.lado) * (Math.sqrt(3) / 4) * this.altura
    }

}

module.exports = Prisma