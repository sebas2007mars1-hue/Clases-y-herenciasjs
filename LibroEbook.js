class Libro {
  constructor(titulo, autor, año) {
    this.titulo = titulo;
    this.autor = autor;
    this.año = año;
  }

  mostrar() {
    console.log(`${this.titulo} - ${this.autor} (${this.año})`);
  }
}

class Ebook extends Libro {
  constructor(titulo, autor, año, precio) {
    super(titulo, autor, año);
    this.precio = precio;
  }

  mostrar() {
    console.log(`${this.titulo} - ${this.autor} (${this.año}) - $${this.precio}`);
  }
}

const ebook = new Ebook("JavaScript", "Autor X", 2023, 50);
ebook.mostrar();