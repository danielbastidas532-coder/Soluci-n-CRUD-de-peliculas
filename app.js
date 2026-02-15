//******** VARIABLES GLOBALES ********//
let USUARIOS={
    admin: "admin123",
    usuario: "1234",
    demo: "demo"
};
let usuarioActual= null;
let peliculasGlobales=[];
let peliculaEnEdiccion= null;
//INICIALIZACION DE APP
document.addEventListener("DOMContentLoaded", ()=>{
    inicializarApp(); //Cargar aplicacion
    eventos(); //Cargar eventos
});


function inicializarApp() {
    //cargar usuarios registrados en localStorage
    cargarUsuariosRegistrados();

    //verificar si hay un usuario logeado
    let userLogged=localStorage.getItem("usuarioLogueado");
    if (userLogged) {
        usuarioActual= JSON.parse(userLogged);
        mostrarDashboard();
    }
    
    //Cargar datos de peliculas de ejemplo la primera vez
    if (!localStorage.getItem("peliculas")) {
        cargarDatosEjemplo();
    }

}

function cargarUsuariosRegistrados() {
    //Obtener usuarios de localStorage y agregarlo a la variable USUARIOS
    let usuariosRegistrados= JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
    if (usuariosRegistrados) {
        Object.assign(USUARIOS, usuariosRegistrados);
    }
}


//EVENTOS DEL USUARIO
function eventos() {
    //boton login
    document.querySelector("#formlogin").addEventListener("submit",login);
    //Boton salir
    document.querySelector("#btnSalir").addEventListener("click", logout);
    //Boton register
    document.querySelector("#formRegister").addEventListener("submit",Register);
    //boton guardar
    document.querySelector("#btnGuardarPelicula").addEventListener("click",guardarPelicula);
    //buscador
    document.querySelector("#inputBuscar").addEventListener("input", filtrarPeliculas);
    //Filtrar por genero
    document.querySelector("#selectGenero").addEventListener("change", filtrarPeliculas);
}



function login(e) {
    e.preventDefault();
    let user = document.getElementById("inputUser").value;
    let password = document.getElementById("inputPassword").value;

    if (USUARIOS[user] && USUARIOS[user] === password) {
        usuarioActual = user;
        localStorage.setItem("usuarioLogueado", JSON.stringify(user));
        mostrarDashboard();
        document.querySelector("#formlogin").reset(); // corregido
    } else {
        alert("El usuario o contraseña son incorrectos");
    }
}



function mostrarDashboard() {
    document.querySelector("#loginSection").style.display = "none";
    document.querySelector("#btnEntrar").style.display = "none";
    document.querySelector("#dashboard").style.display = "block";
    document.querySelector("#btnSalir").style.display = "block";
    document.querySelector(".userLogged").textContent = usuarioActual.admin;
    //Cargar peliculas
    cargarPeliculas();
}   



function mostrarLogin() {
    document.querySelector("#loginSection").style.display="flex";
    document.querySelector("#btnEntrar").style.display="block";
    document.querySelector("#dashboard").style.display="none";
    document.querySelector("#btnSalir").style.display="none";
}

function logout() {
    let confirmar=confirm("¿Deseas cerrar sesion?");
    if (confirmar) {
        usuarioActual=null;
        localStorage.removeItem("usuarioLogueado");
        mostrarLogin();
        document.querySelector("#formlogin").reset();
    }
}


