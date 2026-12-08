# cmanquehue

Requerimiento: crear una plataforma tipo guía urbana que conecte el área Manquehue para compartir contactos y lugares destacados.
Guia urbana, guia de barrio.

## Requerimientos
- **REQ01 - Destacados al inicio:** Al cargar la página deben verse los destacados de la franja ya cargados en el mapa. (OK)
- **REQ02 - Filtro por categorías:** El filtro carga dinámicamente un checkbox por cada categoría (`type`) leída en producción; al clicarlos muestran los pines como resultados. (OK)
- **REQ03 - Destacados interactivos:** El destacado se comporta como el pin; al pasar el cursor sobre la tarjeta se abre el popup del pin y al clicarla hace *flyTo* a él y queda abierto. (OK)
- **REQ04 - Flag de borradores:** Si URL incluye `?drafts=true`, la aplicación carga adicionalmente `drafts.json`, y renderizar todos los borradores visibles de inmediato en el mapa sin afectar el carrusel de destacados de producción. (OK)
- **REQ05 - Estilo pin borrador:** Los pines `drafts.json` color blanco semitransparente (`rgba(255, 255, 255, 0.72)`), borde y punto cdentral magenta (`#ff00ff`), mayor prioridad de superposición (`zIndexOffset: 300`) y distintivo `DRAFT` en su popup. (OK)
- **REQ06 - Glass card:** Implementar un nuevo tipo de tarjeta "featured-glass" (https://liquidglasshq.com/detail/liquid-glass-card,https://liquidglasshq.com/detail/liquid-glass-navigation). (PENDING)

## Wireframe
    +---------------------------------------------------------+
    |  [X] Áreas verdes   [x] Baños   [x] Café  ...           |  <-- filtro: *type*
    +---------------------------------------------------------+
    |    Destacado 1    |  Destacado 2    |    Destacado 3    |
    +-------------------+-----------------+-------------------+
    |                                                         |
    |                         MAPA GRANDE                     |
    |                 (Resultados / Pines)                    |
    |                                                         |
    +---------------------------------------------------------+

## Lanzamiento de Categorías
| Fase | Categorías | Notas / Detalles |
| :--- | :--- | :--- |
| **Fase 1**: Lanzamiento inicial | Áreas verdes<br>Baños<br>Café<br>Cines<br>Comercio<br>Cultura<br>Farmacias<br>Seguridad<br>Vegetales | Versión mínima (MVP) |
| **Fase 2**: Lanzamiento destacados | Clasificados | Versión simple de clasificados destacados |
| **Fase N** *(Explorar para analizar)* | Agua<br>Bienestar<br><br><br>Servicentros<br>Turismo<br>Clasificados<br>Directorio<br>Contactos | Clasificados (Ofrezco/Necesito: Producto/Servicio: Arriendos/Habitaciones)<br>Servicentros (tag) |
| **Descartados** | Llaves<br>Contacto | — |

+ofertas

| Fase | Cadenas |
| :--- | :--- |
| **Fase 1** | c<br>conecta<br>café<br>cine<br>comercio<br>cultura<br>comuna<br>ciudad<br>centro |
| **Fase 2 y N** | contactos<br>compendio<br>clasificados<br>cicerone |


### Enfoques de Secuencia (Prefijos)

**I. Guía Viva - Verbos de acción**: Invitaciones directas a interactuar con el barrio y el mapa.
- **Cadenas**: `c`, `conecta`, `conoce`, `camina`, `comparte`, `compra`, `consulta`, `cuida`

**II. Bienestar y Pausa - Sensorial**: Prioriza calma, entorno y cercanía para transmitir equilibrio cotidiano.
- **Cadenas**: `c`, `calma`, `camina`, `café`, `cultura`, `cuidado`, `cerca`, `comunidad`

**III. Zoom In - De la urbe al encuentro personal**: Ubica primero el contexto macro y cierra el lente hasta llegar a la experiencia íntima.
- **Fase 1**: `c`, `ciudad`, `comuna`, `centro`, `comercio`, `cultura`, `cine`, `café`, `conecta`

**IV. Propósito → Disfrute → Territorio**: Abre declarando qué hace la plataforma, pasa al estilo de vida y cierra con escala geográfica.
- **Fase 1**: `c`, `conecta`, `café`, `cultura`, `cine`, `comercio`, `centro`, `comuna`, `ciudad`


### Sistema de Núcleo Invariante
Cambio de color de negro a verde en destacados de categorias seleccionadas como agrupación perceptiva de destacados.
Obs:pasar de negro a verde oscuro sobretodo porque el punto blanco permanecerá, quizas el punto siga agrupando a los destacados mas que la categoria seleccionada.
sol: usar verde más claro.
| Tipo de lugar | Color pin | Color borde pin | Color centro pin |
| :--- | :--- | :--- | :--- |
| **Destacado** (ninguna cat sel.) | ecfdf5 | Blanco | Blanco |
| **Estándar** (cat. sel.) | 0f5229 (intención activa) | Blanco | `<sin>` |
| **Destacado** (cat. sel.) | Pasa de ecfdf5 a 0f5229 (intención activa) | Blanco | Blanco |

### Tipos de Destacados (`featured`)

| Tipo de lugar | Pin en mapa | Badge en tarjeta | Posición | Valor `featured` |
| :--- | :--- | :--- | :--- | :--- |
| Estándar | Negro · punto y borde blanco | — | Solo mapa | *(vacío)* |
| Destacado | Verde · punto y borde blanco | Verde (`★ Destacado`) | Carrusel | `featured` |

### Destacados avanzados

| Tipo de lugar | Pin en mapa | Badge en tarjeta | Posición | Valor `featured` |
| :--- | :--- | :--- | :--- | :--- |
| Destacado fijo | Verde · punto y borde blanco | Verde (`★ Destacado`) | Fijo (izquierda) | `featured-fix` |
| Destacado Gold | Verde · punto y borde dorado | Dorado (`★ Destacado`) | Carrusel | `featured-gold` (ex-featured-premium) |
| Destacado Gold fijo | Verde · punto y borde dorado | Dorado (`★ Destacado`) | Fijo (izquierda) | `featured-gold-fix` (ex-featured-premium-fix) |

## Fuente de la verdad y generación de archivos JSON

Este documento (`.md`) es la **única fuente de la verdad (SSOT)** de todos los lugares. A partir de las tablas definidas más abajo, se deben generar siempre **dos archivos JSON estáticos** excluyendo el campo `status` del objeto final:

1. **`lugares.json` (Producción):** Agrupa únicamente todas las filas cuyo `status` sea `published`. Es el único archivo que carga la aplicación por defecto.
2. **`drafts.json` (Borradores):** Agrupa únicamente todas las filas cuyo `status` sea `draft`. Solo se descarga cuando la URL contiene `?drafts=true`.

### Estructura de columnas en Markdown y mapeo a JSON
Todas las tablas de lugares siguen estrictamente este orden de columnas:

| Columna `.md` | Clave JSON | Obligatorio | Descripción / Formato |
| :--- | :--- | :--- | :--- |
| `status` | *(no se exporta)* | Sí | Estado editorial: `published` o `draft`. Define en qué JSON se agrupa. |
| `xy` | `xy` | Sí | Array numérico de coordenadas `[latitud, longitud]`. |
| `type` | `type` | Sí | Categoría única principal que genera los checkboxes superiores. |
| `n` | `n` | Sí | Nombre del lugar. |
| `tags` | `tags` | Sí | Lista separada por comas en `.md` $\rightarrow$ Array de strings `["tag1", "tag2"]` en JSON. |
| `d` | `d` | Sí | Dirección y comuna. |
| `desc` | `desc` | Sí | Descripción breve del lugar. |
| `featured` | `featured` | No | Nivel de destacado: `featured`, `featured-premium`, `featured-premium-fix` o vacío (se omite la clave en JSON si está vacío). |

## LUGARES FASE 1

### Áreas verdes - OK
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.412914089805064, -70.57019867606523] | Áreas verdes | Plaza del Inca | Áreas verdes, Esparcimiento | La Capitanía con Del Inca | Plaza ovalada con canil, juegos infantiles y sombra. | featured |
| published | [-33.41394907127003, -70.55840319782948] | Áreas verdes | Plaza IV Centenario | Áreas verdes, Esparcimiento | Pdte. Sebastian Piñera con H. de Magallanes | Plaza triangular  con juegos infantiles y sombra. | |
| published | [-33.4144460892731, -70.55721496666324] | Áreas verdes | Plaza Cordova Capital | Áreas verdes, Esparcimiento | VI Centenario, Las Condes | Plaza triangular con sombra. | |
| published | [-33.40663754848358, -70.5700403031414] | Áreas verdes | Plaza Plazoleta | Áreas verdes, Esparcimiento | Saturno, Las Condes | Área verde peatonal con bancas y sombra. | |
| published | [-33.4067003566781, -70.57265812815965] | Áreas verdes | Plaza Pakistán | Áreas verdes, Esparcimiento | Saturno, Las Condes | Plaza con monumento, césped y sombra. | |
| published | [-33.4087231969554, -70.57251857744525] | Áreas verdes | Plaza Bajadoz | Áreas verdes, Esparcimiento | Bajadoz, Las Condes | Área verde urbana con bancas y sombra. | |
| published | [-33.41001065836165, -70.5699415581997] | Áreas verdes | Plaza Plazuela Apoquindo | Áreas verdes, Esparcimiento | Saturno, Las Condes | Plazoleta de paso con bancas y árboles. | |
| published | [-33.41121435300277, -70.57500696720585] | Áreas verdes | Plaza Antonio Pigafetta | Áreas verdes, Esparcimiento | Av. Apoquindo, Las Condes | Plaza vecinal con césped, bancas y sombra. | |
| published | [-33.40861789120131, -70.56582893237024] | Áreas verdes | Plaza Plazoleta IV Centenario | Áreas verdes, Esparcimiento | Apoquindo-Piñera, Las Condes | Plazoleta esquinera con árboles y bancas. | |
| published | [-33.41388112678805, -70.59216796204] | Áreas verdes | Plaza Loreto | Áreas verdes, Esparcimiento | Av. El Golf 40, Las Condes | Plaza vecinal tranquila con áreas verdes. | |
| published | [-33.38902252738233, -70.55339763429406] | Áreas verdes | Plaza Nicaragua | Áreas verdes, Esparcimiento | Las Tranquera, Vitacura | Espacio abierto ideal para descanso. | |
| published | [-33.389257749774224, -70.55240399858322] | Áreas verdes | Plaza Panamá | Áreas verdes, Esparcimiento | Las Tranquera, Vitacura | Espacio abierto ideal para descanso. | |
| published | [-33.40367229319894, -70.57351788859111] | Áreas verdes | Parque Araucano | Áreas verdes, Baños, Estacionamientos | Av. Presidente Riesco, Las Condes | Gran área verde con rosedal, canchas y juegos. | |
| published | [-33.40093324102497, -70.56727727209548] | Áreas verdes | Parque Juan Pablo II | Áreas verdes, Baños, Estacionamientos | Pdte. Riesco 6350, Las Condes | Parque con grandes áreas verdes que cuenta con baños | |
| published | [-33.40847068313015, -70.54367595267487] | Áreas verdes | Parque Los Dominicos | Áreas verdes | Patagonia, Las Condes | Parque patrimonial junto al Pueblito Los Dominicos. | |
| published | [-33.40847068313015, -70.54367595267487] | Áreas verdes | Parque Antonia Soledad | Áreas verdes | Cam. El Alba, Las Condes | Parque patrimonial junto al Parque Los Dominicos. | |
| published | [-33.42893754948577, -70.55370166437653] | Áreas verdes | Plaza Manuel Claro Vial | Áreas verdes | Av. Tomás Moro con Manuel Claro Vial, Las Condes | Plaza vecinal con áreas verdes y juegos para niños. | |
| published | [-33.43015469776732, -70.54753961462261] | Áreas verdes | Parque Padre Hurtado | Áreas verdes, Estacionamientos | Av. Francisco Bilbao 8065, Las Condes | Extenso parque intercomunal con quinchos y zonas familiares. | |
| published | [-33.39734985036307, -70.53484764438448] | Áreas verdes | Acceso al Cerro Calan | Áreas verdes | Camino del Observatorio 1515, Las Condes | 07:30 a 20:00 - Sendero peatonal en Cerro Calán. | |
| published | [-33.41674508939776, -70.53973721977438] | Áreas verdes | Parque Santa Rosa de Apoquindo | Áreas verdes, Baños | Av. Cristóbal Colón con Padre Hurtado, Las Condes | Parque barrial con áreas verdes, juegos y baños. | |
| published | [-33.396099739985026, -70.56757932336271] | Áreas verdes | Parque Cuauhtémoc | Áreas verdes | Fernando de Arguello con Brasilia, Vitacura | Parque con zona ejercicio, pista de patinaje, gran rampa y pileta. | |
| published | [-33.4147186895757, -70.58741195651798] | Áreas verdes | Plaza Mustafa Kemal Atatürk | Áreas verdes | Av Apoquindo, Golda Meir y Las Torcasas, Las Condes | Plaza con monumentos y gran fuente de agua. | |
| published | [-33.42793692754386, -70.56995440416928] | Áreas verdes | Plaza La Concordia | Áreas verdes | Sebastián Elcano / Latadía, Las Condes | Plaza residencial con juegos infantiles y zona canina. | |
| published | [-33.42428273216163, -70.54709649101667] | Áreas verdes | Plaza María Luisa Bombal | Áreas verdes | Pdte. Piñera esq. A. Fleming, Las Condes | Plaza de barrio con máquinas de calistenia. | |
| published | [-33.42354928173788, -70.54676664842637] | Áreas verdes | Plaza La Comarca | Áreas verdes | Pdte. Piñera esq. Fuente Ovejuna, Las Condes | Espacio vecinal con multicancha, ciclovía y juegos. | |
| published | [-33.42354928173788, -70.54676664842637] | Áreas verdes | Plaza Pisson | Áreas verdes | A. Fleming esq. Chiu Chiu, Las Condes | Espacio vecinal con bancas, árboles y cesped. | |
| published | [-33.42674887760673, -70.57885119299392] | Áreas verdes | Plaza Papa Juan Pablo II | Áreas verdes | Isabel La Católica / Sta. Adriana, Las Condes | Plaza tranquila con canil cerrado y bebederos. | |
| published | [-33.397293013024395, -70.5670291237059] | Áreas verdes | Plaza Brasilia | Áreas verdes | Mario González esq. Brasilia, Las Condes | Área verde vecinal al sur de Av. Presidente Kennedy. | |
| published | [-33.3952587637401, -70.56795007323663] | Áreas verdes | Plaza Brasilia | Áreas verdes | Fernando de Arguello esq. Brasilia, Vitacura | Plaza residencial con áreas verdes al norte de Av. Presidente Kennedy. | |
| published | [-33.414571525380794, -70.59852046338065] | Áreas verdes | Plaza Perú | Áreas verdes | Av. Isidora Goyenechea con Augusto Leguía Norte, Las Condes | Plaza urbana con fuente de agua, bancas y sombra. | |

