"use strict";

// Slider de productos destacados de la página principal
const Slider = {
  contenedor: null,
  items: [],
  puntos: [],
  indice: 0,
  intervalo: null,
  tiempo: 4500,
  eventosAgregados: false,

  iniciar(idContenedor) {
    this.contenedor = document.getElementById(idContenedor);
    if (!this.contenedor) {
      return;
    }

    this.detener();
    this.items = Array.from(this.contenedor.querySelectorAll(".slider__item"));
    if (this.items.length === 0) {
      return;
    }

    this.crearPuntos();
    if (!this.eventosAgregados) {
      this.agregarEventos();
      this.eventosAgregados = true;
    }

    this.mostrar(0);
    if (this.items.length > 1) {
      this.reproducir();
    }
  },

  crearPuntos() {
    const zonaPuntos = this.contenedor.querySelector(".slider__puntos");
    if (!zonaPuntos) {
      return;
    }

    zonaPuntos.innerHTML = "";
    this.puntos = [];

    this.items.forEach((_, posicion) => {
      const punto = document.createElement("button");
      punto.type = "button";
      punto.className = "slider__punto";
      punto.setAttribute("aria-label", `Ir a la imagen ${posicion + 1}`);
      punto.addEventListener("click", () => {
        this.mostrar(posicion);
        this.reiniciar();
      });
      zonaPuntos.appendChild(punto);
      this.puntos.push(punto);
    });
  },

  agregarEventos() {
    this.contenedor.querySelectorAll(".slider__flecha").forEach((flecha) => {
      flecha.addEventListener("click", () => {
        if (flecha.dataset.accion === "anterior") {
          this.anterior();
        } else {
          this.siguiente();
        }
        this.reiniciar();
      });
    });

    // Navegación por teclado cuando el slider tiene el foco
    this.contenedor.addEventListener("keydown", (evento) => {
      if (evento.key === "ArrowLeft") {
        this.anterior();
        this.reiniciar();
      } else if (evento.key === "ArrowRight") {
        this.siguiente();
        this.reiniciar();
      }
    });

    // Se pausa mientras el mouse está encima o un control interno tiene foco
    this.contenedor.addEventListener("mouseenter", () => this.detener());
    this.contenedor.addEventListener("mouseleave", () => this.reproducir());
    this.contenedor.addEventListener("focusin", () => this.detener());
    this.contenedor.addEventListener("focusout", () => this.reproducir());
  },

  mostrar(posicion) {
    const total = this.items.length;
    if (total === 0) {
      return;
    }

    this.indice = ((posicion % total) + total) % total;

    this.items.forEach((item, i) => {
      const activo = i === this.indice;
      item.classList.toggle("activo", activo);
      item.setAttribute("aria-hidden", String(!activo));
    });

    this.puntos.forEach((punto, i) => {
      const activo = i === this.indice;
      punto.classList.toggle("activo", activo);
      punto.setAttribute("aria-current", activo ? "true" : "false");
    });
  },

  siguiente() {
    this.mostrar(this.indice + 1);
  },

  anterior() {
    this.mostrar(this.indice - 1);
  },

  reproducir() {
    this.detener();
    if (this.items.length <= 1) {
      return;
    }
    this.intervalo = setInterval(() => this.siguiente(), this.tiempo);
  },

  detener() {
    if (this.intervalo !== null) {
      clearInterval(this.intervalo);
      this.intervalo = null;
    }
  },

  reiniciar() {
    this.reproducir();
  }
};

// El slider se inicializa desde tienda.js después de cargar los productos
