class Persona {
  constructor(nombre, edad, pais) {
    this.nombre = nombre;
    this.edad = edad;
    this.pais = pais;
  }

  mostrarDetalles() {
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, País: ${this.pais}`);
  }
}

const p1 = new Persona("Sebastian", 18, "Colombia");
const p2 = new Persona("Ana", 30, "México");

p1.mostrarDetalles();
p2.mostrarDetalles();