const menu = [
  {
    nombre: "Bruschetta Clásica",
    descripcion: "Pan tostado con tomate y albahaca fresca",
    precio: 4500,
    categoria: "Entrada",
  },
  {
    nombre: "Tabla de Quesos",
    descripcion: "Selección de quesos importados con mermelada",
    precio: 7800,
    categoria: "Entrada",
  },
  {
    nombre: "Lomo al Vino Tinto",
    descripcion: "Lomo de res en reducción de vino tinto",
    precio: 15500,
    categoria: "Plato Fuerte",
  },
  {
    nombre: "Pasta Carbonara",
    descripcion: "Pasta con tocino, huevo y queso parmesano",
    precio: 10200,
    categoria: "Plato Fuerte",
  },
  {
    nombre: "Salmón a la Plancha",
    descripcion: "Filete de salmón con vegetales al vapor",
    precio: 13800,
    categoria: "Plato Fuerte",
  },
  {
    nombre: "Tiramisú",
    descripcion: "Postre italiano con café y mascarpone",
    precio: 5200,
    categoria: "Postre",
  },
  {
    nombre: "Cheesecake de Maracuyá",
    descripcion: "Cheesecake cremoso con coulis de maracuyá",
    precio: 4800,
    categoria: "Postre",
  },
  {
    nombre: "Empanadas arregladadas",
    descripcion: "Empanadas rellenas de carne y queso",
    precio: 3500,
    categoria: "Entrada",
  },
];

const reservas = [];

function renderMenu(listaMenu = menu) {
  // Esto obtiene el contenedor donde se mostrarán las cards
  const contenedor = document.getElementById("contenedor-menu");

  // Aquí se limpia el contenido para evitar duplicados
  contenedor.innerHTML = "";

  // Recorremos cada platillo del arreglo recibido
  listaMenu.forEach((plato) => {
    // Crea la columna de Bootstrap
    const columna = document.createElement("div");
    columna.className = "col-md-4";

    // Crea la card del platillo
    const card = document.createElement("div");
    card.className = "card-plato h-100";

    // Nombre del platillo
    const nombre = document.createElement("h3");
    nombre.textContent = plato.nombre;

    // Descripción
    const descripcion = document.createElement("p");
    descripcion.textContent = plato.descripcion;

    // Precio formateado en colones
    const precio = document.createElement("p");
    precio.textContent = new Intl.NumberFormat("es-CR", {
      style: "currency",
      currency: "CRC",
    }).format(plato.precio);

    // Categoría
    const categoria = document.createElement("span");
    categoria.textContent = plato.categoria;

    // Agregamos todos los elementos a la card
    card.appendChild(nombre);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(categoria);

    // Se agrega la card a la columna
    columna.appendChild(card);

    // Se agrega la columna al contenedor principal
    contenedor.appendChild(columna);
  });
}

function filtrarCategoria(categoria) {
  // Si la categoría es "Todos" mostramos todo el menú
  if (categoria === "Todos") {
    renderMenu(menu);
  } else {
    // Filtra únicamente los platillos de la categoría seleccionada
    const menuFiltrado = menu.filter(function (plato) {
      return plato.categoria === categoria;
    });

    renderMenu(menuFiltrado);
  }

  // Aquí obtiene todos los botones de filtro
  const botones = document.querySelectorAll(".filtro");

  // Quita la clase activa de todos
  botones.forEach(function (boton) {
    boton.classList.remove("activo");
  });

  // Agregamos la clase activa al botón seleccionado
  botones.forEach(function (boton) {
    if (boton.textContent.trim() === "Todos" && categoria === "Todos") {
      boton.classList.add("activo");
    }

    if (boton.textContent.trim() === "Entradas" && categoria === "Entrada") {
      boton.classList.add("activo");
    }

    if (
      boton.textContent.trim() === "Platos Fuertes" &&
      categoria === "Plato Fuerte"
    ) {
      boton.classList.add("activo");
    }

    if (boton.textContent.trim() === "Postres" && categoria === "Postre") {
      boton.classList.add("activo");
    }
  });
}