### Baños - OK
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.4097390639714, -70.56708107537264] | Baños | Baños Apumanque por Manquehue | Públicos, Agua | Av. Manquehue Sur 31, Las Condes | Servicios higiénicos gratuitos: Nivel -1 acceso por Manquehue. | |
| published | [-33.40987269319149, -70.56774482258236] | Baños | Baños Apumanque zona escaleras centrales | Públicos, Agua | Apumanque, Las Condes | Servicios higiénicos gratuitos: Zona central escaleras dentro de centro comercial. | |
| published | [-33.414296337184275, -70.58469167429558] | Baños | Baños Subcentro Escuela Militar | Pagados, Agua | Subcentro, Las Condes | Baños públicos pagados dentro en galería comercial subcentro. | |
| published | [-33.40364288190481, -70.57352739141214] | Baños | Baños Parque Araucano | Públicos, Agua | Av. Presidente Riesco con Rosario Nte, Las Condes | Servicios higiénicos gratuitos con acceso universal en parque. | |
| published | [-33.40079891002582, -70.56726182604592] | Baños | Baños Parque Juan Pablo II | Públicos, Agua | Av. Presidente Riesco con Estocolmo, Las Condes | Sanitarios públicos gratuitos acceso Pdte. Riesco Estocolmo. | |
| published | [-33.408098991861685, -70.5411170414715] | Baños | Baños Pueblito Los Domínicos | Públicos, Agua | Pueblito Los Dominicos, Las Condes | Servicios higiénicos gratuitos al interior del centro artesanal. | |

