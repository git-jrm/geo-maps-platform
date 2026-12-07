# cmanquehue

Requerimiento: crear una plataforma tipo guía urbana que conecte el área Manquehue para compartir contactos y lugares destacados.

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
| **Fase 1**: Lanzamiento inicial | Áreas verdes<br>Baños<br>Café<br>Cines<br>Comercio<br>Cultura<br>Farmacias<br>Seguridad<br>Verdulerías | Versión mínima (MVP) |
| **Fase 2**: Lanzamiento destacados | Clasificados | Versión simple de clasificados destacados |
| **Fase N** *(Explorar para analizar)* | Agua<br>Bienestar<br><br><br>Servicentros<br>Turismo<br>Clasificados<br>Directorio<br>Contactos | Clasificados (Ofrezco/Necesito: Producto/Servicio: Arriendos/Habitaciones)<br>Servicentros (tag) |
| **Descartados** | Llaves<br>Contacto | — |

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

### Áreas verdes
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.412914089805064, -70.57019867606523] | Áreas verdes | Plaza del Inca | Áreas verdes | La Capitanía 442, Las Condes | Plaza ovalada con canil, juegos infantiles y sombra. | featured |
| published | [-33.41394907127003, -70.55840319782948] | Áreas verdes | Plaza IV Centenario | Áreas verdes | IV Centenario, Las Condes | Plaza ovalada con canil, juegos infantiles y sombra. | |
| published | [-33.4144460892731, -70.55721496666324] | Áreas verdes | Plaza Cordova Capital | Áreas verdes | VI Centenario, Las Condes | Plaza ovalada con canil, juegos infantiles y sombra. | |
| published | [-33.40663754848358, -70.5700403031414] | Áreas verdes | Plaza Plazoleta | Áreas verdes | Saturno, Las Condes | Plaza, juegos infantiles y sombra. | |
| published | [-33.4067003566781, -70.57265812815965] | Áreas verdes | Plaza Pakistán | Áreas verdes | Saturno, Las Condes | Plaza, juegos infantiles y sombra. | |
| published | [-33.4087231969554, -70.57251857744525] | Áreas verdes | Plaza Bajadoz | Áreas verdes | Bajadoz, Las Condes | Plaza, juegos infantiles y sombra. | |
| published | [-33.41001065836165, -70.5699415581997] | Áreas verdes | Plaza Plazuela Apoquindo | Áreas verdes | Saturno, Las Condes | Plaza, juegos infantiles y sombra. | |
| published | [-33.41121435300277, -70.57500696720585] | Áreas verdes | Plaza Antonio Pigafetta | Áreas verdes | Av. Apoquindo, Las Condes | Plaza, juegos infantiles y sombra. | |
| published | [-33.41001065836165, -70.5699415581997] | Áreas verdes | Plaza Plazuela Apoquindo | Áreas verdes | Saturno, Las Condes | Plaza, juegos infantiles y sombra. | |
| published | [-33.40861789120131, -70.56582893237024] | Áreas verdes | Plaza Plazoleta IV Centenario | Áreas verdes | Apoquindo-Piñera, Las Condes | Plaza, juegos infantiles y sombra. | |
| published | [-33.41388112678805, -70.59216796204] | Áreas verdes | Plaza Loreto | Áreas verdes | Av. El Golf 40, Las Condes | Plaza vecinal tranquila con áreas verdes. | |
| published | [-33.38902252738233, -70.55339763429406] | Áreas verdes | Plaza Nicaragua | Áreas verdes | Las Tranquera, Vitacura | Espacio abierto ideal para descanso. | |
| published | [-33.389257749774224, -70.55240399858322] | Áreas verdes | Plaza Panamá | Áreas verdes | Las Tranquera, Vitacura | Espacio abierto ideal para descanso. | |
| draft | [-33.4022, -70.5724] | Áreas verdes | Parque Araucano | Áreas verdes, Baños | Av. Presidente Riesco 5877, Las Condes | Gran área verde con rosedal, canchas y juegos. | |
| draft | [-33.4003, -70.5679] | Áreas verdes | Parque Juan Pablo II | Áreas verdes, Baños | Cerro Colorado 6130, Las Condes | Parque cuenta con baños | |
| draft | [-33.4080, -70.5418] | Áreas verdes | Parque Los Dominicos | Áreas verdes | Av. Apoquindo 9085, Las Condes | Parque patrimonial junto al Pueblito Los Dominicos. | |
| draft | [-33.4285, -70.5515] | Áreas verdes | Parque Padre Hurtado | Áreas verdes | Av. Francisco Bilbao 8105, Las Condes | Extenso parque intercomunal con quinchos y zonas familiares. | |
| draft | [-33.3961, -70.5369] | Áreas verdes | Parque Cerro Calán | Áreas verdes | Camino del Observatorio 1515, Las Condes | Sendero peatonal en Cerro Calán. | |
| draft | [-33.4153, -70.5382] | Áreas verdes | Parque Santa Rosa de Apoquindo | Áreas verdes, Baños | Av. Cristóbal Colón 8914, Las Condes | Parque barrial con áreas verdes, juegos y baños. | |
| draft | [-33.3958, -70.5638] | Áreas verdes | Parque Cuauhtémoc | Áreas verdes | Av. Pdte. Kennedy Lateral 6461, Vitacura | Parque lineal con juegos infantiles y estaciones de ejercicio. | |
| draft | [-33.4150, -70.5890] | Áreas verdes | Plaza La Concordia | Áreas verdes | Sector El Golf / La Concordia, Las Condes | Plaza residencial con juegos infantiles y zona canina. | |
| draft | [-33.4265, -70.5630] | Áreas verdes | Plaza María Luisa Bombal | Áreas verdes | IV Centenario esq. Alexander Fleming, Las Condes | Plaza de barrio con máquinas de calistenia. | |
| draft | [-33.4060, -70.5180] | Áreas verdes | Plaza La Comarca | Áreas verdes | Av. Pdte. Sebastián Piñera Echenique, Las Condes | Espacio vecinal con multicancha, ciclovía y juegos. | |
| draft | [-33.4310, -70.5685] | Áreas verdes | Plaza Papa Juan Pablo II | Áreas verdes | Santa Adriana / Bilbao, Las Condes | Plaza tranquila con canil cerrado y bebederos. | |
| draft | [-33.3976, -70.5678] | Áreas verdes | Plaza Brasilia | Áreas verdes | Av. Pdte. Kennedy Lateral / Brasilia, Las Condes | Área verde vecinal al sur de Av. Presidente Kennedy. | |
| draft | [-33.3953, -70.5678] | Áreas verdes | Plaza Brasilia | Áreas verdes | Brasilia / Av. Pdte. Kennedy Lateral, Vitacura | Plaza residencial con áreas verdes al norte de Av. Presidente Kennedy. | |

