const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const container = document.querySelector('.container');

// Variable para controlar el crecimiento del botón 'Sí'
let tamañoBotonSi = 1; 

function huirBoton() {
    // Cambiamos a posición absoluta para que el botón pueda moverse por toda la pantalla
    btnNo.style.position = 'absolute';
    
    // Obtenemos el ancho y alto de la ventana visible
    const anchoVentana = window.innerWidth;
    const altoVentana = window.innerHeight;
    
    // Obtenemos las dimensiones del botón para que no se salga de los bordes
    const anchoBoton = btnNo.offsetWidth;
    const altoBoton = btnNo.offsetHeight;
    
    // Calculamos coordenadas X y Y aleatorias
    const randomX = Math.floor(Math.random() * (anchoVentana - anchoBoton));
    const randomY = Math.floor(Math.random() * (altoVentana - altoBoton));
    
    // Aplicamos las nuevas coordenadas
    btnNo.style.left = `${randomX}px`;
    btnNo.style.top = `${randomY}px`;

    // Lógica clave: El botón "Sí" crece un 20% en cada intento
    tamañoBotonSi += 0.2; 
    btnYes.style.transform = `scale(${tamañoBotonSi})`;
    
    // Opcional: asegurarnos de que el botón verde se mantenga encima si crece mucho
    btnYes.style.zIndex = "10"; 
}

// El botón rojo huye si lo intentan clickear o si le pasan el mouse
btnNo.addEventListener('click', huirBoton);
btnNo.addEventListener('mouseenter', huirBoton);

// Lo que pasa cuando eligen la respuesta correcta:
btnYes.addEventListener('click', () => {
    container.innerHTML = `
        <h2 style="color: #333; margin-bottom: 20px;">YEEEIII</h2>
        
        <video width="100%" style="border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" autoplay loop>
            <source src="happycat.mp4" type="video/mp4">
        </video>
    `;
});