## Café - OK
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.41044362647054, -70.57034828562276] | Café | Pastelería Roggendorf | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | featured |
| published | [-33.41080417858497, -70.56677912388918] | Café | Castaño | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | |
| published | [-33.40779973300173, -70.56852008877993] | Café | Castaño | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | |
| published | [-33.41052025216546, -70.56626106370491] | Café | Café Gattuso | Cafetería, Café, Baños clientes | Av. Manquehue Sur 370, Las Condes | Café de especialidad, jugos, repostería y baños | featured |
| published | [-33.411199496690195, -70.56564833991564] | Café | El Rincón de María Teresa | Cafetería, Café | María Teresa 6229, Las Condes | Café de especialidad, dulces, jardín y papelería Indigo de Papel | featured |

### Cines - OK
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.40206958772903, -70.57871533533807] | Cines | Cinépolis Parque Arauco | Cine, IMAX, 4DX, VIP, Comercio, Baños clientes | Av. Presidente Kennedy 5413, Las Condes | Complejo de cine con salas tradicionales, VIP, 4DX e IMAX en Parque Arauco. | |
| published | [-33.39120273977077, -70.54493738256838] | Cines | Cinemark Alto Las Condes | Cine, XD, Premier, Comercio, Baños clientes | Av. Presidente Kennedy 9001, Las Condes | Complejo de cine con salas tradicionales, XD y Premier en Alto Las Condes. | |
| published | [-33.39869318244419, -70.5985183702277] | Cines | Cinépolis Casa Costanera | Cine, VIP, Comercio, Baños clientes | Av. Nueva Costanera 3900, Vitacura | Salas de cine tradicionales y formato VIP en centro comercial Casa Costanera. | |
| published | [-33.44746484326967, -70.5709052598032] | Cines | Cinépolis La Reina | Cine, Comercio, Baños clientes, Estacionamientos | Av. Ossa 655, La Reina | Complejo de salas de cine tradicionales con estacionamiento en Av. Ossa. | |
| published | [-33.418009923021714, -70.60665867477222] | Cines | Cineplanet Costanera Center | Cine, 4DX, VIP, Comercio, Baños clientes | Av. Andrés Bello 2425, Providencia | Complejo de cine con salas tradicionales, 4DX y VIP en Costanera Center. | |
| published | [-33.45214082064357, -70.56982247538409] | Cines | Cinépolis Mallplaza Egaña | Cine, IMAX, 4DX, VIP, Comercio, Baños clientes | Av. Larraín 5862, La Reina | Complejo de cine con salas IMAX, 4DX, VIP y tradicionales en Mallplaza Egaña. | |
| published | [-33.40143446326058, -70.51472207626571] | Cines | Cinépolis Paseo Los Domínicos | Cine, Comercio, Baños clientes, Estacionamientos | Camino El Alba 11969, Las Condes | Salas de cine tradicionales en centro comercial Paseo Los Domínicos. | |
| published | [-33.4153437802433, -70.54128190364081] | Cines | Cinépolis Mallplaza Los Domínicos | Cine, 4DX, VIP, Comercio, Baños clientes | Av. Padre Hurtado Sur 875, Las Condes | Complejo de cine con salas tradicionales, 4DX y VIP en Mallplaza Los Domínicos. | |

