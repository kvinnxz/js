const nombreHeroe = prompt("Escribe el nombre del superhéroe (ej: Superman, Batman, Spiderman):");
async function obtenerHeroe(nombre) {
  const link = `https://superheroapi.com/api.php/e0a9058093431524d43be0f9f95e0ac6/search/${nombre}`;

  try {
    const respuesta = await fetch(link);
    const datos = await respuesta.json();

    if (datos.response === "success") {
      const heroe = datos.results[0];
      alert(
        `Nombre: ${heroe.name}\n` +
        `Inteligencia: ${heroe.powerstats.intelligence}\n` +
        `Fuerza: ${heroe.powerstats.strength}\n` +
        `Velocidad: ${heroe.powerstats.speed}`
      );
    } else {
      alert("No se encontró ese superhéroe 😢");
    }
  } catch (error) {
    alert("Error al obtener los datos, revisa la consola");
    console.error(error);
  }
}

// Llamamos a la función si el usuario escribió algo
if (nombreHeroe) {
  obtenerHeroe(nombreHeroe);
} else {
  alert("No escribiste ningún nombre.");
}