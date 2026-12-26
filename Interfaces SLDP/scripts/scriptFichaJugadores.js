// Ficha de un jugador: FichaJugadores.html?id=...
(() => {

// Etiqueta traducible + dato; o mensaje traducible sin dato
function rotular(el, clave, valor) {
    const etiqueta = document.createElement("span");
    etiqueta.dataset.i18n = clave;
    etiqueta.textContent = tr(clave);
    el.removeAttribute("data-i18n");
    el.replaceChildren(etiqueta);
    if (valor !== undefined) el.append(": ", String(valor));
}
    const BASE = "https://raw.githubusercontent.com/diegodiegod69/SLDP-RESOURCES/refs/heads/main/";
    const DATOS = "web%20SLDP%20(Solo%20Espa%C3%B1a)/";
    const NOMBRES = "archivos%20txt%20squads/";
    const SIN_FOTO = `${BASE}minifaces/Jugadores3/not-found.png`;
    const FOTO_EQUIPO = "https://raw.githubusercontent.com/diegodiegod69/SLDP-RESOURCES/refs/heads/main/web%20SLDP%20(Solo%20Espa%C3%B1a)/SLDP%204.png";
    const ID_PAIS = "45"; // España

    // Columna "level" de leagues.txt que corresponde a cada filtro de división
    const DIVISIONES = { LaLiga: "1", LaLiga2: "2", "1RFEF": "3", "2RFEF": "4", "3RFEF": "5" };
    const LIGA_REGIONAL = "2257"; // Regional se identifica por su leagueid, no por "level"

    // id del enlace: ciudades (y nombre de la región) de esa comunidad
    const COMUNIDADES = {
        Galicia: "galicia,o carballiño,carballiño,galiza,a coruña,la coruña,coruña,santiago de compostela,santiago,ferrol,lugo,ourense,orense,pontevedra,vigo,vilagarcia de arousa,villagarcia de arosa,arteixo,narón,ponteareas,ribadeo,boiro,sarria,o barco,lalin,marin,redondela,cangas,carballo,betanzos,ames,o porriño,porriño,viveiro,monforte de lemos,a estrada,verin,tui",
        Asturias: "asturias,principado de asturias,oviedo,gijon,aviles,langreo,mieres,siero,llanes,luanco,navia",
        Cantabria: "cantabria,santander,torrelavega,laredo,castro urdiales,camargo,santoña",
        Euskadi: "euskadi,amorebieta etxano,zornotza,pais vasco,bilbao,donostia,san sebastian,vitoria,vitoria-gasteiz,eibar,barakaldo,irun,getxo,amorebieta,sestao,basauri,durango,portugalete,zarautz,tolosa,lezama,mondragon,arrasate,beasain,gernika,leioa,galdakao",
        Navarra: "navarra,comunidad foral de navarra,nafarroa,pamplona,iruña,tudela,estella,tafalla,burlada,baranain",
        Aragon: "aragon,tarazona,zaragoza,huesca,teruel,calatayud,barbastro,ejea de los caballeros,monzon,fraga,utebo",
        "Cataluña": "cataluña,catalunya,barcelona,girona,gerona,lleida,lerida,tarragona,reus,sabadell,terrassa,badalona,l'hospitalet de llobregat,hospitalet,cornella,cornella de llobregat,sant andreu,olot,manresa,mataro,figueres,vilafranca del penedes,sant cugat,granollers,vic,cerdanyola,el prat de llobregat,santa coloma de gramenet,montilivi,europa,peralada",
        Rioja: "la rioja,rioja,logroño,calahorra,haro,arnedo,najera,alfaro,varea",
        CastillaLeon: "castilla y leon,valladolid,salamanca,burgos,leon,zamora,palencia,avila,segovia,soria,ponferrada,miranda de ebro,aranda de duero,medina del campo,guijuelo,astorga,benavente,arandina",
        Madrid: "madrid,comunidad de madrid,getafe,leganes,alcorcon,alcala de henares,fuenlabrada,mostoles,majadahonda,las rozas,pozuelo de alarcon,san sebastian de los reyes,alcobendas,torrejon de ardoz,coslada,parla,aranjuez,collado villalba,navalcarnero,rivas,vallecas,boadilla del monte",
        Baleares: "baleares,illas baleares,illes balears,islas baleares,palma,palma de mallorca,ibiza,eivissa,mahon,mao,manacor,inca,ciutadella,santa eulalia,andratx,llucmajor",
        Valencia: "comunidad valenciana,comunitat valenciana,valencia,alicante,alacant,castellon,castellon de la plana,castello,villarreal,vila-real,elche,elx,elda,alcoy,alcoi,torrevieja,orihuela,gandia,benidorm,sagunto,torrent,paterna,ontinyent,alzira,villajoyosa,eldense,la nucia,intercity",
        CastillaMancha: "castilla la mancha,castilla-la mancha,albacete,ciudad real,cuenca,guadalajara,toledo,talavera de la reina,puertollano,tarancon,illescas,socuellamos,manzanares,alcazar de san juan,tomelloso,villarrobledo",
        Extremadura: "extremadura,badajoz,caceres,merida,plasencia,don benito,villanueva de la serena,almendralejo,zafra,coria,montijo",
        Andalucia: "andalucia,torremolinos,la linea,sevilla,malaga,granada,cordoba,cadiz,huelva,jaen,almeria,jerez de la frontera,jerez,algeciras,la linea de la concepcion,marbella,linares,san fernando,roquetas de mar,el ejido,antequera,ronda,estepona,fuengirola,velez-malaga,utrera,dos hermanas,ecija,lucena,motril,ubeda,sanlucar de barrameda,chiclana,el puerto de santa maria,alcala de guadaira",
        Murcia: "murcia,comunidad de murcia,region de murcia,cartagena,lorca,yecla,jumilla,aguilas,molina de segura,cieza,torre pacheco,la union",
        Canarias: "canarias,islas canarias,las palmas,las palmas de gran canaria,santa cruz de tenerife,tenerife,san cristobal de la laguna,la laguna,arucas,telde,adeje,arona,arrecife,puerto del rosario,los llanos de aridane,mensajero",
        Ceuta: "ceuta",
        Melilla: "melilla"
    };

    // Minúsculas y sin acentos, para comparar nombres
    const limpiar = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
        .replace(/[-–\s]+/g, " ").trim();

    const REGION_DE_CIUDAD = new Map(Object.entries(COMUNIDADES)
        .flatMap(([region, lista]) => lista.split(",").map(c => [limpiar(c), region])));

    // Filtros que agrupan varias comunidades
    const GRUPOS = { CeutaMelilla: ["Ceuta", "Melilla"] };

    const NOMBRE_CIUDAD = new Map(); // cityid -> nombre en los locs

    const POSICIONES = ["POR", "LIB", "CAD", "LD", "DFC", "DFC", "DFC", "LI", "CAI", "MCD", "MCD", "MCD", "MD",
        "MC", "MC", "MC", "MI", "MCO", "MCO", "MCO", "SD", "SD", "SD", "ED", "DC", "DC", "DC", "EI"];

    // Repara acentos mal codificados ("AlavÃ©s" -> "Alavés")
    function arreglarAcentos(texto) {
        const cp1252 = new TextDecoder("windows-1252");
        const byteDe = new Map();
        for (let b = 0x80; b <= 0xff; b++) byteDe.set(cp1252.decode(new Uint8Array([b])), b);

        return texto.replace(/[\u00c2-\u00f4][^\x00-\x7f]{1,3}/g, trozo => {
            const bytes = [...trozo].map(c => byteDe.get(c) ?? (c.charCodeAt(0) < 256 ? c.charCodeAt(0) : null));
            if (bytes.includes(null)) return trozo;
            try {
                return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(bytes));
            } catch {
                return trozo; // ya estaba bien
            }
        });
    }

    // Lee un TXT (la primera línea son las columnas)
    async function leerTabla(carpeta, nombre, opcional = false) {
        const res = await fetch(BASE + carpeta + nombre);
        if (!res.ok && opcional) return [];
        if (!res.ok) throw new Error(`No se pudo cargar ${nombre} (${res.status})`);
        const bytes = new Uint8Array(await res.arrayBuffer());
        const codificacion = bytes[0] === 0xff && bytes[1] === 0xfe ? "utf-16le" : "utf-8";
        const lineas = arreglarAcentos(new TextDecoder(codificacion).decode(bytes)).split(/\r?\n/).filter(l => l.trim());
        const separador = ["\t", ";", ","].find(s => lineas[0].includes(s));
        const columnas = lineas[0].split(separador).map(c => c.trim().toLowerCase());
        console.log(nombre, columnas);
        return lineas.slice(1).map(l => {
            const v = l.split(separador);
            return Object.fromEntries(columnas.map((c, i) => [c, (v[i] ?? "").trim()]));
        });
    }

    // Devuelve cityid -> comunidad. Columnas de los locs: stringid, sourcetext, hashid
    async function leerCiudades() {
        const ciudades = new Map();

        for (const archivo of ["LanguageStrings1.txt", "LanguageStrings2.txt"]) {
            const res = await fetch(BASE + "locs%20lenguas/" + archivo);
            if (!res.ok) throw new Error(`No se pudo cargar ${archivo} (${res.status})`);
            for (const linea of (await res.text()).split(/\r?\n/)) {
                const [clave, texto] = linea.split("\t");
                const id = clave.match(/^CityName_(\d+)(_|$)/i)?.[1];
                if (!id || !texto) continue;
                if (!NOMBRE_CIUDAD.has(id)) NOMBRE_CIUDAD.set(id, texto);
                const region = REGION_DE_CIUDAD.get(limpiar(texto));
                if (region) ciudades.set(id, region);
            }
        }
        console.log("Ciudades reconocidas:", ciudades.size);
        return ciudades;
    }

    function imagen(clase, src, alt, respaldo) {
        const img = document.createElement("img");
        img.className = clase;
        img.alt = alt;
        img.loading = "lazy"; // solo descarga las que se ven
        img.onerror = () => {
            img.onerror = null;
            if (respaldo) img.src = respaldo;
            else img.style.visibility = "hidden";
        };
        img.src = src;
        return img;
    }

    function texto(clase, contenido) {
        const p = document.createElement("p");
        p.className = clase;
        p.textContent = contenido;
        return p;
    }

    const API = "https://api.github.com/repos/diegodiegod69/SLDP-RESOURCES/git/trees/";
    const CACHE = "sldp-minifaces";

    async function leerArbol(ruta) {
        const res = await fetch(API + ruta);
        if (!res.ok) throw new Error(`GitHub no dejó leer las carpetas (${res.status})`);
        return res.json();
    }

    // Lee las subcarpetas de minifaces y devuelve { idJugador: "Carpeta/archivo" }
    async function leerMinifaces() {
        let cache = null;
        try { cache = JSON.parse(localStorage.getItem(CACHE)); } catch {}
        try {
            const raiz = await leerArbol("main");
            const sha = raiz.tree.find(e => e.path === "minifaces").sha;
            if (cache?.sha === sha) return cache.indice; // no ha cambiado nada

            let archivos;
            const todo = await leerArbol(`${sha}?recursive=1`);
            if (!todo.truncated) {
                archivos = todo.tree.map(e => e.path);
            } else {
                // Lista demasiado grande para una sola petición: carpeta por carpeta
                const carpetas = (await leerArbol(sha)).tree.filter(e => e.path.startsWith("Jugadores"));
                const listas = await Promise.all(carpetas.map(async c =>
                    (await leerArbol(c.sha)).tree.map(e => `${c.path}/${e.path}`)));
                archivos = listas.flat();
            }

            const indice = {};
            for (const ruta of archivos) {
                const m = ruta.match(/^Jugadores\d*\/p(\d+)\.(png|dds)$/i);
                if (!m) continue;
                // Si hay PNG y DDS del mismo jugador, gana el PNG
                if (!indice[m[1]] || m[2].toLowerCase() === "png") indice[m[1]] = ruta;
            }
            try { localStorage.setItem(CACHE, JSON.stringify({ sha, indice })); } catch {}
            return indice;
        } catch (error) {
            console.warn(error);
            return cache?.indice ?? {};
        }
    }

    // Convierte una miniface DDS (formato DXT5) en píxeles RGBA
    function decodificarDDS(buffer) {
        const v = new DataView(buffer);
        if (v.getUint32(0, true) !== 0x20534444 || v.getUint32(84, true) !== 0x35545844) {
            throw new Error("DDS no compatible");
        }
        const alto = v.getUint32(12, true);
        const ancho = v.getUint32(16, true);
        const pixeles = new Uint8ClampedArray(ancho * alto * 4);
        const rgb = c => [(c >> 11) * 255 / 31, ((c >> 5) & 63) * 255 / 63, (c & 31) * 255 / 31];
        let pos = 128;

        for (let by = 0; by < alto; by += 4) {
            for (let bx = 0; bx < ancho; bx += 4, pos += 16) {
                const a0 = v.getUint8(pos), a1 = v.getUint8(pos + 1);
                const alfas = [a0, a1];
                const pasos = a0 > a1 ? 7 : 5;
                for (let i = 1; i < pasos; i++) alfas.push(((pasos - i) * a0 + i * a1) / pasos);
                if (pasos === 5) alfas.push(0, 255);
                const bitsAlfa = [v.getUint32(pos + 2, true) & 0xffffff,
                    v.getUint32(pos + 4, true) >>> 8];

                const c0 = rgb(v.getUint16(pos + 8, true)), c1 = rgb(v.getUint16(pos + 10, true));
                const colores = [c0, c1,
                    c0.map((x, i) => (2 * x + c1[i]) / 3),
                    c0.map((x, i) => (x + 2 * c1[i]) / 3)];
                const bitsColor = v.getUint32(pos + 12, true);

                for (let p = 0; p < 16; p++) {
                    const x = bx + (p % 4), y = by + (p >> 2);
                    if (x >= ancho || y >= alto) continue;
                    const i = (y * ancho + x) * 4;
                    pixeles.set(colores[(bitsColor >>> (2 * p)) & 3], i);
                    pixeles[i + 3] = alfas[(bitsAlfa[p >> 3] >> (3 * (p % 8))) & 7];
                }
            }
        }
        return { ancho, alto, pixeles };
    }

    async function mostrarDDS(img) {
        try {
            const res = await fetch(img.dataset.dds);
            if (!res.ok) throw new Error(res.status);
            const { ancho, alto, pixeles } = decodificarDDS(await res.arrayBuffer());
            const lienzo = document.createElement("canvas");
            lienzo.width = ancho;
            lienzo.height = alto;
            lienzo.getContext("2d").putImageData(new ImageData(pixeles, ancho, alto), 0, 0);
            img.src = lienzo.toDataURL();
        } catch (error) {
            console.warn(img.dataset.dds, error);
            img.src = SIN_FOTO;
        }
    }

    // Solo descarga y convierte los DDS que están a punto de verse
    const observadorDDS = new IntersectionObserver(entradas => {
        for (const e of entradas) {
            if (!e.isIntersecting) continue;
            observadorDDS.unobserve(e.target);
            mostrarDDS(e.target);
        }
    }, { rootMargin: "200px" });

    function crearMiniface(ruta) {
        const url = ruta ? `${BASE}minifaces/${ruta}` : SIN_FOTO;
        if (!/\.dds$/i.test(url)) return imagen("Miniface", url, "Miniface Jugador", SIN_FOTO);

        const img = document.createElement("img");
        img.className = "Miniface";
        img.alt = "Miniface Jugador";
        img.style.minHeight = "1px"; // para que el observador la detecte
        img.style.minWidth = "1px";
        img.dataset.dds = url;
        observadorDDS.observe(img);
        return img;
    }

    // id de la comunidad -> [nombre que se muestra, archivo del logo, archivo de la bandera]
    const DATOS_REGION = {
        Galicia: ["Galicia"], Asturias: ["Asturias"], Cantabria: ["Cantabria"], Euskadi: ["Euskadi"],
        Navarra: ["Navarra"], Aragon: ["Aragón", "Aragon"], "Cataluña": ["Cataluña"],
        Rioja: ["La Rioja", "La Rioja", "LaRioja"],
        CastillaLeon: ["Castilla y León", "Castilla y Leon"], Madrid: ["Madrid"], Baleares: ["Baleares"],
        Valencia: ["Comunidad Valenciana", "Valencia"], CastillaMancha: ["Castilla La Mancha"],
        Extremadura: ["Extremadura"], Andalucia: ["Andalucía", "Andalucia"], Murcia: ["Murcia"],
        Canarias: ["Canarias"], Ceuta: ["Ceuta"], Melilla: ["Melilla"]
    };

    const carpeta = ruta => BASE + DATOS + encodeURIComponent(ruta) + "/";
    const $ = selector => document.querySelector(selector);

    function ponerImagen(img, src, alt) {
        if (!img) return;
        img.alt = alt;
        img.title = alt;
        img.onerror = () => { img.style.visibility = "hidden"; };
        img.src = src;
    }

    // Imagen principal del jugador (PNG o DDS)
    function ponerMiniface(img, ruta, nombre) {
        if (!img) return;
        img.alt = nombre;
        img.onerror = () => { img.onerror = null; img.src = SIN_FOTO; };
        const url = ruta ? `${BASE}minifaces/${ruta}` : SIN_FOTO;
        if (/\.dds$/i.test(url)) {
            img.dataset.dds = url;
            mostrarDDS(img);
        } else img.src = url;
    }

    // Nacionalidad y ciudades vienen de los mismos archivos de textos
    async function leerPais(idPais) {
        const clave = `NationName_${idPais}\t`;
        for (const archivo of ["LanguageStrings1.txt", "LanguageStrings2.txt"]) {
            const res = await fetch(BASE + "locs%20lenguas/" + archivo);
            if (!res.ok) continue;
            const linea = (await res.text()).split(/\r?\n/).find(l => l.startsWith(clave));
            if (linea) return linea.split("\t")[1];
        }
    }

    // El juego guarda las fechas como días desde el 14/10/1582
    function fecha(dias) {
        if (!Number(dias)) return tr("sinDatos");
        return new Date(Date.UTC(1582, 9, 14) + Number(dias) * 86400000)
            .toLocaleDateString("es-ES", { timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric" });
    }

    function crearCompanero(idJugador, idEquipo, jugador, nombre, miniface, fondo) {
        const tarjeta = document.createElement("a");
        tarjeta.className = "tarjeta";
        tarjeta.href = `../FichaJugadores.html?id=${idJugador}`;

        const epm = document.createElement("div");
        epm.className = "EPM";
        epm.append(
            texto("posicion", POSICIONES[jugador.preferredposition1] ?? "-"),
            imagen("Equipo", `${BASE}Teams/normals/l${idEquipo}.png`, "Escudo Equipo"),
            texto("media", jugador.overallrating ?? "-")
        );

        tarjeta.append(
            imagen("Fotobg", fondo, "Fondo de la comunidad", FOTO_EQUIPO),
            crearMiniface(miniface),
            epm,
            texto("nombre", nombre)
        );
        return tarjeta;
    }

    async function iniciar() {
        const id = new URLSearchParams(location.search).get("id");
        if (!id) throw new Error("No se ha indicado ningún jugador");
        rotular($(".Juga"), "cargando");

        const [leagues, leagueLinks, playerLinks, players, teams, nombres, nombresDc, editados, minifaces, ciudades] =
            await Promise.all([
                leerTabla(DATOS, "leagues.txt"),
                leerTabla(DATOS, "leagueteamlinks.txt"),
                leerTabla(DATOS, "teamplayerlinks.txt"),
                leerTabla(DATOS, "players.txt"),
                leerTabla(DATOS, "teams.txt", true).then(t =>
                    t.length ? t : leerTabla(NOMBRES, "teams.txt")),
                leerTabla(NOMBRES, "playernames.txt", true),
                leerTabla(NOMBRES, "dcplayernames.txt", true),
                leerTabla(NOMBRES, "editedplayernames.txt", true),
                leerMinifaces(),
                leerCiudades().catch(error => (console.error(error), new Map()))
            ]);

        const jugadores = new Map(players.map(p => [p.playerid, p]));
        const jugador = jugadores.get(id);
        if (!jugador) throw new Error(`No se ha encontrado el jugador ${id}`);

        const porId = new Map([...nombres, ...nombresDc].map(n => [n.nameid, n.name]));
        const porJugador = new Map(editados.map(n => [n.playerid, n]));

        // { comun, nombre, apellidos } de un jugador
        function nombresDe(idJugador) {
            const e = porJugador.get(idJugador);
            const p = jugadores.get(idJugador);
            const nombre = (e ? e.firstname : porId.get(p?.firstnameid)) || "";
            const apellidos = (e ? e.surname : porId.get(p?.lastnameid)) || "";
            const comun = (e ? e.commonname : porId.get(p?.commonnameid)) ||
                [nombre, apellidos].filter(Boolean).join(" ") || `Jugador ${idJugador}`;
            return { comun, nombre, apellidos };
        }

        // Si también está en una selección, se usa su club de una liga española
        const ligas = new Set(leagues
            .filter(l => l.countryid === ID_PAIS || l.leagueid === LIGA_REGIONAL)
            .map(l => l.leagueid));
        const clubes = new Set(leagueLinks.filter(l => ligas.has(l.leagueid)).map(l => l.teamid));
        const suyos = playerLinks.filter(l => l.playerid === id);
        const idEquipo = (suyos.find(l => clubes.has(l.teamid)) ?? suyos[0])?.teamid;

        const equipo = teams.find(t => t.teamid === idEquipo);
        const datosRegion = DATOS_REGION[ciudades.get(equipo?.cityid)];
        const fondo = datosRegion
            ? `${carpeta("banderas")}${encodeURIComponent(datosRegion[2] ?? datosRegion[1] ?? datosRegion[0])}.png`
            : FOTO_EQUIPO;

        const { comun, nombre, apellidos } = nombresDe(id);
        const posicion = POSICIONES[jugador.preferredposition1] ?? "-";
        const secundarias = [...new Set([2, 3, 4, 5, 6, 7]
            .map(n => POSICIONES[jugador[`preferredposition${n}`]])
            .filter(p => p && p !== posicion))];

        document.title = `${comun} | SLDP`;
        ponerMiniface($(".MinifaceJg"), minifaces[id], comun);
        ponerImagen($(".MinifaceBg"), fondo, "Fondo de la comunidad");
        $(".Juga").textContent = comun;
        rotular($(".Nom"), "nombre", nombre || comun);
        rotular($(".Ape"), "apellidos", apellidos || "-");
        rotular($(".Posicion"), "posicion", posicion);
        rotular($(".Posicion2"), "posSec", secundarias.join(", ") || "-");
        rotular($(".FechaNac"), "nacimiento", fecha(jugador.birthdate));
        $(".ValGen").textContent = jugador.overallrating || "-";

        leerPais(jugador.nationality)
            .catch(error => console.error(error))
            .then(pais => { rotular($(".Nacio"), "nacionalidad", pais ?? tr("sinDatos")); });

        // El escudo del equipo lleva a la ficha del equipo
        const escudo = $(".EquipoInf"); // escudo de la cabecera
        if (escudo && idEquipo) {
            ponerImagen(escudo, `${BASE}Teams/normals/l${idEquipo}.png`, equipo?.teamname ?? "Equipo");
            const enlace = document.createElement("a");
            enlace.href = `../PlantillasBD/FichaEquipos.html?id=${idEquipo}`;
            escudo.replaceWith(enlace);
            enlace.append(escudo);
        } else if (escudo) escudo.style.display = "none";

        // Compañeros del mismo equipo con la misma posición principal
        const galeria = $(".GaleriaCompañeros");
        const tarjetas = playerLinks
            .filter(l => l.teamid === idEquipo && l.playerid !== id &&
                POSICIONES[jugadores.get(l.playerid)?.preferredposition1] === posicion)
            .sort((a, b) => jugadores.get(b.playerid).overallrating - jugadores.get(a.playerid).overallrating)
            .map(l => crearCompanero(l.playerid, idEquipo, jugadores.get(l.playerid),
                nombresDe(l.playerid).comun, minifaces[l.playerid], fondo));

        galeria.replaceChildren(...tarjetas);
        if (!tarjetas.length) rotular(galeria, "sinCompaneros");
    }

    // Vuelve a la página anterior; si se entró directamente, va a la lista de jugadores
    $(".regresar").addEventListener("click", evento => {
        evento.preventDefault();
        if (document.referrer && history.length > 1) history.back();
        else window.top.location.href = "/BaseDatosPlantillaBase.html?tipo=Jugadores";
    });

    iniciar().catch(error => {
        console.error(error);
        $(".Juga").textContent = error.message;
        $(".GaleriaCompañeros").textContent = "";
    });
})();