## Cultura - OK
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.4083646023998, -70.54177452267406] | Cultura | Pueblito Los Dominicos | Cultura, Artesanía, Patrimonio, Comercio, Baños | acceso Av. Los Domínicos, Las Condes | Pueblo artesanal patrimonial con talleres de oficios, tiendas, gastronomía típica, jardines y baños. | |
| published | [-33.406501097424574, -70.56199967661769] | Cultura | Corporación Cultural de Las Condes | Cultura, Exposiciones, Arte, Teatro, Baños | Av. Apoquindo 6570, Las Condes | Centro cultural en casona patrimonial con salas de exposición, jardines, biblioteca y talleres. | |
| published | [-33.41899200654395, -70.53920481874788] | Cultura | Casona Santa Rosa de Apoquindo | Cultura, Museo, Arte, Patrimonio, Baños | Av. Padre Hurtado Sur 1195, Las Condes | Casona histórica con el Museo de la Chilenidad y exposiciones temporales. | |
| published | [-33.38405453594536, -70.55280283693678] | Cultura | Corporación Cultural de Vitacura | Cultura, Exposiciones, Arte, Patrimonio, Baños | Av. Presidente Kennedy 9350, Vitacura | Centro cultural en casona patrimonial con salas de exposición, talleres, jardines y baños. | |

-33.41432092256213, -70.59542246492167 - Museo Interactivo Las Condes (MUI)   - Isidora Goyenechea 3400, 7550089 Las Condes, Región Metropolitana

## Comercio - OK
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.40987898388022, -70.56734686902954] | Comercio | Centro Comercial Apumanque | Comercio, Baños clientes, Agua, Café | Av. Manquehue Sur 31, Las Condes | Galería comercial con tiendas variadas. | |
| published | [-33.410069565224255, -70.5706950055437] | Comercio | Caracol Vips | Comercio, Galería, Servicios, Baños clientes | Av. Apoquindo 5681, Las Condes | Galería comercial tipo caracol junto a Metro Manquehue con tiendas, servicios y reparaciones. | |
| published | [-33.408432677602136, -70.56479518848509] | Comercio | Rampa de las Flores | Comercio, Florerías, Galería | Av. Apoquindo 6415, Las Condes | Galería comercial tradicional especializada en florerías, arreglos florales y regalos. | |

