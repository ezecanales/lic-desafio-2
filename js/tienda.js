"use strict";

// Traducciones al español del catálogo proporcionado en products.json
const TRADUCCIONES_PRODUCTOS = {
  1: {
    title: "Mochila Fjällräven Foldsack n.º 1 para laptops de hasta 15 pulgadas",
    description: "La mochila ideal para el día a día y las caminatas por el bosque. Guarda tu laptop (de hasta 15 pulgadas) en el compartimento acolchado y lleva contigo todo lo que necesitas."
  },
  2: {
    title: "Camiseta casual premium de corte ajustado para hombre",
    description: "Camiseta ligera y suave de corte ajustado, con mangas raglán en contraste y cuello Henley con tres botones. Su confección resistente y cuello redondo ofrecen comodidad para el uso diario y un estilo casual."
  },
  3: {
    title: "Chaqueta de algodón para hombre",
    description: "Una excelente prenda de abrigo para primavera, otoño e invierno. Ideal para trabajar, caminar, acampar, escalar, andar en bicicleta o viajar. También es una buena opción de regalo para familiares."
  },
  4: {
    title: "Prenda casual de corte ajustado para hombre",
    description: "El color puede variar ligeramente entre la pantalla y el producto real. Las medidas pueden variar según la complexión; consulta la información detallada de tallas antes de elegir."
  },
  5: {
    title: "Pulsera de cadena Naga con dragón en oro y plata, John Hardy",
    description: "De la colección Legends, inspirada en el dragón mítico del agua que protege la perla del océano. Llévala hacia adentro como símbolo de amor y abundancia, o hacia afuera como símbolo de protección."
  },
  6: {
    title: "Anillo petite de oro macizo con micropavé",
    description: "Satisfacción garantizada. Puedes devolver o cambiar tu pedido dentro de los 30 días. Diseñado y vendido por Hafeez Center, en Estados Unidos."
  },
  7: {
    title: "Anillo de compromiso tipo solitario con baño de oro blanco",
    description: "Un clásico anillo solitario de diamante para compromiso. Un regalo especial para celebrar compromisos, bodas, aniversarios o San Valentín."
  },
  8: {
    title: "Aretes tipo túnel de acero inoxidable con acabado en oro rosa",
    description: "Aretes expansores tipo túnel con doble abertura y acabado en oro rosa. Fabricados en acero inoxidable 316L."
  },
  9: {
    title: "Disco duro externo portátil WD Elements de 2 TB, USB 3.0",
    description: "Compatible con USB 3.0 y USB 2.0 para transferencias rápidas y gran capacidad. Formateado en NTFS y compatible con Windows 10, 8.1 y 7. Es posible que sea necesario reformatearlo; la compatibilidad depende del equipo y del sistema operativo."
  },
  10: {
    title: "SSD interno SanDisk SSD PLUS de 1 TB, SATA III",
    description: "Una actualización sencilla para acelerar el inicio, el apagado y la apertura de aplicaciones. Ofrece un equilibrio entre rendimiento y confiabilidad, con velocidades de lectura y escritura de hasta 535/450 MB/s. El rendimiento puede variar según el equipo y las aplicaciones."
  },
  11: {
    title: "SSD Silicon Power A55 de 256 GB, 3D NAND y caché SLC",
    description: "La memoria flash 3D NAND ofrece transferencias rápidas y mejora el rendimiento del sistema. La caché SLC aumenta el rendimiento y la vida útil. Su diseño delgado de 7 mm es adecuado para ultrabooks y portátiles delgados. Incluye compatibilidad con TRIM, recolección de basura, RAID y ECC."
  },
  12: {
    title: "Disco duro externo portátil WD de 4 TB para PlayStation 4",
    description: "Amplía el almacenamiento de tu PS4 y juega donde quieras. Es fácil de configurar, tiene un diseño elegante y gran capacidad. Incluye una garantía limitada del fabricante de 3 años."
  },
  13: {
    title: "Monitor Acer SB220Q bi IPS Full HD de 21,5 pulgadas",
    description: "Pantalla panorámica IPS Full HD de 21,5 pulgadas con tecnología Radeon FreeSync. Diseño ultradelgado sin marco, frecuencia de actualización de 75 Hz, respuesta de 4 ms y conexión HDMI. Relación de aspecto 16:9, brillo de 250 nits y ángulos de visión de 178°."
  },
  14: {
    title: "Monitor curvo Samsung CHG90 QLED superultraancho de 49 pulgadas",
    description: "Monitor curvo superultraancho QLED de 49 pulgadas y relación 32:9, con dos áreas de trabajo equivalentes a monitores de 27 pulgadas. Cuenta con tecnología Quantum Dot, HDR y calibración de fábrica. Su frecuencia de 144 Hz y respuesta de 1 ms ayudan a reducir el desenfoque y el retraso de entrada."
  },
  15: {
    title: "Chaqueta de snowboard 3 en 1 para mujer",
    description: "Chaqueta de poliéster con forro polar cálido, extraíble y suave al contacto con la piel. Tiene cuello alto, capucha y puños ajustables, dos bolsillos para las manos, dos en el pecho y uno interior. Su diseño desmontable permite usar las capas juntas o por separado en distintas temporadas."
  },
  16: {
    title: "Chaqueta motera de cuero sintético con capucha desmontable",
    description: "Chaqueta de cuero sintético con forro de poliéster y detalles de algodón. Incluye dos bolsillos delanteros, capucha desmontable, botones en la cintura y costuras decorativas laterales. Lavar a mano; no usar blanqueador, secadora ni plancha."
  },
  17: {
    title: "Impermeable cortavientos a rayas para mujer",
    description: "Prenda ligera para viajes o uso casual, con mangas largas, capucha y cintura ajustable con cordón. Tiene cierre frontal de botones y cremallera, forro a rayas, dos bolsillos laterales y capucha forrada de algodón con cordones ajustables."
  },
  18: {
    title: "Blusa de manga corta y cuello barco para mujer",
    description: "Confeccionada con 95 % rayón y 5 % elastano. Fabricada en Estados Unidos o importada. Su tela ligera y elástica brinda comodidad; tiene acabado acanalado en las mangas y el escote, y costura doble en el dobladillo."
  },
  19: {
    title: "Camiseta deportiva de manga corta para mujer",
    description: "Confeccionada en poliéster ligero y transpirable, con tela que ayuda a evacuar la humedad. Es lavable a máquina y preencogida. Su cuello en V, corte cómodo y silueta ligeramente ajustada ofrecen comodidad y un estilo femenino."
  },
  20: {
    title: "Camiseta casual de algodón de manga corta para mujer",
    description: "Camiseta casual de 95 % algodón y 5 % elastano, con manga corta, cuello en V y estampado de letras. Suave y ligeramente elástica. Adecuada para la oficina, la playa, la escuela, el hogar o la calle, durante cualquier temporada."
  }
};