function Register(e) {
    e.preventDefault();
    let nombre = document.querySelector("#inputNombre").value.trim();
    let email = document.querySelector("#inputEmail").value.trim();
    let usuario = document.querySelector("#inputUserReg").value.trim();
    let password = document.querySelector("#inputPasswordReg").value.trim();
    let confirmPassword = document.querySelector("#inputConfirmPassword").value.trim();

    //Validacion
    if ( nombre && email && usuario && password && confirmPassword) {
        
            if (usuario.length <4 ) {
        alert("El usuario debe tener minimo 4 caracteres");
        return
    }
    if (password.length <6 ) {
        alert("El usuario debe tener minimo 4 caracteres");
        return
    }
    if (password !== confirmPassword ) {
        alert("Las contraseñas no coinciden");
        return
    }

        //Verificar si usuario existe
        if (USUARIOS[usuario]) {
        alert("El usuario ya existe, por favor elige otro");
        return;
    }
        USUARIOS[usuario] = password; //agregar usuario a la lista
        //Guardar en localStorage
        let usuariosRegistrados= JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
        usuariosRegistrados[usuario]=password;
        localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));

        //Exito
        alert("Usuario "+usuario+" registrado con exito, inicia sesion");

        //Limpiar formulario de registro
        document.querySelector("#formRegister").reset();
        document.querySelector("#login-tab").click();

    }else{
        alert("Por favor complete todos los campos");
        return
    }
    
    if (usuario.length <4 ) {
        alert("El usuario debe tener minimo 4 caracteres");
        return
    }
    if (password.length <6 ) {
        alert("El usuario debe tener minimo 4 caracteres");
        return
    }
    if (password !== confirmPassword ) {
        alert("Las contraseñas no coinciden");
        return
    }
    
}


//PELICULAS DE EJEMPLO

function cargarDatosEjemplo() {
    let peliculasEjemplos=[{
        id:1,
        titulo: "Baby Driver",
        genero: "Accion",
        director: "Edgar Wright",
        ano: 2017,
        calificacion: 9,
        descripcion: "Baby es un chofer especializado en fugas que, enamorado, pretende dejar la vida criminal y empezar de cero con la mujer que ama. Cuando el jefe de una banda de gánsteres le obliga a trabajar para él y la operación fracasa, su vida y la de su chica pasan a estar en peligro.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_xvDFzl-y_OzReOrJNNDsB1rfbdHOGWj9ibNrcwvhiSA5VfvzhIQsFTP6z95NYXXmMZjK8GEInkrjeZjpjTPYnyeZwNa0Qmja1oKG-3qB&s=10"
    },
{
        id:2,
        titulo: "Spiderman",
        genero: "Accion",
        director: "Sam Raimi",
        ano: 2002,
        calificacion: 8,
        descripcion: "Luego de sufrir la picadura de una araña genéticamente modificada, un estudiante de secundaria tímido y torpe adquiere increíbles capacidades como arácnido. Pronto comprenderá que su misión es utilizarlas para luchar contra el mal y defender a sus vecinos.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZurpnDEQqbdvTEh6NxZUABMbhcwf-DdOn1SNYKD6bBNWCi-qZA94JDtFYUF8RYgso4KrrWsjZ0C7No4NgtvqLZPaikcz7emqpzdClcw&s=10"
    },
{
        id:3,
        titulo: "Django",
        genero: "Western",
        director: "Quentin Tarantino",
        ano: 2013,
        calificacion: 9,
        descripcion: "Un ex esclavo une fuerzas con un cazador de recompensas alemán que lo liberó y lo ayuda a buscar a los criminales más buscados del sur de los Estados Unidos, con la esperanza de reencontrarse con su esposa.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdYDb32hrWY14LMMG7Yoips-m4AkwQn37ll_crng7LXx3vP-a1XGvFU07NkMbWdwEqeFucbOOyIVavt4zSwZLpJCiU5_CNnC_NLjUONg&s=10"
    }
];

//Guardar en localStorage
localStorage.setItem("peliculas",JSON.stringify(peliculasEjemplos));

}

//  CARGAR PELICULAS DE EJEMPLO
function cargarPeliculas() {
    let peliculas = localStorage.getItem("peliculas");
    peliculasGlobales = peliculas ? JSON.parse(peliculas) : [];
    //Mostrar en el grid las peliculas
    renderizarGrid(peliculasGlobales);
    renderizarSlider();
}