## Farmacias - OK
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.40962626341294, -70.5689965355551] | Farmacias | Farmacia Salcobrand Apoquindo | Farmacias, Comercio | Av. Apoquindo con Los Sargazos, Las Condes | Farmacia con venta de medicamentos y productos de cuidado personal. | |
| published | [-33.40966409219459, -70.56915916504575] | Farmacias | Farmacia Dr. Simi | Farmacias, Comercio | Av. Apoquindo con Los Sargazos, Las Condes | Farmacia con medicamentos genéricos, bioequivalentes y productos de salud. | |
| published | [-33.409570046316375, -70.56873115313496] | Farmacias | Farmacia Cruz Verde Apoquindo | Farmacias, Comercio | Av. Apoquindo con Los Sargazos, Las Condes | Farmacia y productos de cuidado personal en eje Av. Apoquindo. | |
| published | [-33.40933726934821, -70.56799563850966] | Farmacias | Ecofarmacia | Farmacias, Comercio | Av. Apoquindo / Av. Manquehue, Las Condes | Farmacia con medicamentos, dermocosmética y productos de cuidado personal. | |
| published | [-33.409589907450446, -70.56723680198962] | Farmacias | Farmacias Ahumada Apumanque | Farmacias, Comercio | Av. Manquehue Sur 31, Las Condes | Farmacia dentro de Centro Comercial Apumanque con medicamentos y perfumería. | |
| published | [-33.410652187807365, -70.56623151942408] | Farmacias | Farmacia Marketcare | Farmacias, Comercio | Av. Manquehue Sur 370, Las Condes | Farmacia con venta de medicamentos, suplementos y productos de cuidado personal. | |
| published | [-33.41082199152556, -70.56681341288741] | Farmacias | Farmacia Cruz Verde Manquehue Sur | Farmacias, Comercio | Av. Manquehue Sur / María Teresa, Las Condes | Farmacia y productos de cuidado personal en sector Manquehue Sur. | |
| published | [-33.4081669394127, -70.55336738026242] | Farmacias | Farmacia Cruz Verde Apoquindo 7272 | Farmacias, Comercio | Av. Apoquindo 7272, Las Condes | Farmacia con venta de medicamentos y productos de cuidado personal. | |
Pharmacies Knop - Apoquindo | Av. Apoquindo 6029, Las Condes, Región Metropolitana
Knop | Mar de Los Sargazos 5881, Local 07, 7580003 Las Condes, Región Metropolitana
Farmacias Manquel - Las Condes | O'connell 64, 7560498 Las Condes, Región Metropolitana
Farmacias Ahumada | Rosario Nte 90, 7561113 Las Condes, Región Metropolitana
Farmacias Cruz Verde - Av Apoquindo 5680
Farmacia Hahnemann | Av. Apoquindo 6210, 7561215 Las Condes, Región Metropolitana
Farmacias La Rebaja | Av. Apoquindo 6422, 7560903 Santiago, Las Condes, Región Metropolitana
Farmacias Ahumada | Los Militares N° 6872, Loc 9, 7560404 Las Condes, Región Metropolitana
Farmacias del Dr. Simi | Av. Apoquindo 6832, 7560860 Las Condes, Región Metropolitana
Farmacia Manquehue | Av. Las Condes 6819, 7560859 Las Condes, Región Metropolitana
FARMACIA GRYCAL FARMA | Av. Apoquindo 7016, Loc B, 7571727 Las Condes, Región Metropolitana
Farmacias del Dr. Simi | Av. Apoquindo 7240, Loc 9, 7571731 Santiago, Las Condes, Región Metropolitana
pharmacy Salcobrand | Avenida Tomás Moro 20, 7570038 Las Condes, Región Metropolitana
Farmacias del Dr. Simi | Av. Apoquindo 8613, LOCAL 4, Las Condes, Región Metropolitana
Farmacias Cruz Verde | Patagonia 19, 7570033 Las Condes, Región Metropolitana
Farmacia Salcobrand | Patagonia 99, Las Condes, Región Metropolitana
Farmacia Farmex | Padre Hurtado Central 1531, Loc 4, 7561052 Santiago, Las Condes, Región Metropolitana
-33.416092729838915, -70.54065241970288 | Farmacias Cruz Verde | Mallplaza Los Dominicos
-33.41568259012399, -70.54108815817443 | Farmacias Ahumada | Mallplaza Los Dominicos
-33.415593597288584, -70.54010079333995 | Farmacias Salcobrand | Mallplaza Los Dominicos
-33.41710046041049, -70.55440151888547 | Farmacia Salcobrand | Av.Presidente Sebastián Piñera Echenique 933, 7570588 Las Condes, Región Metropolitana 
-33.41727119857516, -70.5527136930778 | cruz verde | Los Dominicos 7550 esq. Rot. Atenas, Las Condes, Región Metropolitana
-33.428574803393005, -70.57054087124568 | Farmacia La Concordia | Manuel Barrios 5065, Loc 3, 7550000 Las Condes, Región Metropolitana
-33.42611821724241, -70.57052190408432 | Farmacia Cruz Verde | Isabel La Católica 5075, Las Condes, Región Metropolitana
-33.418962541494054, -70.57190935265824 | Farmacias Salcobrand | Av. Cristóbal Colón N° 5081, Las Condes, Región Metropolitana
-33.41855611829516, -70.57216399529553 | Farmacias Ahumada | Av. Cristóbal Colón 5090, 7580254 Santiago, Las Condes, Región Metropolitana
-33.41697729695419, -70.56499448181843 | Cruz Verde Pharmacy | Av. Cristóbal Colón 5973, 7580172 Las Condes, Región Metropolitana
-33.41700553319546, -70.56536265568819 | Farmacias Aragon | Av. Cristóbal Colón 5973, 7580172 Las Condes, Región Metropolitana
 -33.41644386057239, -70.56521375557917 | Salcobrand Pharmacy | Av. Cristóbal Colón N° 6064, 7580172 Las Condes, Región Metropolitana
 -33.416623763158164, -70.56000860790128 | Hernando de Magallanes 972, 7550000 Las Condes, Región Metropolitana
-33.41766319126785, -70.55846279438663 | farmacias ahumada | Piacenza 1020
-33.42482760948882, -70.56449774737118 | Farmacia Salcobrand | Av. Manquehue Sur 1581, 7580439 Las Condes, Región Metropolitana
-33.42510972364919, -70.56451542380799 | Farmacias Ahumada | Av.Isabel La Católica, Av. Manquehue Sur 6072, Santiago, Las Condes, Región Metropolitana
-33.42534534395724, -70.56344666584717 | Farmacia Lorena | Isabel La Católica 6113, 7571213 Las Condes, Región Metropolitana
 -33.41867976506197, -70.59871068335408 | Farmacia FarmaGente | Napoleón 2943, 7550286 Santiago, Las Condes, Región Metropolitana
