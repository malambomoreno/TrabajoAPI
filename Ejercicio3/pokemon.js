const listaPokemon = document.querySelector("#listaPokemon"); // Selecciona el contenedor donde se mostrarán los Pokémon
const botonesHeader = document.querySelectorAll(".btn-header"); // Selecciona todos los botones del header para agregarles eventos de clic
const btnBuscar = document.getElementById("btnBuscar"); // Selecciona el botón de búsqueda para agregarle un evento de clic
let URL = "https://pokeapi.co/api/v2/pokemon/"; // URL base de la API de Pokémon para obtener información de cada Pokémon por su ID

for (let i = 1; i <= 151; i++) { // el ciclo for se ejecuta desde 1 hasta 151 para obtener los primeros 151 Pokémon
    fetch(URL + i) // realiza el llamado a la API concatenando la URL base con el número del Pokémon actual
        .then((response) => response.json()) // convierte la respuesta de la API a formato JSON
        .then(data => mostrarPokemon(data)) // llama a la función mostrarPokemon pasando los datos obtenidos de la API para mostrar la información del Pokémon en la página
}

function mostrarPokemon(poke) { // función que recibe un objeto "poke" con la información de un Pokémon y se encarga de crear y mostrar su tarjeta en la página

    let tipos = poke.types.map((type) => `<p class="${type.type.name} tipo">${type.type.name}</p>`); // mapea los tipos del Pokémon y crea un elemento HTML para cada tipo con su respectiva clase CSS
    tipos = tipos.join(''); // une los elementos HTML de los tipos en una sola cadena para insertarla en la tarjeta del Pokémon

    let pokeId = poke.id.toString(); // convierte el ID del Pokémon a una cadena de texto para poder formatearlo con ceros a la izquierda si es necesario
    if (pokeId.length === 1) { // si el ID del Pokémon tiene una longitud de 1, se le agregan dos ceros a la izquierda para mantener un formato uniforme en la visualización
        pokeId = "00" + pokeId; 
    } else if (pokeId.length === 2) { // si el ID del Pokémon tiene una longitud de 2, se le agrega un cero a la izquierda para mantener un formato uniforme en la visualización
        pokeId = "0" + pokeId;
    }


    const div = document.createElement("div");
    div.classList.add("pokemon");
    div.classList.add(poke.types[0].type.name);
    div.innerHTML = ` 
        <p class="pokemon-id-back">#${pokeId}</p>
        <div class="pokemon-imagen">
            <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
        </div>
        <div class="pokemon-info">
            <div class="nombre-contenedor">
                <p class="pokemon-id">#${pokeId}</p>
                <h2 class="pokemon-nombre">${poke.name}</h2>
            </div>
            <div class="pokemon-tipos">
                ${tipos}
            </div>
            <div class="pokemon-stats">
                <p class="stat">${poke.height}m</p>
                <p class="stat">${poke.weight}kg</p>
            </div>
        </div>
    `; // establece el contenido HTML del div con la información del Pokémon, incluyendo su ID, imagen, nombre, tipos y estadísticas de altura y peso
    listaPokemon.append(div); // agrega el div con la tarjeta del Pokémon al contenedor principal "listaPokemon" para mostrarlo en la página
}

