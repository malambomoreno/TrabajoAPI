//variables globales
let busqueda = document.getElementById("buscar"); //selectores de los elementos del DOM
let inputCiudad = document.getElementById("inputCiudad"); //  esto selecciona el input
let btemperatura = document.getElementById("temperatura"); //esto selecciona el elemento donde se mostrará la temperatura
let bdescripcion = document.getElementById("descripcion"); //esto selecciona el elemento donde se mostrará la descripción del clima
let bhumedad = document.getElementById("humedad"); //esto selecciona el elemento donde se mostrará la humedad
let bviento = document.getElementById("viento"); //esto selecciona el elemento donde se mostrará la velocidad del viento
let bcuidad = document.getElementById("ciudad"); //esto selecciona el elemento donde se mostrará el nombre de la ciudad

//funcion para boton buscar
busqueda.addEventListener("click", function () { //evento click para el boton buscar y una funcion anonima para ejecutar el codigo
    let ciudad = inputCiudad.value.trim(); //obtener el valor del input de la ciudad
    console.log(ciudad);  // ✅ imprime el texto que escribió el usuario
    obtenerClima(ciudad); //llama a la funcion obtenerClima con la ciudad 
});

//funcion para obtener el clima de la ciudad
async function obtenerClima(ciudad) { //funcion asincrona para obtener el clima de la ciudad
    try {
        
        let respuesta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=52fcf1adc4191bc953c3067cff5e02f0&units=metric&lang=es`); //espera a que se resuelva la promesa de la llamada a la API y obtiene la respuesta
        let datos = await respuesta.json(); //espera a que se resuelva la promesa y convierte la respuesta a json
        if (datos.cod === 200) { //validacion para verificar si el usuario no ha ingresado una ciudad
        btemperatura.textContent = datos.main.temp; //muestra la temperatura en el elemento correspondiente, es decir el valor de temp dentro del objeto main
        bdescripcion.textContent = datos.weather[0].description; //muestra la descripcion del clima en el elemento correspondiente, es decir el primer elemento del array weather
        bhumedad.textContent = datos.main.humidity; //muestra la humedad en el elemento correspondiente en el valor de humidity dentro del objeto main
        bviento.textContent = datos.wind.speed; //muestra la velocidad del viento en el elemento correspondiente
        bcuidad.textContent = datos.name; //muestra el nombre de la ciudad en el elemento correspondiente, es decir el valor de name dentro del objeto datos
        console.log(datos); //imprime los datos obtenidos del clima
        } else {
            alert("Por favor, ingresa el nombre de una ciudad."); //si el usuario no ingresa una ciudad, muestra una alerta
        }
    } catch (error) {
        console.error("Error al obtener el clima:", error); //manejo de errores
    }   
}