-33.41671002487438, -70.60068740052945 | Salcobrand | Roger de Flor N° 2800, L-D y E, 7550181 Las Condes, Región Metropolitana
 -33.4158159445895, -70.60443006859336 | Cruz Verde - Av Vitacura 2700, local 101, 7550597 Las Condes, Región Metropolitana
-33.41569582216967, -70.60437630854956 | Salcobrand - Av Vitacura N° 2710, Local 102, 7550597 Las Condes, Región Metropolitana
-33.41697776570609, -70.60452330696137 | Farmacias Elemental | Tajamar 291, 7550191 Las Condes, Región Metropolitana
-33.41529510586471, -70.6015367866228 | Cruz Verde | Av. El Bosque Nte. 190, Las Condes, Región Metropolitana
-33.41628342466184, -70.60079912204513 | Farmacias Ahumada | Av. El Bosque Nte. 124, 7550181 Las Condes, Región Metropolitana
-33.41367524911037, -70.6021723130366 | Farmacias Ahumada   - Isidora Goyenechea 2888, 7550033 Las Condes, Región Metropolitana
-33.41394879377361, -70.59335632754832 | Farmacias Cruz Verde - Isidora Goyenechea 3600, 7550053 Las Condes, Región Metropolitana
-33.41672091058975, -70.59524216406872 - Cruz Verde - Av. Apoquindo 3337, 7550205 Las Condes, Región Metropolitana
-33.416725756235245, -70.59507674992771 - Farmacias Knop -  Av. Apoquindo 3357, 7550205 Las Condes, Región Metropolitana
-33.41669516299876, -70.59490768735726 - Salcobrand - Av. Apoquindo N° 3363, L-2, 7550206 Las Condes, Región Metropolitana
-33.416635198289114, -70.59421442274994 - Farmacias Ahumada - Enrique Foster Norte, N° 39, 7550163 Las Condes, Región Metropolitana
-33.41496592391805, -70.5886637350759 - Farmacias Centro Médico - Av. Apoquindo 4124, 7550112 Las Condes, Región Metropolitana
-33.4148641483744, -70.58799132685571 - Farmacias Centro Médico - Av. Apoquindo 3990, 7550112 Las Condes, Región Metropolitana
-33.415610531889016, -70.58937232493852 - Farmacias Salcobrand - Alcántara N° 44, 7550159 Las Condes, Región Metropolitana 
-33.41628391854994, -70.59314969648734 - Cruz Verde - Av. Apoquindo 3539, 7550197 Las Condes, Región Metropolitana
-33.415986053459946, -70.59367828504506 - Espacio Salcobrand - Av. Apoquindo 3472, 7550105 Las Condes, Región Metropolitana
-33.41510972814638, -70.58515029624418 - cruz verde - Asturias 4351, Las Condes
-33.415148859711465, -70.58490854110376 - farmacia Abba - Av. Apoquindo 4351, Loc 10, 7550149 Las Condes, Región Metropolitana
-33.41058860408581, -70.5745076480359 - Farmacias Salcobrand - Av. Apoquindo N°5240, L-2, Las Condes, Región Metropolitana
-33.41088815320341, -70.5764881148239 - Cruz Verde - Av. Apoquindo 5020, 7560957 Las Condes, Región Metropolitana
-33.412469979206406, -70.57879522549982 -Farmacias Ahumada - Av. Apoquindo, N° 4831, 7580067 Santiago, Las Condes, Región Metropolitana
 -33.41364670978357, -70.5819603392684 - Cruz Verde - Evaristo Lillo 29, Loc 1, 7580110 Las Condes, Región Metropolitana
-33.413229452895756, -70.58267245256091 - Salcobrand - Av. Apoquindo N° 4610, Loc 1, Las Condes, Región Metropolitana
-33.41300668251373, -70.58209041321386 - Farmacias Ahumada - Av. Apoquindo 4554, 7560969 Las Condes, Región Metropolitana
-33.41367819389629, -70.58407528237103-Farmacias Knop Subcentro- Av. Apoquindo 4400, 7550000 Las Condes, Región Metropolitana
-33.41382596010615, -70.58424157932734-Cruz Verde Subcentro-Metro Escuela Militar - Av. Apoquindo 4400, 7580613 Las Condes, Región Metropolitana


## Seguridad
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.39426837814984, -70.55417899938567] | Seguridad | 17ª Comisaría Las Condes | 133, Comisaría, Seguridad | Las Tranqueras 840, Las Condes | Comisaría principal del sector poniente y centro. | |
| published | [-33.40434882071227, -70.53810205123906] | Seguridad | 47ª Comisaría Los Dominicos | 133, Comisaría, Seguridad | Camino El Alba 9210, Las Condes | Comisaría operativa para el sector oriente comunal. | |
| published | [-33.38933976934616, -70.55450089192355] | Seguridad | 37° Comisaría Vitacura | 133, Comisaría, Seguridad, Baños | Puerto Rico 7905, Vitacura | Comisaría cuenta con baños | |
| published | [-33.408689235593805, -70.54519053972913] | Seguridad | Seguridad Ciudadana Las Condes | 1402, Seguridad Municipal, Seguridad | Patagonia 29, Las Condes | Central operativa de seguridad y vigilancia municipal (1402). | |
| published | [-33.40955733017721, -70.56945932030182] | Seguridad | Seguridad Ciudadana Las Condes | 1402, Seguridad Municipal, Seguridad | Av. Apoquindo / Sargazos, Las Condes | Punto de seguridad y vigilancia municipal (1402). | |
| published | [-33.39826595587561, -70.60111598452639] | Seguridad | La Dirección de Seguridad Pública (Seguridad Ciudadana) de Vitacura | 1403, Seguridad Municipal, Seguridad | Av. Bicentenario 3800, Vitacura | Dirección de seguridad pública y prevención comunal (1403). | |
| published | [-33.37944768723464, -70.58109651917921] | Seguridad | Unidad Vecinal Santa María de Manquehue | 1403, Seguridad Municipal, Seguridad | Av. Santa María / Agua del Palo, Vitacura | Punto de seguridad vecinal y vigilancia municipal (1403). | |
| published | [-33.39726146334251, -70.55279744882509] | Seguridad | PDI Vicente Huidobro | 134, PDI, Seguridad | Vicente Huidobro 225, Las Condes | Unidad operativa de la Policía de Investigaciones en sector Las Tranqueras. | |
| published | [-33.3772105101835, -70.57185033341719] | Seguridad | Comisaría Santa María | 133, Comisaría, Seguridad | Av. Santa María 6694, Vitacura | Unidad policial de Carabineros para el sector Santa María de Manquehue. | |
 
