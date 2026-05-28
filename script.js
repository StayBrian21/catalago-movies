//console.log("El elemento encontrado en el DOM es:", contenedorPeliculas);
/* Aqui se utiliza la APIKEY de la API omd(peliculas) y los elementos del index que vamos a utilizar  */
const API_KEY = '9afc52cb';
const botonBuscar = document.getElementById('btn-buscar');
const inputBusqueda = document.getElementById('input-busqueda');
const contenedorPeliculas = document.getElementById('contenedor-peliculas');

/* Escuchamos el evento del boton al hacer clic */
botonBuscar.addEventListener('click', () => {
    const textoBuscado = inputBusqueda.value.trim();
    if (textoBuscado === "") {
        alert("Por favor, ingresa el nombre de una película.");
        return;
    }

    /* Llamamos a la funcion de buscar peliculas */
    buscarPeliculas(textoBuscado);
});

//Tambien podemos escuchar el evento de presionar Enter en el input de busqueda para hacer la busqueda mas fluida
inputBusqueda.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        botonBuscar.click(); //Simulamos el clic en el boton de buscar
    }
});

//Funcion para conectarse a la API
async function buscarPeliculas(nombrePelicula) {
    try {
        //Limpiamos la pantalla anterior y mostramos un texto de carga
        contenedorPeliculas.innerHTML = "<p>Buscando peliculas...</p>";

        //Hacemos la peticion HTTP a la API usando Fetch
        const url = `https://www.omdbapi.com/?apikey=9afc52cb&s=${nombrePelicula}`;
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        //Limpiamos el mensaje de carga
        contenedorPeliculas.innerHTML = "";

        //Si la API nos responde que no encontro nada, manejamos el error visualmente
        if (datos.Response === "False") {
            contenedorPeliculas.innerHTML = `<p class="error">No se encontraron peliculas con el nombre ${nombrePelicula}".</p>`;
            return;
        }

        //Si la API responde con resultados, los mostramos en pantalla
        datos.Search.forEach(pelicula => {
            //Se verifica si la api confirmo que no tiene portada
            const tienePoster = pelicula.Poster && pelicula.Poster !== "N/A";

            //Si tiene poster, ponemos la etiqueta img con un truco en el onerror
            //Si la imagen falla en vivo, 'this.style.display=none' la vuelve invisible para que no deje el icono roto
            //y 'this.nextElemntSibling' enciende automaticamente la caja elegante de reemplazo
            const contenedorImagen = tienePoster ? `<img src="${pelicula.Poster}" alt="${pelicula.Title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
                : '';

            //Esta es la caja elegante
            const posterReemplazoHTML = `
                <div class="poster-reemplazo" style="${tienePoster ? 'display: none;' : 'display: flex;'}">
                    <i class="fa-solid fa-film"></i>
                    <span>Sin Poster</span>
                </div>
            `;

            //Creamos el HTML de la tarjeta usando template literals
            const tarjetaHTML = `
                <div class="tarjeta-pelicula">
                    <div class="wrapper-imagen">
                        ${contenedorImagen}
                        ${posterReemplazoHTML}
                    </div>
                    <h3>${pelicula.Title}</h3>
                    <p>Año: ${pelicula.Year}</p>
                </div>
            `;

            //Metemos la tarjeta en el contenedor de la pagina
            contenedorPeliculas.innerHTML += tarjetaHTML;
        });

    } catch (error) {
        //Si hay un error en la peticion, lo mostramos en consola y visualmente
        console.error("Error al buscar peliculas:", error);
        contenedorPeliculas.innerHTML = "<p>Ocurrió un error al buscar las peliculas. Por favor, intenta de nuevo más tarde.</p>";
    }
}