const TRADUCCIONES_CATEGORIAS = {
  "men's clothing": "Ropa de hombre",
  "women's clothing": "Ropa de mujer",
  jewelery: "Joyería",
  electronics: "Electrónica"
};

// ===== Utilidades de formato y validación =====
function redondearMoneda(valor) {
  const numero = Number(valor);
  if (!Number.isFinite(numero) || numero < 0) {
    return 0;
  }
  return Math.round((numero + Number.EPSILON) * 100) / 100;
}

function formatearMoneda(valor) {
  return `$${redondearMoneda(valor).toFixed(2)}`;
}

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

// ===== Clases del dominio (Uso de Objetos en JavaScript) =====
class Producto {
  constructor(datos) {
    const traduccion = TRADUCCIONES_PRODUCTOS[datos.id] || {};
    this.id = Number(datos.id);
    this.titulo = String(traduccion.title || datos.title || "Producto sin nombre").trim();
    this.precio = redondearMoneda(datos.price);
    this.descripcion = String(traduccion.description || datos.description || "Sin descripción disponible.").trim();
    this.categoria = String(TRADUCCIONES_CATEGORIAS[datos.category] || datos.category || "General").trim();
    this.imagen = typeof datos.image === "string" ? datos.image.trim() : "";

    const rate = Number(datos.rating?.rate);
    const count = Number(datos.rating?.count);
    this.calificacion = Number.isFinite(rate) ? Math.min(5, Math.max(0, rate)) : 0;
    this.votos = Number.isFinite(count) && count >= 0 ? Math.trunc(count) : 0;
    this.tituloNormalizado = normalizarTexto(this.titulo);
  }

