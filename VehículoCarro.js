class Vehiculo {
  constructor(marca, modelo, año) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
  }

  mostrar() {
    console.log(`${this.marca} ${this.modelo} ${this.año}`);
  }
}

class Carro extends Vehiculo {
  constructor(marca, modelo, año, puertas) {
    super(marca, modelo, año);
    this.puertas = puertas;
  }

  mostrar() {
    console.log(`${this.marca} ${this.modelo} ${this.año} - Puertas: ${this.puertas}`);
  }
}

const carro = new Carro("Toyota", "Corolla", 2020, 4);
carro.mostrar();