botonesHeader.forEach(boton => boton.addEventListener("click", (event) => { // agrega un evento de clic a cada botón del header para filtrar los Pokémon según el tipo seleccionado o mostrar todos los Pokémon si se hace clic en el botón "Ver todos"
    const botonId = event.currentTarget.id; // obtiene el ID del botón que fue clickeado para determinar qué tipo de Pokémon mostrar o si se deben mostrar todos los Pokémon

    listaPokemon.innerHTML = ""; // limpia el contenido del contenedor "listaPokemon" para eliminar las tarjetas de los Pokémon que se estaban mostrando antes de mostrar los nuevos Pokémon filtrados o todos los Pokémon nuevamente

    for (let i = 1; i <= 151; i++) { // el ciclo for se ejecuta desde 1 hasta 151 para obtener los primeros 151 Pokémon y aplicar el filtro según el tipo seleccionado o mostrar todos los Pokémon
        fetch(URL + i) // realiza el llamado a la API concatenando la URL base con el número del Pokémon actual para obtener su información
            .then((response) => response.json()) // convierte la respuesta de la API a formato JSON para poder trabajar con los datos del Pokémon
            .then(data => { // recibe los datos del Pokémon y se encarga de mostrarlo en la página si cumple con el filtro seleccionado o si se seleccionó mostrar todos los Pokémon

                if(botonId === "ver-todos") {// si el ID del botón es "ver-todos", se llama a la función mostrarPokemon para mostrar la tarjeta de cada Pokémon sin aplicar ningún filtro
                    mostrarPokemon(data); // muestra la tarjeta del Pokémon sin aplicar ningún filtro
                } else { // si el ID del botón no es "ver-todos", se verifica si el Pokémon actual tiene el tipo seleccionado por el usuario para mostrarlo solo si cumple con ese filtro
                    const tipos = data.types.map(type => type.type.name); // mapea los tipos del Pokémon actual y crea un array con los nombres de los tipos para verificar si el Pokémon cumple con el filtro seleccionado por el usuario
                    if (tipos.some(tipo => tipo.includes(botonId))) { // verifica si alguno de los tipos del Pokémon actual incluye el ID del botón seleccionado por el usuario para determinar si se debe mostrar la tarjeta de ese Pokémon
                        mostrarPokemon(data); // muestra la tarjeta del Pokémon solo si cumple con el filtro seleccionado por el usuario, es decir, si alguno de sus tipos incluye el ID del botón seleccionado
                    }
                }

            })
    }
})) 

btnBuscar.addEventListener("click", obtenerpokemon); // agrega un evento de clic al botón de búsqueda para llamar a la función obtenerpokemon que se encarga de buscar y mostrar la información de un Pokémon específico ingresado por el usuario en el campo de búsqueda


async function obtenerpokemon() { // función asincrónica que se encarga de obtener la información de un Pokémon específico ingresado por el usuario en el campo de búsqueda y mostrarlo en la página
    const inputPokemon = document.getElementById("inputPokemon"); // selecciona el campo de entrada donde el usuario ingresa el nombre o ID del Pokémon que desea buscar
    const respuesta = await fetch(URL + inputPokemon.value.toLowerCase()); // realiza el llamado a la API concatenando la URL base con el valor ingresado por el usuario en el campo de búsqueda, convirtiéndolo a minúsculas para asegurar que la búsqueda sea insensible a mayúsculas
    if (respuesta.ok) { // verifica si la respuesta de la API fue exitosa (código de estado HTTP 200-299) para proceder a mostrar la información del Pokémon buscado
        const data = await respuesta.json(); // convierte la respuesta de la API a formato JSON para poder trabajar con los datos del Pokémon buscado
        listaPokemon.innerHTML = ""; // limpia el contenido del contenedor "listaPokemon" para eliminar las tarjetas de los Pokémon que se estaban mostrando antes de mostrar la tarjeta del Pokémon buscado
        mostrarPokemon(data); // llama a la función mostrarPokemon pasando los datos obtenidos de la API para mostrar la información del Pokémon buscado en la página
    } else { // si la respuesta de la API no fue exitosa, se muestra un mensaje de error al usuario indicando que el Pokémon no fue encontrado o que hubo un problema con la búsqueda
        alert("Pokémon no encontrado. Por favor, ingresa un nombre o ID válido."); // muestra una alerta al usuario indicando que el Pokémon no fue encontrado o que hubo un problema con la búsqueda, sugiriendo ingresar un nombre o ID válido para realizar la búsqueda correctamente
    }

    
}