  static esValido(datos) {
    return Boolean(
      datos &&
      typeof datos === "object" &&
      Number.isFinite(Number(datos.id)) &&
      Number(datos.id) > 0 &&
      typeof datos.title === "string" &&
      datos.title.trim().length > 0 &&
      Number.isFinite(Number(datos.price)) &&
      Number(datos.price) >= 0
    );
  }

  obtenerDescripcionCorta(limite = 100) {
    if (this.descripcion.length <= limite) {
      return this.descripcion;
    }
    return `${this.descripcion.slice(0, limite).trimEnd()}...`;
  }

  coincideConFiltros(categoriaSeleccionada, textoNormalizado) {
    const coincideCategoria = !categoriaSeleccionada || this.categoria === categoriaSeleccionada;
    const coincideTexto = !textoNormalizado || this.tituloNormalizado.includes(textoNormalizado);
    return coincideCategoria && coincideTexto;
  }
}

class ItemCarrito {
  constructor(producto, cantidad = 1) {
    this.id = producto.id;
    this.titulo = producto.titulo;
    this.precio = producto.precio;
    this.cantidad = Math.max(1, Math.trunc(Number(cantidad) || 1));
  }

  incrementar() {
    this.cantidad += 1;
  }

  decrementar() {
    this.cantidad -= 1;
    return this.cantidad;
  }

  calcularSubtotal() {
    return redondearMoneda(this.precio * this.cantidad);
  }
}

class Carrito {
  constructor() {
    this.items = [];
  }

  agregar(producto) {
    if (!(producto instanceof Producto)) {
      return false;
    }

    const existente = this.items.find((item) => item.id === producto.id);
    if (existente) {
      existente.incrementar();
    } else {
      this.items.push(new ItemCarrito(producto, 1));
    }
    return true;
  }

  modificarCantidad(id, delta) {
    const indice = this.items.findIndex((item) => item.id === id);
    if (indice === -1) {
      return false;
    }

    const item = this.items[indice];
    if (delta > 0) {
      item.incrementar();
    } else if (delta < 0) {
      const nuevaCantidad = item.decrementar();
      if (nuevaCantidad <= 0) {
        this.items.splice(indice, 1);
      }
    }
    return true;
  }

  calcularTotal() {
    const suma = this.items.reduce((total, item) => total + item.calcularSubtotal(), 0);
    return redondearMoneda(suma);
  }

  obtenerCantidadTotal() {
    return this.items.reduce((total, item) => total + item.cantidad, 0);
  }

  estaVacio() {
    return this.items.length === 0;
  }

  vaciar() {
    this.items = [];
  }
}