### Baños
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.40364288190481, -70.57352739141214] | Baños | Baños Parque Araucano | Públicos, Agua | Av. Presidente Riesco 5782, Las Condes | Servicios higiénicos gratuitos con acceso universal en parque. | |
| draft | [-33.4142, -70.5838] | Baños | Baños Subcentro Escuela Militar | Pagados, Agua | Av. Apoquindo 4411 (interior), Las Condes | Baños públicos pagados en galería comercial. | |
| published | [-33.409836906050536, -70.56735271762705] | Baños | Baños Apumanque | Públicos, Agua | Av. Manquehue Sur 31, Las Condes | Servicios higiénicos gratuitos y accesibles dentro de centro comercial. | |
| draft | [-33.4008, -70.5672] | Baños | Baños Parque Juan Pablo II | Públicos, Agua | Cerro Colorado 6130, Las Condes | Sanitarios públicos gratuitos acceso Pdte. Riesco Estocolmo. | |

## Café
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.41044362647054, -70.57034828562276] | Café | Pastelería Roggendorf | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | featured |
| published | [-33.41080417858497, -70.56677912388918] | Café | Castaño | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | |
| published | [-33.40779973300173, -70.56852008877993] | Café | Castaño | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | |
| published | [-33.41052025216546, -70.56626106370491] | Café | Café Gattuso | Cafetería, Café, Baños clientes | Av. Manquehue Sur 370, Las Condes | Café de especialidad, jugos, repostería y baños | featured |
| published | [-33.411199496690195, -70.56564833991564] | Café | El Rincón de María Teresa | Cafetería, Café | María Teresa 6229, Las Condes | Café de especialidad, dulces, jardín y papelería Indigo de Papel | featured-premium |

## Cines
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |

## Cultura
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.40841354590613, -70.56476473347193] | Cultura | ... | ... | Las Condes | ... | |

## Comercio
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| draft | [-33.4095, -70.5670] | Comercio | Centro Comercial Apumanque | Comercio, Baños clientes, Agua, Café | Av. Manquehue Sur 31, Las Condes | Galería comercial con tiendas variadas. | |

## Farmacias
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| draft | [-33.4096, -70.5702] | Farmacias | Farmacia Cruz Verde Manquehue | Farmacias, Comercio | Av. Apoquindo 5701, Las Condes | Farmacia y productos de cuidado personal frente a Metro Manquehue. | |
| draft | [-33.4098, -70.5675] | Farmacias | Farmacia Salcobrand Apumanque | Farmacias, Comercio | Av. Manquehue Sur 31, Las Condes | Farmacia en acceso principal de Centro Comercial Apumanque. | |
| draft | [-33.4088, -70.5718] | Farmacias | Farmacia Ahumada Rosario Norte | Farmacias, Comercio | Rosario Norte 40, Las Condes | Farmacia con atención continuada en sector Nueva Las Condes. | |

