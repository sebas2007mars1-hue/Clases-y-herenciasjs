class Banco {
  constructor(nombre) {
    this.nombre = nombre;
    this.sucursales = [];
  }

  agregarSucursal(s) {
    this.sucursales.push(s);
  }

  eliminarSucursal(s) {
    this.sucursales = this.sucursales.filter(x => x !== s);
  }

  mostrarSucursales() {
    console.log(this.sucursales);
  }
}

const banco = new Banco("Mi Banco");
banco.agregarSucursal("Centro");
banco.agregarSucursal("Norte");
banco.eliminarSucursal("Centro");

banco.mostrarSucursales();