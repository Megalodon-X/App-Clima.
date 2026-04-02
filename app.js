// --- 1. LAS CREDENCIALES ---
// Reemplazá el texto adentro de las comillas con tu llave real
let llaveMagica = "a629cad22dc2d6e79773985b5dbf377e"; 

// --- 2. LOS CABLES ---
let inputCiudad = document.getElementById("input-ciudad");
let botonBuscar = document.getElementById("boton-buscar");
let divResultado = document.getElementById("resultado");

console.log("Sistema listo y llave cargada 😎");

// --- 3. EL BOTÓN ESCUCHA ---
botonBuscar.addEventListener("click", buscarClima);

// (Opcional pero recomendado: ¡El truco del Enter para los vagos!)
inputCiudad.addEventListener("keyup", function(evento) {
    if (evento.key === "Enter") {
        buscarClima();
    }
});

// --- 4. LA ACCIÓN: EL MOZO VIAJA AL SATÉLITE ---
function buscarClima() {
    let ciudadBuscada = inputCiudad.value; 

    // ATENCIÓN ACÁ: Usamos comillas mágicas (`) para armar el link VIP
    // Le pasamos la ciudad, tu llave, pedimos Celsius (metric) y español (es)
    let urlDeLaAPI = `https://api.openweathermap.org/data/2.5/weather?q=${ciudadBuscada}&appid=${llaveMagica}&units=metric&lang=es`;

    console.log("Buscando el clima en: " + ciudadBuscada + "...");

    // MANDAMOS AL MOZO
    fetch(urlDeLaAPI)
        .then(function(respuesta) {
            return respuesta.json(); // Abrimos el paquete
        })
        .then(function(datos) {
            // Si el satélite no encuentra la ciudad (Error 404), cortamos acá
            if (datos.cod === "404") {
                divResultado.innerHTML = `<p style="color: red;">❌ Ciudad no encontrada</p>`;
                return; // Este return hace que el código no siga leyendo para abajo
            }

            // 1. EXTRAEMOS LA INFO DEL PAQUETE
            let temperatura = Math.round(datos.main.temp); 
            let humedad = datos.main.humidity;
            let descripcion = datos.weather[0].description;
            let nombreLugar = datos.name;
            
            // 2. BUSCAMOS EL DIBUJITO OFICIAL DEL CLIMA
            let codigoIcono = datos.weather[0].icon;
            let urlIcono = `https://openweathermap.org/img/wn/${codigoIcono}@2x.png`;

            // 3. EMPLATAMOS EN NUESTRA TARJETA HTML VIP
            divResultado.innerHTML = `
                <h2>${nombreLugar}</h2>
                <img src="${urlIcono}" alt="Icono del clima">
                <h1 style="font-size: 48px; margin: 10px 0;">${temperatura}°C</h1>
                <p style="text-transform: capitalize; font-size: 18px; color: #555;">${descripcion}</p>
                <p style="color: #007BFF; font-weight: bold;">💧 Humedad: ${humedad}%</p>
            `;
        })
        .catch(function(error) {
            // El viejo y querido escudo por si se corta el Internet
            divResultado.innerHTML = `<p>Error de conexión 📡</p>`;
        });
    }