## Seguridad
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| draft | [-33.3942, -70.5562] | Seguridad | 17ª Comisaría Las Condes | Comisaría, Seguridad | Las Tranqueras 840, Las Condes | Comisaría principal del sector poniente y centro. | |
| draft | [-33.4055, -70.5410] | Seguridad | 47ª Comisaría Los Dominicos | Comisaría, Seguridad | Camino El Alba 9210, Las Condes | Comisaría operativa para el sector oriente comunal. | |
| draft | [-33.3905, -70.5515] | Seguridad | 37° Comisaría Vitacura | Comisaría, Seguridad, Baños | Puerto Rico 7905, Vitacura | Comisaría cuenta con baños | |
| draft | [-33.4088, -70.5842] | Seguridad | Prefectura Seguridad Privada (OS10) | Comisaría, Seguridad | Los Militares 4221, Las Condes | Unidad administrativa y fiscalización de seguridad privada. | |
| draft | [-33.4235, -70.5765] | Seguridad | Subcomisaría Serv. Diplomáticos | Comisaría, Seguridad | Polobanda 1941, Las Condes | Unidad policial dedicada a resguardo de sedes diplomáticas. | |
| draft | [-33.4086, -70.5454] | Seguridad | Seguridad Ciudadana Las Condes | Seguridad Municipal, Seguridad | Patagonia 29, Las Condes | Central operativa de seguridad y vigilancia municipal (1402). | |
| draft | [-33.4094, -70.5693] | Seguridad | Seguridad Ciudadana Las Condes | Seguridad Municipal, Seguridad | Av. Apoquindo / Manquehue Sur, Las Condes | Punto de seguridad y vigilancia municipal (1402). | |
| draft | [-33.4216, -70.5441] | Seguridad | Centro de Seguridad Vecinal Portada Fleming | Seguridad Municipal, Seguridad | Av. Alexander Fleming 9330, Las Condes | Punto de monitoreo y patrullaje preventivo sector oriente. | |
| draft | [-33.3986, -70.6012] | Seguridad | Seguridad Ciudadana Vitacura | Seguridad Municipal, Seguridad | Av. Bicentenario 3800, Vitacura | Dirección de seguridad pública y prevención comunal (1403). | |

## Verdulerías
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| draft | [-33.4114, -70.5680] | Verdulerías | Verdulería El Huerto de Manquehue | Vegetales, Comercio, Agua | Av. Manquehue Sur 340, Las Condes | Frutas y verduras frescas seleccionadas del día. | |
| draft | [-33.4090, -70.5662] | Verdulerías | Frutería y Verdulería Apoquindo | Vegetales, Comercio, Agua | Av. Apoquindo 6045, Las Condes | Variedad de vegetales, frutas de estación y frutos secos. | |
| draft | [-33.4068, -70.5695] | Verdulerías | Mercado Orgánico La Huerta | Vegetales, Comercio, Agua | Estocolmo 385, Las Condes | Vegetales frescos, hortalizas y productos naturales. | |
| published | [-33.41213084478826, -70.56041621411357] | Verdulerías | Mercado | Vegetales, Comercio, Agua | Av Sebastián Piñera, Las Condes | Vegetales frescos, hortalizas y productos naturales. | featured |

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
| published | [-33.40875618158019, -70.56719120199982] | Casamanquehue | Casamanquehue | Casamanquehue | MEtro Manquehue, Las Condes | Simplificate. All-inclusive | |

## Clasificados
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.409440414836794, -70.56681902536006] | Clasificados | Habitación Metro Manquehue Las Condes | 390, Habitación, Todo incluido | Las Condes | Ambiente tranquilo. | |
| published | [-33.41101793777609, -70.56619971150539] | Clasificados | Habitación Metro Manquehue Las Condes | 360, Habitación, Apumanque | Las Condes | Ubicación: calle María Teresa, Las Condes. Incluye cuentas y servicio de aseo. | |
| published | [-33.40930813317766, -70.56746140766681] | Clasificados | Habitación Metro Manquehue Las Condes | 330, Habitación, Privada | Las Condes | Incluye cuentas, uso de áreas comunes y aseo. | |

## Servicentros
| status | xy | type | n | tags | d | desc | featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| published | [-33.409020548387964, -70.57101258561615] | Servicentros | Pronto Express Copec Rosario Norte | Servicentro, Agua, Café, Baños clientes | Rosario Nte 24, Las Condes | Agua, Café y otros | featured-premium-fix |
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