// Renderizar peliculas
function renderizarGrid(pelis) {
    let grid= document.querySelector("#gridPeliculas");
    let sinResultados= document.querySelector("#sinResultados");

    if(pelis.length === 0){
        grid.innerHTML=""
        sinResultados.style.display="block";
        return;
    }

    sinResultados.style.display="none";
    grid.innerHTML = pelis.map(p=>
    `<div class="col-md-6 col-lg-4 col-xl-3">
        <div class="movie-card">
           <img src="${p.imagen}" class="movie-image"onerror="this.src='https://impactify.io/wp-content/uploads/2024/05/placeholder-5.png'">
           <div class="movie-content" id="movie-content">
           <h5 class="movie-title">${p.titulo}</h5>
           <span class="movie-genero">${p.genero}</span>
           <div class="movie-meta"><b>${p.ano}</b> - ${p.director}</div>
           <div class="movie-raiting"> ⭐ ${p.calificacion}/10 </div>
           <div class="movie-description"> ${p.descripcion} </div>
           <div class="movie-actions">
               <button class="btn btn-info" onclick="verDetalles(${p.id})"><i class="bi bi-eye"></i> Detalles </button>
               <button class="btn btn-warning" onclick="editarPelicula(${p.id})"><i class="bi bi-pencil-square"></i> Editar </button>
               <button class="btn btn-danger" onclick="eliminarPelicula(${p.id})"> <i class="bi bi-trash"></i> Eliminar </button>
           </div>
           </div>
        </div>
    </div>`
    
    ).join("");

}

//Agregar o editar peliculas
function guardarPelicula() {
    //Obtener los datos del formulario
    let titulo= document.querySelector("#inputTitulo").value;
    let genero= document.querySelector("#inputGenero").value;
    let director= document.querySelector("#inputDirector").value;
    let ano= document.querySelector("#inputAno").value;
    let calificacion= document.querySelector("#inputCalificacion").value;
    let descripcion= document.querySelector("#inputDescripcion").value;
    let imagen= document.querySelector("#inputImagen").value;

    //Validar si estamos editando o agregando una nueva peli
    if (peliculaEnEdiccion) {
        //Editando peli
        //Buscar pelicula en el array
        let index=peliculasGlobales.findIndex((p)=>p.id === peliculaEnEdiccion.id);
        //Si se encontro la pelicula guardamos en localStorage
        if (index !== -1) {
            
            peliculasGlobales[index] = {
                ...peliculasGlobales[index], //copiar informacion de pelicula
                titulo,genero,director, ano, calificacion, descripcion, imagen
            }
            alert("Pelicula actualizada con exito")
        }

    }else{
        //Agregando peli
        //Crear objeto para guardar los datos de la nueva peli
        let nuevaPelicula= {
            id: Date.now(),
            titulo,
            genero,
            director,
            ano,
            calificacion,
            descripcion,
            imagen,
            fecha: new Date() 
        }
        //Agregar pelicula a la lista de peliculas
        peliculasGlobales.unshift(nuevaPelicula);
        alert("Pelicula agregada exitosamente 👍");
    }

     //Agregar pelicula al localStorage
        localStorage.setItem("peliculas",JSON.stringify(peliculasGlobales));
        peliculaEnEdiccion=null; //limpiar variable de edicion
        //cargarvpeliculas en el dashboard
        cargarPeliculas();

        //Cerrar o esconder modal
        bootstrap.Modal.getInstance(document.querySelector("#modalAdd")).hide();
        //Borrar datos del modal
        document.querySelector("#formPelicula").reset();
}


