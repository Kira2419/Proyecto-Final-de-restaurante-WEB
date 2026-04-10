function verDetalle(plato) {
    localStorage.setItem("plato", plato);
    window.location.href = "detalle.html";
}

function cargarDetalle() {

    let plato = localStorage.getItem("plato");

    let data = {

        hamburguesa: {
            nombre: "Hamburguesa",
            precio: "RD$350",
            desc: "Pan, carne de res, queso, lechuga y tomate",
            img: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
            variedades: [
                "Pequeña - RD$250",
                "Mediana - RD$350",
                "Grande - RD$450"
            ]
        },

        pizza: {
            nombre: "Pizza",
            precio: "RD$500",
            desc: "Queso, salsa de tomate",
            img: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg",
            variedades: [
                "Personal - RD$300",
                "Mediana - RD$500",
                "Familiar - RD$700"
            ]
        },

        pasta: {
            nombre: "Pasta",
            precio: "RD$400",
            desc: "Pasta con salsa",
            img: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
            variedades: [
                "Roja - RD$400",
                "Alfredo - RD$450"
            ]
        },

        pollo: {
            nombre: "Pollo Frito",
            precio: "RD$300",
            desc: "Pollo crujiente",
            img: "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg",
            variedades: [
                "Normal - RD$300",
                "Picante - RD$320"
            ]
        },

        tacos: {
            nombre: "Tacos",
            precio: "RD$250",
            desc: "Tortilla con carne",
            img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
            variedades: [
                "Carne - RD$250",
                "Pollo - RD$230"
            ]
        },

        ensalada: {
            nombre: "Ensalada",
            precio: "RD$200",
            desc: "Vegetales frescos",
            img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
            variedades: [
                "César - RD$200",
                "Mixta - RD$220"
            ]
        },

        arroz: {
            nombre: "Arroz con Pollo",
            precio: "RD$280",
            desc: "Arroz dominicano",
            img: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg",
            variedades: [
                "Normal - RD$280",
                "Grande - RD$350"
            ]
        },

        pescado: {
            nombre: "Pescado Frito",
            precio: "RD$450",
            desc: "Pescado crujiente",
            img: "https://images.pexels.com/photos/3763847/pexels-photo-3763847.jpeg",
            variedades: [
                "Entero - RD$450",
                "Filete - RD$400"
            ]
        },

        refresco: {
            nombre: "Refresco",
            precio: "RD$100",
            desc: "Bebida fría",
            img: "https://images.pexels.com/photos/2775860/pexels-photo-2775860.jpeg",
            variedades: [
                "Pequeño - RD$80",
                "Grande - RD$120"
            ]
        },

        jugo: {
            nombre: "Jugo Natural",
            precio: "RD$120",
            desc: "Jugos frescos",
            img: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg",
            variedades: [
                "Naranja - RD$120",
                "Chinola - RD$130"
            ]
        },

        hotdog: {
            nombre: "Hot Dog",
            precio: "RD$150",
            desc: "Pan, salchicha",
            img: "https://images.pexels.com/photos/4518656/pexels-photo-4518656.jpeg",
            variedades: [
                "Clásico - RD$150",
                "Con queso - RD$180"
            ]
        },

        mofongo: {
            nombre: "Mofongo",
            precio: "RD$400",
            desc: "Plátano majado con carne",
            img: "https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg",
            variedades: [
                "Pollo - RD$400",
                "Camarones - RD$500"
            ]
        }

    };

    let p = data[plato];

    if (!p) return;

    document.getElementById("nombre").innerText = p.nombre;
    document.getElementById("precio").innerText = p.precio;
    document.getElementById("desc").innerText = p.desc;
    document.getElementById("img").src = p.img;

    let opciones = "";

    p.variedades.forEach(v => {
    opciones += "<option>" + v + "</option>";
    });

    document.getElementById("selectVariedad").innerHTML = opciones;
    document.getElementById("variedades").innerHTML = lista;
}

function ordenar() {
    let seleccion = document.getElementById("selectVariedad").value;
    alert("Elegiste: " + seleccion);
}

function reservar() {

    let form = document.querySelector("form");

    if (!form.checkValidity()) {
        form.reportValidity();
        return; 
    }

    alert("Reserva realizada con éxito ✅");
    form.reset();
}

function toggleMenu() {
    let menu = document.querySelector("nav ul");
    menu.classList.toggle("active");
}
