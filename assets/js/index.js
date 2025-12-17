// Esperamos a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", function () {

  const boton = document.getElementById("btnIniciar");

  boton.addEventListener("click", function () {

    class Libro {
      constructor(titulo, autor, estado) {
        this.titulo = titulo;
        this.autor = autor;
        this.estado = estado;
      }

      mostrarInfo() {
        console.log(`El libro "${this.titulo}" de ${this.autor} se encuentra ${this.estado}.`);
      }
    }

    // Array para almacenar los libros
    let inventario = [];

    // Bucle interactivo para agregar libros
    let continuar = true;
    while (continuar) {
      const titulo = prompt("Ingrese el título del libro:");
      if (titulo === null || titulo.trim() === "") {
        alert("El título es obligatorio. Intenta de nuevo.");
        continue;
      }

      const autor = prompt("Ingrese el autor del libro:");
      if (autor === null || autor.trim() === "") {
        alert("El autor es obligatorio. Intenta de nuevo.");
        continue;
      }

      const estado = prompt('Ingrese el estado del libro (ej: "Disponible" o "Prestado"):');
      if (estado === null || estado.trim() === "") {
        alert("El estado es obligatorio. Intenta de nuevo.");
        continue;
      }

      const nuevoLibro = new Libro(titulo.trim(), autor.trim(), estado.trim());
      inventario.push(nuevoLibro);

      continuar = confirm("¿Desea agregar otro libro?");
    }

    // Mostrar el inventario en la consola
    console.log("--- Inventario de la Biblioteca ---");
    for (let libro of inventario) {
      libro.mostrarInfo();
    }

    alert(`¡Proceso completado!\nSe agregaron ${inventario.length} libro(s).\nAbre la consola (F12) para ver el inventario completo.`);
  });
});