function editarPelicula(id) {
    //Encontrar la peli para editarla
    let pelicula= peliculasGlobales.find((p)=>p.id === id);
    //si se encontro pelicula llenamos el formulario
    if (pelicula) {
        peliculaEnEdiccion = pelicula; //Actualizar la variable global
        //llenar los campos del formulario

         document.querySelector("#inputTitulo").value = pelicula.titulo;
         document.querySelector("#inputGenero").value = pelicula.genero;
         document.querySelector("#inputDirector").value = pelicula.director;
         document.querySelector("#inputAno").value = pelicula.ano;
         document.querySelector("#inputCalificacion").value = pelicula.calificacion;
         document.querySelector("#inputDescripcion").value = pelicula.descripcion;
         document.querySelector("#inputImagen").value = pelicula.imagen;
         //Cambiar titulo del modal
         document.querySelector("#modalAddLabel").textContent="Editar Pelicula"

         //Mostrar modal
         let modal = new bootstrap.Modal(document.querySelector("#modalAdd"));
         modal.show();

    }
}


//Eliminar pelicula
function eliminarPelicula(id) {
    //Confirmar si desea elminar la peli
    let confirmar= confirm("¿Deseas eliminar esta pelicula?");
    if (confirmar) {
        //Buscar o filtrar las peliculas que no tengan el id
        peliculasGlobales = peliculasGlobales.filter((p)=> p.id !== id);
        //guardar las peliculas restantes en localStorage
        localStorage.setItem("peliculas",JSON.stringify(peliculasGlobales));
        //Actuar el dashboard
        cargarPeliculas();
        //Mostrar confirmacion de eliminacion
        alert("Pelicula eliminada con exito👍");
    }
}


//Ver detalles de peliculas

function verDetalles(id) {
    //Encontrar la peli para ver los detalles
    let pelicula= peliculasGlobales.find((p)=>p.id === id);

    //si la encontro
    if (pelicula) {
        document.querySelector("#detallesTitulo").textContent=pelicula.titulo;
        document.querySelector("#detallesGenero").textContent=pelicula.genero;
        document.querySelector("#detallesDirector").textContent=pelicula.director;
        document.querySelector("#detallesAno").textContent=pelicula.ano;
        document.querySelector("#detallesCalificacion").textContent=pelicula.calificacion;
        document.querySelector("#detallesDescripcion").textContent=pelicula.descripcion;
        document.querySelector("#detallesImagen").src=pelicula.imagen;

        //Mostrar modal
         let modal = new bootstrap.Modal(document.querySelector("#ModalDetalles"));
         modal.show();

    }
}


//Funcion para renderizarSlider
function renderizarSlider() {
    let carrusel = document.querySelector("#sliderPeliculas");
    carrusel.innerHTML="";
    //Mostrar peliculas recientes
    let recientes = peliculasGlobales.slice(0, 5);
    recientes.forEach((p)=>{
        let card = document.createElement("div");
        card.className="slider-movie-card";
        card.innerHTML= `
           <img src="${p.imagen}" onerror=onerror="this.src='https://impactify.io/wp-content/uploads/2024/05/placeholder-5.png'>
           <div class="slider-movie-info">
               <h6>${p.titulo}</h6>
               <small class="text-muted">${p.ano}</small>
           </div>
           `;
           card.addEventListener("click", ()=>verDetalles(p.id) );
           carrusel.appendChild(card);
    })
}

//movimiento en scroll

function scrollSlider(direccion) {
    let slider = document.querySelector("#carruselMovies");
    let scroll = 200;
    slider.scrollBy({
          left: direccion*scroll,
          behavior: "smooth"
    });
}

//Filtrar peliculas
function filtrarPeliculas() {
    let texto = document.querySelector("#inputBuscar").value.toLowerCase().trim();
    let genero = document.querySelector("#selectGenero").value;

    let filtradas = peliculasGlobales.filter(p => {

        let coincideTexto =
            p.titulo.toLowerCase().includes(texto) ||
            p.director.toLowerCase().includes(texto) ||
            p.descripcion.toLowerCase().includes(texto);

        let coincideGenero =
            genero === "" || p.genero === genero;

        return coincideTexto && coincideGenero;
    });

    renderizarGrid(filtradas);
}