## Vegetales
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.41213084478826, -70.56041621411357] | Vegetales | Mercado | Vegetales, Comercio, Agua | Av Sebastián Piñera, Las Condes | Vegetales frescos, hortalizas y productos naturales. | featured |
| published | [-33.41017862160715, -70.56971862908173] | Vegetales | Fruteria y Verdulería LA TIZANA | Vegetales, Comercio, Agua | Mar de los Sargazos / Rep. de Egipto, Las Condes, Región Metropolitana | Frutas y verduras frescas seleccionadas del día. | |
| published | [-33.417677472595905, -70.5581216622861] | Vegetales | Manolo Frutas y Verduras | Vegetales, Comercio, Agua | Av. Cristóbal Colón 6827, Las Condes | Verdulería tradicional de barrio con frutas, verduras frescas y abarrotes básicos. | |
| published | [-33.41150600013029, -70.57534220233514] | Vegetales | Donde Carlitos | Vegetales, Comercio, Agua | Av. Apoquindo Interior esq. Coimbra, Las Condes | Local vecinal con frutas, verduras de estación y productos de almacén. | |
| published | [-33.4109557609402, -70.54578445562402] | Vegetales | Verdulería y Minimarket Los Dominicos | Vegetales, Comercio, Agua | Av. Los Dominicos 8156, Las Condes | Minimarket y verdulería con frutas, hortalizas frescas y abarrotes. | |
| published | [-33.39915339654146, -70.54462918890748] | Vegetales | Verdulería Sofía | Vegetales, Comercio, Agua | Av. Padre Hurtado Central 619, Las Condes | Verdulería de barrio con variedad de frutas, verduras frescas y frutos secos. | |
| published | [-33.4109233220403, -70.5413402358031] | Vegetales | Medina Express | Vegetales, Comercio, Agua | Av. Padre Hurtado Sur 404, Las Condes | Minimarket expreso con venta de frutas, verduras frescas y productos de despensa. | |
| published | [-33.42165275074268, -70.55800097596403] | Vegetales | MiniMarket Don Elías | Vegetales, Comercio, Agua | Alonso de Camargo 7015, Las Condes | Almacén y verdulería vecinal con frutas, hortalizas y abarrotes esenciales. | |
| published | [-33.425236417766826, -70.5626829902586] | Vegetales | Campomarket | Vegetales, Comercio, Agua | Isabel La Católica 6231, Las Condes | Tienda de productos frescos, frutas, verduras seleccionadas y artículos gourmet. | |
| published | [-33.42079007150576, -70.53697420936832] | Vegetales | MT Frutt | Vegetales, Comercio, Agua | Patricia 8943, Las Condes | Frutería y verdulería con productos frescos de estación y atención de barrio. | |
| published | [-33.423747303204216, -70.58148998443382] | Vegetales | Frutas y Verduras The Corner Market | Vegetales, Comercio, Agua | Alicante 991 esq. Av. Cristóbal Colón, Las Condes | Tienda esquinera con frutas, verduras frescas, frutos secos y productos naturales. | |
| published | [-33.41660986219236, -70.57825519725273] | Vegetales | ALAFRUTA Verdulería y Frutería | Vegetales, Comercio, Agua | Del Inca 4685, Las Condes | Verdulería y frutería con variedad de productos frescos del día y despacho local. | |
| published | [-33.41919940982178, -70.57218855341836] | Vegetales | Verdulería Kimun | Vegetales, Comercio, Agua | Av. Cristóbal Colón 5081, Las Condes | Verdulería con frutas, hortalizas frescas, huevos de campo y productos naturales. | |
| published | [-33.407879193305554, -70.5662133692327] | Vegetales | Frutas y verduras ENZOMARKET | Vegetales, Agua, otros | Escandinavia 36, Las Condes | Vegetales frescos, hortalizas y productos naturales. | |
| published | [-33.40569048335601, -70.56370711615911] | Vegetales | Frutas y Verduras Mi Ángel | Vegetales, Comercio, Agua | Noruega 6529, Las Condes | Frutería y verdulería vecinal con frutas de estación, hortalizas y abarrotes. | |
| published | [-33.40039231536694, -70.56261652374936] | Vegetales | Frutas La Parcelita | Vegetales, Comercio, Agua | Nuestra Señora del Rosario 455, Las Condes | Minimarket con frutas, verduras frescas, hortalizas y productos de consumo diario. | |
| published | [-33.40984509894287, -70.56902656794595] | Vegetales | Frutas y Verduras | Vegetales, Comercio, Agua | Mar de Los Sargazos 5889 (pasado las escaleras), Las Condes | Local de frutas y verduras frescas ubicado en galería comercial sector Manquehue. | |

---
---
---

## LUGARES FASE 2 y N

### Bienestar
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.409132169839005, -70.56725850301794] | Bienestar | Bienestar Integral | Bienestar, Terapia | Las Condes | Bienestar físico, mental o intelectual, social, espiritual o de propósito, ocupacional o financiero, ambiental. | |
| published | [-33.409132169839005, -70.56725850301794] | Bienestar | Bienestar Integral | Bienestar, Entrenamiento | Las Condes | Bienestar físico, mental o intelectual, social, espiritual o de propósito, ocupacional o financiero, ambiental. | |