function validarFormulario() {
  // Valores de los campos del formulario
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const fecha = document.getElementById("fecha").value;
  const personas = document.getElementById("personas").value;

  const btn = document.getElementById("btn-reserva");

  // Variables para la validación
  let valido = true;

  // Limpiar errores
  document.getElementById("error-nombre").textContent = "";
  document.getElementById("error-correo").textContent = "";
  document.getElementById("error-fecha").textContent = "";
  document.getElementById("error-personas").textContent = "";

  // Validación de nombre
  const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;

  if (nombre === "") {
    document.getElementById("error-nombre").textContent =
      "El nombre es obligatorio";
    valido = false;
  } else if (nombre.length < 5) {
    document.getElementById("error-nombre").textContent =
      "Debe tener mínimo 5 caracteres";
    valido = false;
  } else if (!regexNombre.test(nombre)) {
    document.getElementById("error-nombre").textContent =
      "Solo se permiten letras y espacios";
    valido = false;
  }

  // Validación de correo electrónico
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (correo === "") {
    document.getElementById("error-correo").textContent =
      "El correo es obligatorio";
    valido = false;
  } else if (!regexCorreo.test(correo)) {
    document.getElementById("error-correo").textContent =
      "Formato de correo inválido";
    valido = false;
  }

  // Validacion para la fecha
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const fechaSeleccionada = new Date(fecha);

  if (fecha === "") {
    document.getElementById("error-fecha").textContent =
      "La fecha es obligatoria";
    valido = false;
  } else if (fechaSeleccionada < hoy) {
    document.getElementById("error-fecha").textContent =
      "No puedes elegir una fecha pasada";
    valido = false;
  }

  // Validacion de personas
  const numPersonas = Number(personas);

  if (personas === "") {
    document.getElementById("error-personas").textContent =
      "Este campo es obligatorio";
    valido = false;
  } else if (numPersonas < 1 || numPersonas > 20) {
    document.getElementById("error-personas").textContent =
      "Debe estar entre 1 y 20 personas";
    valido = false;
  }

  // Botón para enviar el formulario se habilita o deshabilita según la validez del formulario
  btn.disabled = !valido;

  return valido;
}

function agregarReserva() {

  // Datos del formulario
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const personas = Number(document.getElementById("personas").value);
  const comentarios = document.getElementById("comentarios").value.trim();

  // Validación antes de agregar la reserva
  if (!validarFormulario()) {
    return;
  }

  // Objetos de reserva
  const nuevaReserva = {
    nombre,
    correo,
    fecha,
    hora,
    personas,
    comentarios
  };

  // Guardar en el array
  reservas.push(nuevaReserva);

  // Tabla de reservas
  const tabla = document.getElementById("tabla-reservas");

  const fila = document.createElement("tr");
  fila.classList.add("fila-reserva");

  // Resaltar si son 6 o más personas
  if (personas >= 6) {
    fila.style.backgroundColor = "#FFF3CD";
  }

  // Crear columnas
  const colNombre = document.createElement("td");
  colNombre.textContent = nombre;

  const colCorreo = document.createElement("td");
  colCorreo.textContent = correo;

  const colFecha = document.createElement("td");
  colFecha.textContent = fecha;

  const colHora = document.createElement("td");
  colHora.textContent = hora;

  const colPersonas = document.createElement("td");
  colPersonas.textContent = personas;

  // Agregar columnas a la fila
  fila.appendChild(colNombre);
  fila.appendChild(colCorreo);
  fila.appendChild(colFecha);
  fila.appendChild(colHora);
  fila.appendChild(colPersonas);

  // Agregar fila a la tabla
  tabla.appendChild(fila);

  // LSe limpiar el formulario después de agregar la reserva
  document.getElementById("form-reserva").reset();

  // Desactivar botón después de limpiar
  document.getElementById("btn-reserva").disabled = true;

  // Limpiar errores
  document.getElementById("error-nombre").textContent = "";
  document.getElementById("error-correo").textContent = "";
  document.getElementById("error-fecha").textContent = "";
  document.getElementById("error-personas").textContent = "";

  // Actualizar resumen de reservas
  actualizarResumen();
}

function actualizarResumen() {

  // Obtenemos la informacion de los contenedores
  const resumen = document.getElementById("resumen");

  // Limpiar contenido anterior
  resumen.innerHTML = "";

  // Si no hay reservas, mostramos un mensaje
  if (reservas.length === 0) {
    resumen.textContent = "No hay reservas registradas aún.";
    return;
  }

  // Total de las reservas
  const totalReservas = reservas.length;

  // Total de las personas reservadas
  const totalPersonas = reservas.reduce((acumulador, reserva) => {
    return acumulador + reserva.personas;
  }, 0);

  // Reservas con más de 5 personas
  const reservaMayor = reservas.reduce((max, reserva) => {
    return reserva.personas > max.personas ? reserva : max;
  });

  // Creacion del elemento visual
  const titulo = document.createElement("h3");
  titulo.textContent = "Resumen de Reservas";

  const totalR = document.createElement("p");
  totalR.textContent = "Total de reservas: " + totalReservas;

  const totalP = document.createElement("p");
  totalP.textContent = "Total de personas: " + totalPersonas;

  const mayor = document.createElement("p");
  mayor.textContent =
    "Reserva con más personas: " +
    reservaMayor.nombre +
    " (" +
    reservaMayor.personas +
    " personas)";

  // Agregamos los elementos al contenedor de resumen
  resumen.appendChild(titulo);
  resumen.appendChild(totalR);
  resumen.appendChild(totalP);
  resumen.appendChild(mayor);
}

document.addEventListener("DOMContentLoaded", function () {
  renderMenu();
  document.getElementById("form-reserva").addEventListener("input", function () {
    validarFormulario();
  });
});

document.getElementById("form-reserva").addEventListener("submit", function (e) {
  e.preventDefault();
  agregarReserva();
});