// ===== Controlador principal de la tienda =====
const Tienda = {
  productos: [],
  carrito: new Carrito(),
  filtros: {
    categoria: "",
    texto: ""
  },
  elementoPrevio: null,
  temporizadorNotificacion: null,

  async iniciar() {
    this.agregarEventos();
    this.renderizarCarrito();
    this.actualizarTotalesCarrito();
    await this.cargarProductos();
  },

  async obtenerDatosCatalogo() {
    // Primero se intenta consumir el archivo products.json mediante fetch (requisito principal)
    try {
      const respuesta = await fetch("products.json");
      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status} al cargar products.json`);
      }

      const datos = await respuesta.json();
      if (!Array.isArray(datos)) {
        throw new Error("El archivo products.json debe contener un arreglo de productos");
      }

      return datos;
    } catch (errorFetch) {
      // Respaldo automático si se abre index.html directamente desde file:// sin servidor local
      if (typeof datosProductosJSON !== "undefined" && Array.isArray(datosProductosJSON)) {
        console.warn("No se pudo obtener products.json por HTTP; usando respaldo local js/datos.js.", errorFetch);
        return datosProductosJSON;
      }

      throw errorFetch;
    }
  },

  async cargarProductos() {
    const lista = document.getElementById("listaProductos");

    try {
      const datosCrudos = await this.obtenerDatosCatalogo();
      const productosValidos = datosCrudos
        .filter((item) => Producto.esValido(item))
        .map((item) => new Producto(item));

      if (productosValidos.length === 0) {
        throw new Error("No se encontraron productos válidos en el archivo JSON.");
      }

      this.productos = productosValidos;
      this.poblarSlider();
      this.cargarCategorias();
      this.mostrarProductos();
    } catch (error) {
      console.error("No se pudo cargar el catálogo de productos:", error);
      this.mostrarErrorCarga(lista);
    }
  },

  mostrarErrorCarga(lista) {
    if (!lista) {
      return;
    }

    lista.innerHTML = "";
    const caja = document.createElement("div");
    caja.className = "productos__vacio";
    caja.setAttribute("role", "alert");

    const mensaje = document.createElement("p");
    mensaje.className = "productos__vacio-mensaje";
    mensaje.textContent = "No se pudo cargar el catálogo de productos.";

    const sugerencia = document.createElement("p");
    sugerencia.className = "productos__vacio-sugerencia";
    sugerencia.textContent = "Verifica que el archivo products.json esté disponible e intenta nuevamente.";

    const botonReintentar = document.createElement("button");
    botonReintentar.type = "button";
    botonReintentar.className = "boton boton--oscuro boton--chico";
    botonReintentar.textContent = "Reintentar";
    botonReintentar.addEventListener("click", () => this.cargarProductos());

    caja.append(mensaje, sugerencia, botonReintentar);
    lista.appendChild(caja);
  },

  crearImagenConRespaldo(contenedor, src, alt, lazy = false) {
    contenedor.classList.remove("imagen-cargada");

    const imagen = document.createElement("img");
    imagen.alt = alt;
    if (lazy) {
      imagen.loading = "lazy";
    }

    imagen.addEventListener("load", () => {
      if (imagen.naturalWidth > 0) {
        contenedor.classList.add("imagen-cargada");
      }
    });

    imagen.addEventListener("error", () => {
      contenedor.classList.remove("imagen-cargada");
      imagen.remove();
    });

    imagen.src = src;
    if (imagen.complete && imagen.naturalWidth > 0) {
      contenedor.classList.add("imagen-cargada");
    }

    return imagen;
  },

  poblarSlider() {
    const pista = document.querySelector("#slider .slider__pista");
    if (!pista || this.productos.length === 0) {
      return;
    }

    // Seleccionar 1 producto destacado por cada categoría (garantiza al menos 3 imágenes variadas)
    const destacadosPorCategoria = [];
    const categoriasVistas = new Set();

    this.productos.forEach((producto) => {
      if (!categoriasVistas.has(producto.categoria)) {
        categoriasVistas.add(producto.categoria);
        destacadosPorCategoria.push(producto);
      }
    });

    const seleccionados = destacadosPorCategoria.slice(0, 4);
    pista.innerHTML = "";

    seleccionados.forEach((producto, indice) => {
      const item = document.createElement("div");
      item.className = "slider__item" + (indice === 0 ? " activo" : "");
      item.setAttribute("aria-hidden", String(indice !== 0));

      const contenido = document.createElement("div");
      contenido.className = "slider__contenido";

      const marcoImagen = document.createElement("div");
      marcoImagen.className = "slider__marco-imagen imagen-vacia";
      const imagen = this.crearImagenConRespaldo(marcoImagen, producto.imagen, producto.titulo);
      marcoImagen.appendChild(imagen);

      const info = document.createElement("div");
      info.className = "slider__info";

      const etiqueta = document.createElement("span");
      etiqueta.className = "etiqueta";
      etiqueta.textContent = producto.categoria;

      const titulo = document.createElement("h2");
      titulo.className = "slider__titulo";
      titulo.textContent = producto.titulo;

      const descripcion = document.createElement("p");
      descripcion.className = "slider__descripcion";
      descripcion.textContent = producto.obtenerDescripcionCorta(110);

      const pieSlide = document.createElement("div");
      pieSlide.className = "slider__pie";

      const precio = document.createElement("span");
      precio.className = "slider__precio";
      precio.appendChild(this.crearNodoPrecio(producto.precio));

      const botonVer = document.createElement("button");
      botonVer.type = "button";
      botonVer.className = "boton boton--oscuro boton--chico";
      botonVer.dataset.id = String(producto.id);
      botonVer.textContent = "Ver detalles";

      pieSlide.append(precio, botonVer);
      info.append(etiqueta, titulo, descripcion, pieSlide);
      contenido.append(marcoImagen, info);
      item.appendChild(contenido);
      pista.appendChild(item);
    });

    Slider.iniciar("slider");
  },

  cargarCategorias() {
    const selector = document.getElementById("selectorCategoria");
    if (!selector) {
      return;
    }

    const listaCategorias = [...new Set(this.productos.map((producto) => producto.categoria))];
    selector.innerHTML = "";

    const opcionBase = document.createElement("option");
    opcionBase.value = "";
    opcionBase.textContent = "Categoría";
    selector.appendChild(opcionBase);

    listaCategorias.forEach((categoria) => {
      const opcion = document.createElement("option");
      opcion.value = categoria;
      opcion.textContent = categoria;
      selector.appendChild(opcion);
    });

    selector.value = this.filtros.categoria || "";
    this.actualizarNombreCategoria();
  },

  actualizarNombreCategoria() {
    const nombreCategoria = document.getElementById("nombreCategoria");
    if (!nombreCategoria) {
      return;
    }

    nombreCategoria.textContent = this.filtros.categoria || "Todos";
  },

  getProductosFiltrados() {
    const textoNormalizado = normalizarTexto(this.filtros.texto);
    return this.productos.filter((producto) =>
      producto.coincideConFiltros(this.filtros.categoria, textoNormalizado)
    );
  },

  limpiarFiltros() {
    this.filtros.categoria = "";
    this.filtros.texto = "";

    const buscador = document.getElementById("buscador");
    if (buscador) {
      buscador.value = "";
    }

    const selectorCategoria = document.getElementById("selectorCategoria");
    if (selectorCategoria) {
      selectorCategoria.value = "";
    }

    this.mostrarProductos();
  },

  crearNodoPrecio(valor) {
    const fragmento = document.createDocumentFragment();
    const simbolo = document.createElement("sup");
    simbolo.textContent = "$";
    const monto = document.createTextNode(redondearMoneda(valor).toFixed(2));
    fragmento.append(simbolo, monto);
    return fragmento;
  },

  crearEstrellas(calificacion) {
    const fragmento = document.createDocumentFragment();
    const llenas = Math.round(calificacion);

    for (let i = 1; i <= 5; i++) {
      const estrella = document.createElement("span");
      estrella.className = i <= llenas ? "estrella llena" : "estrella";
      estrella.setAttribute("aria-hidden", "true");
      estrella.textContent = "\u2605";
      fragmento.appendChild(estrella);
    }

    return fragmento;
  },

  mostrarProductos() {
    const lista = document.getElementById("listaProductos");
    if (!lista) {
      return;
    }

    const productosFiltrados = this.getProductosFiltrados();
    lista.innerHTML = "";

    if (productosFiltrados.length === 0) {
      this.renderizarEstadoVacio(lista);
      this.actualizarNombreCategoria();
      return;
    }

    const fragmento = document.createDocumentFragment();

    productosFiltrados.forEach((producto) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";

      const contenedorImagen = document.createElement("div");
      contenedorImagen.className = "imagen-vacia imagen-vacia--tarjeta";
      const imagen = this.crearImagenConRespaldo(contenedorImagen, producto.imagen, producto.titulo, true);
      contenedorImagen.appendChild(imagen);

      const cabecera = document.createElement("div");
      cabecera.className = "tarjeta__cabecera";

      const titulo = document.createElement("h3");
      titulo.className = "tarjeta__titulo";
      titulo.textContent = producto.titulo;

      const precio = document.createElement("span");
      precio.className = "tarjeta__precio";
      precio.appendChild(this.crearNodoPrecio(producto.precio));
      cabecera.append(titulo, precio);

      const descripcion = document.createElement("p");
      descripcion.className = "tarjeta__descripcion";
      descripcion.textContent = producto.obtenerDescripcionCorta(100);

      const pie = document.createElement("div");
      pie.className = "tarjeta__pie";

      const etiqueta = document.createElement("span");
      etiqueta.className = "etiqueta";
      etiqueta.textContent = producto.categoria;

      const botonDetalles = document.createElement("button");
      botonDetalles.type = "button";
      botonDetalles.className = "boton boton--oscuro boton--chico";
      botonDetalles.dataset.id = String(producto.id);
      botonDetalles.textContent = "Detalles";
      pie.append(etiqueta, botonDetalles);

      tarjeta.append(contenedorImagen, cabecera, descripcion, pie);
      fragmento.appendChild(tarjeta);
    });

    lista.appendChild(fragmento);
    this.actualizarNombreCategoria();
  },

  renderizarEstadoVacio(lista) {
    const vacio = document.createElement("div");
    vacio.className = "productos__vacio";
    vacio.setAttribute("role", "status");

    const icono = document.createElement("span");
    icono.className = "productos__vacio-icono";
    icono.setAttribute("aria-hidden", "true");
    icono.textContent = "\uD83D\uDD0D";

    const mensaje = document.createElement("p");
    mensaje.className = "productos__vacio-mensaje";

    const textoActual = this.filtros.texto.trim();
    const categoriaActual = this.filtros.categoria;

    if (textoActual && categoriaActual) {
      mensaje.textContent = `No se encontraron productos con "${textoActual}" en la categoría "${categoriaActual}".`;
    } else if (textoActual) {
      mensaje.textContent = `No se encontraron productos con "${textoActual}".`;
    } else if (categoriaActual) {
      mensaje.textContent = `No hay productos disponibles en la categoría "${categoriaActual}".`;
    } else {
      mensaje.textContent = "No se encontraron productos.";
    }

    const sugerencia = document.createElement("p");
    sugerencia.className = "productos__vacio-sugerencia";
    sugerencia.textContent = "Intenta con otro término de búsqueda o selecciona otra categoría.";

    vacio.append(icono, mensaje, sugerencia);

    if (textoActual || categoriaActual) {
      const botonLimpiar = document.createElement("button");
      botonLimpiar.type = "button";
      botonLimpiar.className = "boton boton--borde boton--chico";
      botonLimpiar.textContent = "Limpiar filtros";
      botonLimpiar.addEventListener("click", () => this.limpiarFiltros());
      vacio.appendChild(botonLimpiar);
    }

    lista.appendChild(vacio);
  },

  agregarEventos() {
    const listaProductos = document.getElementById("listaProductos");
    if (listaProductos) {
      listaProductos.addEventListener("click", (evento) => {
        const boton = evento.target.closest("[data-id]");
        if (boton) {
          this.abrirDetalle(Number(boton.dataset.id));
        }
      });
    }

    const slider = document.getElementById("slider");
    if (slider) {
      slider.addEventListener("click", (evento) => {
        const boton = evento.target.closest("[data-id]");
        if (boton) {
          this.abrirDetalle(Number(boton.dataset.id));
        }
      });
    }

    const buscador = document.getElementById("buscador");
    if (buscador) {
      buscador.addEventListener("input", (evento) => {
        this.filtros.texto = evento.target.value;
        this.mostrarProductos();
      });
    }

    const selectorCategoria = document.getElementById("selectorCategoria");
    if (selectorCategoria) {
      selectorCategoria.addEventListener("change", (evento) => {
        this.filtros.categoria = evento.target.value;
        const buscadorInput = document.getElementById("buscador");
        if (buscadorInput) {
          buscadorInput.value = "";
          this.filtros.texto = "";
        }
        this.mostrarProductos();
      });
    }

    const botonCarrito = document.getElementById("btnCarrito");
    if (botonCarrito) {
      botonCarrito.addEventListener("click", () => this.abrirCarrito());
    }

    const cuerpoCarrito = document.getElementById("cuerpoCarrito");
    if (cuerpoCarrito) {
      cuerpoCarrito.addEventListener("click", (evento) => {
        const botonCantidad = evento.target.closest("[data-accion-cantidad]");
        if (!botonCantidad) {
          return;
        }

        const id = Number(botonCantidad.dataset.id);
        const delta = botonCantidad.dataset.accionCantidad === "sumar" ? 1 : -1;
        this.actualizarCantidadCarrito(id, delta);
      });
    }

    const botonAgregar = document.getElementById("btnAgregar");
    if (botonAgregar) {
      botonAgregar.addEventListener("click", () => {
        const id = Number(botonAgregar.dataset.id || 0);
        if (!id) {
          return;
        }

        this.agregarAlCarrito(id);
        this.cerrarModal(document.getElementById("modalDetalle"));
      });
    }

    const botonPagar = document.getElementById("btnPagar");
    if (botonPagar) {
      botonPagar.addEventListener("click", () => this.pagarCarrito());
    }

    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (evento) => {
        if (evento.target === modal || evento.target.closest("[data-cerrar]")) {
          this.cerrarModal(modal);
        }
      });
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") {
        document.querySelectorAll(".modal:not([hidden])").forEach((modal) => this.cerrarModal(modal));
      }
    });
  },

  abrirDetalle(id) {
    const producto = this.productos.find((p) => p.id === id);
    if (!producto) {
      return;
    }

    const detalleTitulo = document.getElementById("detalleTitulo");
    const detallePrecio = document.getElementById("detallePrecio");
    const detalleDescripcion = document.getElementById("detalleDescripcion");
    const detalleEtiqueta = document.getElementById("detalleEtiqueta");
    const detalleEstrellas = document.getElementById("detalleEstrellas");
    const detalleImagen = document.getElementById("detalleImagen");
    const botonAgregar = document.getElementById("btnAgregar");

    detalleTitulo.textContent = producto.titulo;
    detallePrecio.replaceChildren(this.crearNodoPrecio(producto.precio));
    detalleDescripcion.textContent = producto.descripcion;
    detalleEtiqueta.textContent = producto.categoria;

    const textoVotos = document.createElement("span");
    textoVotos.className = "estrellas__votos";
    textoVotos.textContent = `${producto.calificacion.toFixed(1)} (${producto.votos} reseñas)`;
    detalleEstrellas.replaceChildren(this.crearEstrellas(producto.calificacion), textoVotos);
    detalleEstrellas.setAttribute("aria-label", `Calificación: ${producto.calificacion.toFixed(1)} de 5 estrellas`);

    const imagen = this.crearImagenConRespaldo(detalleImagen, producto.imagen, producto.titulo);
    detalleImagen.replaceChildren(imagen);

    botonAgregar.dataset.id = String(producto.id);

    this.abrirModal(document.getElementById("modalDetalle"));
  },

  agregarAlCarrito(id) {
    const producto = this.productos.find((item) => item.id === id);
    if (!producto) {
      return;
    }

    this.carrito.agregar(producto);
    this.actualizarTotalesCarrito();
    this.renderizarCarrito();
    this.mostrarNotificacion(`"${producto.titulo}" agregado al carrito.`);
  },

  actualizarCantidadCarrito(id, delta) {
    if (!this.carrito.modificarCantidad(id, delta)) {
      return;
    }

    this.ocultarAvisoCarrito();
    this.actualizarTotalesCarrito();
    this.renderizarCarrito();
  },

  renderizarCarrito() {
    const cuerpo = document.getElementById("cuerpoCarrito");
    const totalModal = document.getElementById("totalModal");
    if (!cuerpo || !totalModal) {
      return;
    }

    cuerpo.innerHTML = "";

    if (this.carrito.estaVacio()) {
      const filaVacia = document.createElement("tr");
      filaVacia.className = "tabla-carrito__vacio";
      const celda = document.createElement("td");
      celda.colSpan = 4;
      celda.textContent = "Tu carrito de compra está vacío. Agrega productos desde el catálogo.";
      filaVacia.appendChild(celda);
      cuerpo.appendChild(filaVacia);
    } else {
      this.carrito.items.forEach((item) => {
        const fila = document.createElement("tr");

        const celdaTitulo = document.createElement("td");
        celdaTitulo.textContent = item.titulo;

        const celdaPrecio = document.createElement("td");
        celdaPrecio.textContent = formatearMoneda(item.precio);

        const celdaCantidad = document.createElement("td");
        const controlCantidad = document.createElement("div");
        controlCantidad.className = "cantidad-control";

        const botonRestar = document.createElement("button");
        botonRestar.type = "button";
        botonRestar.className = "cantidad-control__btn";
        botonRestar.dataset.id = String(item.id);
        botonRestar.dataset.accionCantidad = "restar";
        botonRestar.setAttribute("aria-label", `Disminuir cantidad de ${item.titulo}`);
        botonRestar.textContent = "−";

        const valorCantidad = document.createElement("span");
        valorCantidad.className = "cantidad-control__valor";
        valorCantidad.textContent = String(item.cantidad);

        const botonSumar = document.createElement("button");
        botonSumar.type = "button";
        botonSumar.className = "cantidad-control__btn";
        botonSumar.dataset.id = String(item.id);
        botonSumar.dataset.accionCantidad = "sumar";
        botonSumar.setAttribute("aria-label", `Aumentar cantidad de ${item.titulo}`);
        botonSumar.textContent = "+";

        controlCantidad.append(botonRestar, valorCantidad, botonSumar);
        celdaCantidad.appendChild(controlCantidad);

        const celdaSubtotal = document.createElement("td");
        celdaSubtotal.textContent = formatearMoneda(item.calcularSubtotal());

        fila.append(celdaTitulo, celdaPrecio, celdaCantidad, celdaSubtotal);
        cuerpo.appendChild(fila);
      });

      const relleno = document.createElement("tr");
      relleno.className = "tabla-carrito__relleno";
      for (let i = 0; i < 4; i++) {
        relleno.appendChild(document.createElement("td"));
      }
      cuerpo.appendChild(relleno);
    }

    totalModal.textContent = formatearMoneda(this.carrito.calcularTotal());
  },

  abrirCarrito() {
    this.ocultarAvisoCarrito();
    this.renderizarCarrito();
    this.abrirModal(document.getElementById("modalCarrito"));
  },

  actualizarTotalesCarrito() {
    const totalFormateado = formatearMoneda(this.carrito.calcularTotal());

    const totalCarrito = document.getElementById("totalCarrito");
    if (totalCarrito) {
      totalCarrito.textContent = totalFormateado;
    }

    const totalModal = document.getElementById("totalModal");
    if (totalModal) {
      totalModal.textContent = totalFormateado;
    }
  },

  mostrarAvisoCarrito(mensaje) {
    const aviso = document.getElementById("avisoCarrito");
    if (!aviso) {
      return;
    }
    aviso.textContent = mensaje;
    aviso.hidden = false;
  },

  ocultarAvisoCarrito() {
    const aviso = document.getElementById("avisoCarrito");
    if (!aviso) {
      return;
    }
    aviso.textContent = "";
    aviso.hidden = true;
  },

  pagarCarrito() {
    if (this.carrito.estaVacio()) {
      this.mostrarAvisoCarrito("El carrito está vacío. Agrega al menos un producto antes de pagar.");
      return;
    }

    const cantidadArticulos = this.carrito.obtenerCantidadTotal();
    const totalPagado = formatearMoneda(this.carrito.calcularTotal());
    const etiquetaArticulos = cantidadArticulos === 1 ? "artículo" : "artículos";

    this.carrito.vaciar();
    this.renderizarCarrito();
    this.actualizarTotalesCarrito();
    this.cerrarModal(document.getElementById("modalCarrito"));

    const exitoMensaje = document.getElementById("exitoMensaje");
    if (exitoMensaje) {
      exitoMensaje.textContent = `Se procesó el pago de ${totalPagado} (${cantidadArticulos} ${etiquetaArticulos}). Gracias por tu compra en NovaStore.`;
    }

    this.abrirModal(document.getElementById("modalExito"));
  },

  mostrarNotificacion(mensaje) {
    const notificacion = document.getElementById("notificacion");
    if (!notificacion) {
      return;
    }

    clearTimeout(this.temporizadorNotificacion);
    notificacion.textContent = mensaje;
    notificacion.hidden = false;
    notificacion.classList.add("visible");

    this.temporizadorNotificacion = setTimeout(() => {
      notificacion.classList.remove("visible");
      notificacion.hidden = true;
    }, 2800);
  },

  abrirModal(modal) {
    if (!modal) {
      return;
    }

    this.elementoPrevio = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("sin-scroll");

    const caja = modal.querySelector(".modal__caja");
    if (caja) {
      caja.scrollTop = 0;
    }
    const primerBoton = modal.querySelector("button");
    if (primerBoton) {
      primerBoton.focus();
    }
  },

  cerrarModal(modal) {
    if (!modal || modal.hidden) {
      return;
    }

    modal.hidden = true;

    if (modal.id === "modalDetalle") {
      const botonAgregar = document.getElementById("btnAgregar");
      if (botonAgregar) {
        delete botonAgregar.dataset.id;
      }
    }

    if (modal.id === "modalCarrito") {
      this.ocultarAvisoCarrito();
    }

    if (!document.querySelector(".modal:not([hidden])")) {
      document.body.classList.remove("sin-scroll");
      if (this.elementoPrevio && document.body.contains(this.elementoPrevio)) {
        this.elementoPrevio.focus();
      }
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Tienda.iniciar();
});
