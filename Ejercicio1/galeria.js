let galeria = document.querySelector('.galeria'); // Seleccionamos el contenedor de la galería y lo guardamos en una variable

async function cargarImagenes() { // Creamos una función asíncrona para cargar las imágenes y poder usar el await
 try { // Usamos un bloque try-catch para manejar posibles errores en la petición a la API y en la manipulación del DOM
    let respuesta = await fetch('https://picsum.photos/v2/list?limit=10'); // Hacemos una petición a la API para obtener las imágenes y esperamos la respuesta con el await
    let fotos = await respuesta.json(); // Convertimos la respuesta a formato JSON y esperamos a que se complete la conversión con el await
    fotos.forEach(function(foto) { // Recorremos el array de fotos con un forEach y por cada foto hacemos lo siguiente, recibiendo cada foto como un parámetro de la función
    let tarjeta = document.createElement('div'); // Creamos un elemento de div para cada foto
    let imagen = document.createElement('img'); // Creamos un elemento de imagen para cada foto
    imagen.width = 200;
    imagen.height = 150;
    imagen.src = foto.download_url; // Asignamos la URL de la miniatura de la foto al atributo src del elemento de imagen
    let titulo = document.createElement('p'); // Creamos un elemento de párrafo para el título de cada foto
    titulo.textContent = foto.author; // Asignamos el título de la foto al contenido del elemento de párrafo
    tarjeta.appendChild(imagen); //  mete la imagen dentro del div galeria
    tarjeta.appendChild(titulo); // mete el título dentro del div galeria
    galeria.appendChild(tarjeta); // mete el div galeria dentro del contenedor de la galería

    console.log(foto.author); // Imprimimos el título de cada foto en la consola para verificar que se han recibido correctamente
});
    console.log(fotos); // imprime los datos convertidos // Imprimimos la respuesta en la consola para verificar que se ha recibido correctamente
 } catch (error) { // Si hay un error en la petición a la API o en la manipulación del DOM, lo capturamos y lo manejamos aquí
    console.error('Error al cargar las imágenes:', error); // Si hay un error, lo mostramos en la consola
  }
}
cargarImagenes(); // Llamamos a la función para cargar las imágenes al cargar la página