## Casamanquehue
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.40875618158019, -70.56719120199982] | Clasificados | Casamanquehue | Casamanquehue | Metro Manquehue, Las Condes | Simplificate. All-inclusive | featured |

## Clasificados
| status | xy | type | n | tags | d | desc | featured | gmaps | imgs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.409440414836794, -70.56681902536006] | Clasificados | Habitación Metro Manquehue Las Condes | 390, Casamanquehue, Todo incluido | Las Condes | Ambiente tranquilo. | featured | false | imgs/1/1.jpg,imgs/1/2.jpg,imgs/1/3.jpg,imgs/1/4.jpg,imgs/1/5.jpg |
| published | [-33.41101793777609, -70.56619971150539] | Clasificados | Habitación Metro Manquehue Las Condes | 360, Casamanquehue, Apumanque | Las Condes | Ubicación: calle María Teresa, Las Condes. Incluye cuentas y servicio de aseo. | | false | imgs/2/1.jpg,imgs/2/2.jpg,imgs/2/3.jpg,imgs/2/4.jpg,imgs/2/5.jpg |
| published | [-33.40930813317766, -70.56746140766681] | Clasificados | Habitación Metro Manquehue Las Condes | 330, Casamanquehue, Privada | Las Condes | Incluye cuentas, uso de áreas comunes y aseo. | | false | imgs/3/1.jpg,imgs/3/2.jpg,imgs/3/3.jpg,imgs/3/4.jpg,imgs/3/5.jpg |

## Servicentros
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.409020548387964, -70.57101258561615] | Servicentros | Pronto Express Copec Rosario Norte | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | featured |
| draft | [-33.4084, -70.5648] | Servicentros | Stop by Aramco | Servicentro, Tienda, Café | Av. Apoquindo 6421, Las Condes | Tienda de conveniencia, café y snacks | |
| draft | [-33.4027, -70.5697] | Servicentros | COPEC Manquehue Norte | Servicentro, Bencina, Café, Baños clientes, Lavado, Aire | Manquehue Norte 674, Las Condes | Pronto Copec, Lavamax, baños, aire y cajero automático | |
| draft | [-33.4184, -70.5535] | Servicentros | COPEC Cristóbal Colón | Servicentro, Bencina, Tienda, Cambio de aceite, Aire | Av. Cristóbal Colón 7400, Las Condes | Punto Copec, autoservicio Zervo, LUB y aire | |
| draft | [-33.4109, -70.5878] | Servicentros | Aramco Los Militares | Servicentro, Bencina, Tienda, Baños clientes, Lavado, Aire | Los Militares 415, Las Condes | Combustible, tienda, baños, lavado y aire | |
| draft | [-33.3917, -70.5432] | Servicentros | Aramco Av. Las Condes 9595 | Servicentro, Bencina, Baños clientes, Lavado, Aire | Av. Las Condes 9595, Las Condes | Combustible, baños, lavado y aire | |
| draft | [-33.3728, -70.5175] | Servicentros | Aramco Av. Las Condes 12373 | Servicentro, Bencina, Tienda, Baños clientes, Lavado, Aire | Av. Las Condes 12373, Las Condes | Combustible, tienda, comida rápida, baños y aire | |
| draft | [-33.3978, -70.5506] | Servicentros | Shell Av. Las Condes | Servicentro, Bencina, Tienda, Aire | Av. Las Condes 8321, Las Condes | Combustible, tienda upita y autoservicio | |
| draft | [-33.3860, -70.5966] | Servicentros | COPEC Costanera Norte | Servicentro, Bencina, Café, Baños clientes, Cambio de aceite, Lavado, Carga eléctrica | Costanera Norte Km 2,5 E-0, Vitacura | Pronto Copec, Zervo, LUB, lavado y Copec Voltex | |
| draft | [-33.3897, -70.5706] | Servicentros | COPEC Vitacura 6380 | Servicentro, Bencina, Tienda, Baños clientes, Cambio de aceite, Aire | Av. Vitacura 6380, Vitacura | Tienda, LUB, baños, aire y cajero automático | |
| draft | [-33.3941, -70.5777] | Servicentros | COPEC Vitacura 5579 | Servicentro, Bencina, Café, Baños clientes, Lavado, Aire | Av. Vitacura 5579, Vitacura | Pronto Copec, Lavamax, baños y aire | |
| draft | [-33.4018, -70.5919] | Servicentros | COPEC Vitacura 4207 | Servicentro, Bencina, Café, Baños clientes, Aire | Av. Vitacura 4207, Vitacura | Pronto Copec, autoservicio Zervo, baños y aire | |
| draft | [-33.3861, -70.5598] | Servicentros | Shell Vitacura | Servicentro, Bencina, Café, Baños clientes, Aire | Av. Vitacura 7721, Vitacura | Tienda upa!, baños, wifi gratuito y aire | |
| draft | [-33.3792, -70.5482] | Servicentros | Aramco Vitacura | Servicentro, Bencina, Baños clientes, Lavado, Aire | Av. Vitacura 8841, Vitacura | Combustible, baños, lavado y aire | |
| published | [-33.40723191887815, -70.56302880528183] | Servicentros | UPA! | Servicentro, Tienda, Café | Av. Apoquindo / Sebastián Elcano, Las Condes | Tienda de conveniencia upa!, café y snacks. | featured |

## Turismo
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.409066513201225, -70.56550993898088] | Turismo | Tour por los mejores lugares | Tour | Las Condes | Cicerone con experiencia - Tour guiados. | |

---
---
---

## Notas
- Operación rastrillo: recorrer en terreno y validar con opinión real antes de pasar un registro de `draft` a `published`.
- Crear un mapa del bienestar, asociar el mapa de clasificados seleccionados con el mapa del bienestar.
- Directorio de clasificados selectos aplicados en un mapa del bienestar.
