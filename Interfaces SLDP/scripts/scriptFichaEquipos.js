// Ficha de un equipo: PlantillasBD/FichaEquipos.html?id=...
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

    // Id de la comunidad si el texto es su nombre (en cualquier idioma); si no, undefined
    function idComunidad(texto) {
        const igualar = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
        const otros = { "pais vasco": "Euskadi", "comunidad de madrid": "Madrid", "catalunya": "Cataluña" };
        const buscado = igualar(otros[igualar(texto)] ?? texto);
        return Object.keys(COMUNIDADES_I18N).find(id =>
            [id, ...Object.values(COMUNIDADES_I18N[id])].some(n => igualar(n) === buscado));
    }

    // La localización se traduce cuando es una comunidad; las ciudades se dejan igual
    function mostrarLocalizacion(ciudad) {
        rotular($(".Ciu"), "localizacion", ciudad ?? tr("sinDatos"));
        const id = ciudad && idComunidad(ciudad);
        if (!id) return;
        const valor = document.createElement("span");
        valor.dataset.i18n = id;
        valor.textContent = tr(id);
        $(".Ciu").lastChild.replaceWith(valor); // cambia el texto fijo por uno traducible
    }

    // Nombre del estadio: stadiumassignments.txt; si falta, los locs o stadiums.txt
    async function leerNombreEstadio(idEquipo, idEstadio) {
        // Primero, el nombre asignado al equipo en stadiumassignments.txt
        const asignados = await leerTabla(NOMBRES, "stadiumassignments.txt", true);
        const asignado = asignados.find(a => a.teamid === idEquipo)?.stadiumcustomname;
        if (asignado) return asignado;
        if (!idEstadio) return null;
        const clave = `StadiumName_${idEstadio}`;
        for (const archivo of ["LanguageStrings1.txt", "LanguageStrings2.txt"]) {
            const res = await fetch(BASE + "locs%20lenguas/" + archivo);
            if (!res.ok) continue;
            const linea = (await res.text()).split(/\r?\n/).find(l => l.startsWith(clave + "\t"));
            if (linea) return linea.split("\t")[1];
        }
        const estadios = await leerTabla(NOMBRES, "stadiums.txt", true);
        return estadios.find(s => s.stadiumid === idEstadio)?.name.replace(/^_/, "");
    }

    function ponerImagen(img, src, alt) {
        img.alt = alt;
        img.title = alt;
        img.onerror = () => { img.style.visibility = "hidden"; };
        img.src = src;
    }

    // Enlace a la base de datos de equipos ya filtrada
    function enlazar(img, clave, valor) {
        img.parentElement.href = `BaseDatosPlantillaBase.html?tipo=Equipos&${clave}=${encodeURIComponent(valor)}`;
    }

    function mostrarEquipo(id, equipo, ciudad) {
        const nombre = equipo.teamname;
        document.title = `${nombre} | SLDP`;
        ponerImagen($(".EsEq"), `${BASE}Teams/normals/l${id}.png`, `Escudo ${nombre}`);
        $(".NomEq").textContent = nombre;
        rotular($(".Fun"), "fundacion", Number(equipo.foundationyear) || tr("sinDatos"));
        mostrarLocalizacion(ciudad);
        $(".ValGen").textContent = equipo.overallrating || "-";

        const titulos = [
            ["Liga", equipo.leaguetitles], ["Copa", equipo.domesticcups], ["Champions", equipo.uefa_cl_wins],
            ["Europa League", equipo.uefa_el_wins], ["Conference", equipo.uefa_uecl_wins]
        ].filter(([, n]) => Number(n) > 0);
        const total = titulos.reduce((suma, [, n]) => suma + Number(n), 0);
        const detalle = titulos.map(([t, n]) => `${t}: ${n}`).join(", ");
        rotular($(".Tit"), "titulos", total + (detalle ? ` (${detalle})` : ""));
    }

    function mostrarDivision(liga) {
        const img = $(".Lig");
        const division = !liga ? null : liga.leagueid === LIGA_REGIONAL ? "Regional"
            : Object.keys(DIVISIONES).find(d => DIVISIONES[d] === liga.level);
        if (!division) return void (img.parentElement.style.display = "none");
        ponerImagen(img, `${carpeta("League Logos Normal")}${division}.png`, division);
        enlazar(img, "division", division);
    }

    function mostrarRegion(region) {
        const img = $(".Reg");
        if (!region) return void (img.parentElement.style.display = "none");
        const [nombre, logo = nombre] = DATOS_REGION[region];
        ponerImagen(img, `${carpeta("logos comunidad")}${encodeURIComponent(logo)}.png`, tr(region));
        enlazar(img, "comunidad", ["Ceuta", "Melilla"].includes(region) ? "CeutaMelilla" : region);
    }

    function crearTarjetaJugador(id, jugador, nombre, dorsal, miniface, fondo) {
        const tarjeta = document.createElement("a");
        tarjeta.className = "tarjeta";
        tarjeta.href = `FichaJugadores.html?id=${id}`;

        const epm = document.createElement("div");
        epm.className = "EPM";
        epm.append(
            texto("posicion", POSICIONES[jugador?.preferredposition1] ?? "-"),
            texto("dorsal", dorsal || "-"),
            texto("media", jugador?.overallrating ?? "-")
        );

        tarjeta.append(
            imagen("Fotobg", fondo, "Fondo de la comunidad", FOTO_EQUIPO),
            crearMiniface(miniface),
            epm,
            texto("nombre", nombre)
        );
        return tarjeta;
    }

    async function mostrarPlantilla(id, fondo) {
        const galeria = $(".GaleriaPlantilla");
        rotular(galeria, "cargando");

        const [links, players, nombres, nombresDc, editados, minifaces] = await Promise.all([
            leerTabla(DATOS, "teamplayerlinks.txt"),
            leerTabla(DATOS, "players.txt"),
            leerTabla(NOMBRES, "playernames.txt", true),
            leerTabla(NOMBRES, "dcplayernames.txt", true),
            leerTabla(NOMBRES, "editedplayernames.txt", true),
            leerMinifaces()
        ]);

        const jugadores = new Map(players.map(p => [p.playerid, p]));
        const porId = new Map([...nombres, ...nombresDc].map(n => [n.nameid, n.name]));
        const porJugador = new Map(editados.map(n => [n.playerid, n]));

        function nombreDe(idJugador) {
            const e = porJugador.get(idJugador);
            if (e) return e.commonname || `${e.firstname} ${e.surname}`;
            const p = jugadores.get(idJugador);
            return porId.get(p?.commonnameid) ||
                [porId.get(p?.firstnameid), porId.get(p?.lastnameid)].filter(Boolean).join(" ") ||
                `Jugador ${idJugador}`;
        }

        // Ordenada de portero a delantero y, dentro de cada posición, por media
        const posicion = l => Number(jugadores.get(l.playerid)?.preferredposition1 ?? 99);
        const media = l => Number(jugadores.get(l.playerid)?.overallrating ?? 0);
        const tarjetas = links
            .filter(l => l.teamid === id)
            .sort((a, b) => posicion(a) - posicion(b) || media(b) - media(a))
            .map(l => crearTarjetaJugador(l.playerid, jugadores.get(l.playerid), nombreDe(l.playerid),
                l.jerseynumber, minifaces[l.playerid], fondo));

        galeria.replaceChildren(...tarjetas);
        if (!tarjetas.length) rotular(galeria, "sinJugadores");
    }

    async function iniciar() {
        const id = new URLSearchParams(location.search).get("id");
        if (!id) throw new Error("No se ha indicado ningún equipo");
        rotular($(".NomEq"), "cargando");

        const [leagues, leagueLinks, teams, estadios, ciudades] = await Promise.all([
            leerTabla(DATOS, "leagues.txt"),
            leerTabla(DATOS, "leagueteamlinks.txt"),
            leerTabla(DATOS, "teams.txt", true).then(t =>
                t.length ? t : leerTabla(NOMBRES, "teams.txt")),
            leerTabla(NOMBRES, "teamstadiumlinks.txt", true),
            leerCiudades().catch(error => (console.error(error), new Map()))
        ]);

        const equipo = teams.find(t => t.teamid === id);
        if (!equipo) throw new Error(`No se ha encontrado el equipo ${id}`);
        const region = ciudades.get(equipo.cityid);

        const ligas = new Map(leagues
            .filter(l => l.countryid === ID_PAIS || l.leagueid === LIGA_REGIONAL)
            .map(l => [l.leagueid, l]));
        const enlaceLiga = leagueLinks.filter(l => l.teamid === id && ligas.has(l.leagueid)).pop();

        mostrarEquipo(id, equipo, NOMBRE_CIUDAD.get(equipo.cityid));
        mostrarDivision(ligas.get(enlaceLiga?.leagueid));
        mostrarRegion(region);

        const idEstadio = estadios.find(s => s.teamid === id)?.stadiumid;
        leerNombreEstadio(id, idEstadio)
            .catch(error => console.error(error))
            .then(estadio => { rotular($(".Est"), "estadio", estadio ?? tr("sinDatos")); });

        const bandera = region && DATOS_REGION[region];
        const fondo = bandera
            ? `${carpeta("banderas")}${encodeURIComponent(bandera[2] ?? bandera[1] ?? bandera[0])}.png`
            : FOTO_EQUIPO;
        await mostrarPlantilla(id, fondo);
    }

    // Vuelve a la página anterior; si se entró directamente, va a la lista de equipos
    $(".regresar").addEventListener("click", evento => {
        evento.preventDefault();
        if (document.referrer && history.length > 1) history.back();
        else window.top.location.href = "/BaseDatosPlantillaBase.html?tipo=Equipos";
    });

    iniciar().catch(error => {
        console.error(error);
        $(".NomEq").textContent = error.message;
        $(".GaleriaPlantilla").textContent = "";
    });
})();
