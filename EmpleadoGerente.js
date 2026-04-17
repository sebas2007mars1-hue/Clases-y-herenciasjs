class Empleado {
  constructor(nombre, salario) {
    this.nombre = nombre;
    this.salario = salario;
  }

  salarioAnual() {
    return this.salario * 12;
  }
}

class Gerente extends Empleado {
  constructor(nombre, salario, departamento) {
    super(nombre, salario);
    this.departamento = departamento;
  }

  salarioAnual() {
    return (this.salario * 12) + 2000; // bono
  }
}

const g1 = new Gerente("Ana", 2000, "Ventas");
const g2 = new Gerente("Luis", 2500, "TI");

console.log(g1.salarioAnual());
console.log(g2.salarioAnual());