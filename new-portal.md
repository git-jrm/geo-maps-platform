# cmanquehue

## Wireframe

    +-----------------------------------------------------------------------+
    |  [x] Agua   [X] Áreas verdes   [x] Baños   [x] Café   ...             |  <-- *categorías filtro*
    +-----------------------------------------------------------------------+
    |                                                                       |
    |                                                                       |
    |                             MAPA GRANDE                               |
    |                          (Pines / Resultados)                         |
    |                                                                       |
    |                                                                       |
    +-----------------------+-----------------------+-----------------------+
    |      Destacado 1      |    Destacado 2        |      Destacado 3      |
    +-----------------------+-----------------------+-----------------------+

## Categorías filtro

| Categoría filtro |
| :--- |
| Destacados |
| Agua |
| Áreas verdes |
| Baños |
| Café |
| Comercio |
| Comisaría |
| Seguridad (Las Condes) |
| Seguridad (Vitacura) |
| Servicentro |

## Reglas de negocio
> **Regla de UI:** Tarjetas inferiores interactivas. Al hacer clic, el mapa hace *flyTo* a las `coords` del lugar y despliega su ficha.
> **Regla de Destacados:** El checkbox de destacados muestra exclusivamente los 3 destacados.
> **Regla de Inicio:** Al cargar la pagina por primera vez los checkboxs que deben estar marcados al inicio son: Destacados, Agua, Áreas verdes, Baños y Café. Los otros no marcados inicialmente, pero todos funcionales.


| Posición | Lugar (Ref. BD) | Etiqueta / Badge | Texto Corto (Card) |
| :--- | :--- | :--- | :--- |
| **Destacado 1** | Pronto Express Copec Rosario Norte | ☕ Café, Agua | Recomendación promo café + marraqueta. |
| **Destacado 2** | Centro Comercial Apumanque | ☕ Servicios | Galería con baños, agua, café y comercio variado. |
| **Destacado 3** | Parque Araucano | 🌳 Área Verde | Gran parque con baños gratuitos y acceso universal. |

## Lugares

| Lugar | Categorías | Dirección (Comuna) | coords | descripcion | color-pin |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Pronto Express Copec Rosario Norte | Servicentro, Agua, Café, Baños | Rosario Nte 24, Las Condes | [-33.4091, -70.5711] | Agua, Café y otros | Gris |
| Stop by Aramco | Servicentro, Tienda, Café | Av. Apoquindo 6421, Las Condes | [-33.4084, -70.5648] | Tienda de conveniencia, café y snacks | Gris |
| Café Gattuso | Cafetería, Café, Baños | Av. Manquehue Sur 370, Las Condes | [-33.4116, -70.5681] | Café de especialidad, jugos, repostería y baños | Café |
| El Rincón de María Teresa | Cafetería, Café, Baños | María Teresa 6229, Las Condes | [-33.4112, -70.5665] | Café de especialidad, dulces, jardín y papelería Indigo de Papel | Café |
| COPEC Apoquindo 7520 | Servicentro, Bencina, Tienda, Cambio de aceite, Lavado, Aire | Av. Apoquindo 7520, Las Condes | [-33.4094, -70.5539] | Punto Copec, LUB, lavado, aire y cajero automático | Gris |
| COPEC Manquehue Norte | Servicentro, Bencina, Café, Baños, Lavado, Aire | Manquehue Norte 674, Las Condes | [-33.4036, -70.5739] | Pronto Copec, Lavamax, baños, aire y cajero automático | Gris |
| COPEC Cristóbal Colón | Servicentro, Bencina, Tienda, Cambio de aceite, Aire | Av. Cristóbal Colón 7400, Las Condes | [-33.4184, -70.5535] | Punto Copec, autoservicio Zervo, LUB y aire | Gris |
| Aramco Los Militares | Servicentro, Bencina, Tienda, Baños, Lavado, Aire | Los Militares 415, Las Condes | [-33.4109, -70.5878] | Combustible, tienda, baños, lavado y aire | Gris |
| Aramco Av. Las Condes 9595 | Servicentro, Bencina, Baños, Lavado, Aire | Av. Las Condes 9595, Las Condes | [-33.3917, -70.5432] | Combustible, baños, lavado y aire | Gris |
| Aramco Av. Las Condes 12373 | Servicentro, Bencina, Tienda, Baños, Lavado, Aire | Av. Las Condes 12373, Las Condes | [-33.3728, -70.5175] | Combustible, tienda, comida rápida, baños y aire | Gris |
| Shell Av. Las Condes | Servicentro, Bencina, Tienda, Aire | Av. Las Condes 8321, Las Condes | [-33.3978, -70.5506] | Combustible, tienda upita y autoservicio | Gris |
| COPEC Costanera Norte | Servicentro, Bencina, Café, Baños, Cambio de aceite, Lavado, Carga eléctrica | Costanera Norte Km 2,5 E-0, Vitacura | [-33.3860, -70.5966] | Pronto Copec, Zervo, LUB, lavado y Copec Voltex | Gris |
| COPEC Vitacura 6380 | Servicentro, Bencina, Tienda, Baños, Cambio de aceite, Aire | Av. Vitacura 6380, Vitacura | [-33.3897, -70.5706] | Tienda, LUB, baños, aire y cajero automático | Gris |
| COPEC Vitacura 5579 | Servicentro, Bencina, Café, Baños, Lavado, Aire | Av. Vitacura 5579, Vitacura | [-33.3941, -70.5777] | Pronto Copec, Lavamax, baños y aire | Gris |
| COPEC Vitacura 4207 | Servicentro, Bencina, Café, Baños, Aire | Av. Vitacura 4207, Vitacura | [-33.4018, -70.5919] | Pronto Copec, autoservicio Zervo, baños y aire | Gris |
| Shell Vitacura | Servicentro, Bencina, Café, Baños, Aire | Av. Vitacura 7721, Vitacura | [-33.3861, -70.5598] | Tienda upa!, baños, wifi gratuito y aire | Gris |
| Aramco Vitacura | Servicentro, Bencina, Baños, Lavado, Aire | Av. Vitacura 8841, Vitacura | [-33.3792, -70.5482] | Combustible, baños, lavado y aire | Gris |
| Centro Comercial Apumanque | Comercio, Baños, Agua, Café | Av. Manquehue Sur 31, Las Condes | [-33.4095, -70.5670] | Galería comercial con tiendas variadas. | Morado |
| 17ª Comisaría Las Condes | Comisaría, Seguridad | Las Tranqueras 840, Las Condes | [-33.3942, -70.5562] | Comisaría principal del sector poniente y centro. | Verde Carabineros |
| 47ª Comisaría Los Dominicos | Comisaría, Seguridad | Camino El Alba 9210, Las Condes | [-33.4055, -70.5410] | Comisaría operativa para el sector oriente comunal. | Verde Carabineros |
| 37° Comisaría Vitacura | Comisaría, Seguridad, Baños | Puerto Rico 7905, Vitacura | [-33.3905, -70.5515] | Comisaría cuenta con baños | Verde Carabineros |
| Prefectura Seguridad Privada (OS10) | Comisaría, Seguridad | Los Militares 4221, Las Condes | [-33.4088, -70.5842] | Unidad administrativa y fiscalización de seguridad privada. | Verde Carabineros |
| Subcomisaría Serv. Diplomáticos | Comisaría, Seguridad | Polobanda 1941, Las Condes | [-33.4235, -70.5765] | Unidad policial dedicada a resguardo de sedes diplomáticas. | Verde Carabineros |
| Seguridad Ciudadana Las Condes | Seguridad Municipal, Seguridad | Patagonia 29, Las Condes | [-33.4086, -70.5454] | Central operativa de seguridad y vigilancia municipal (1402). | Rojo |
| Seguridad Ciudadana Las Condes | Seguridad Municipal, Seguridad | Av. Apoquindo / Manquehue Sur, Las Condes | [-33.4094, -70.5693] | Punto de seguridad y vigilancia municipal (1402). | Rojo |
| Centro de Seguridad Vecinal Portada Fleming | Seguridad Municipal, Seguridad | Av. Alexander Fleming 9330, Las Condes | [-33.4216, -70.5441] | Punto de monitoreo y patrullaje preventivo sector oriente. | Rojo |
| Seguridad Ciudadana Vitacura | Seguridad Municipal, Seguridad | Av. Bicentenario 3800, Vitacura | [-33.3986, -70.6012] | Dirección de seguridad pública y prevención comunal (1403). | Amarillo |
| Baños Parque Araucano | Baños | Av. Presidente Riesco 5782, Las Condes | [-33.4052, -70.5762] | Servicios higiénicos gratuitos con acceso universal en parque. | Naranjo |
| Baños Subcentro Escuela Militar | Baños | Av. Apoquindo 4411 (interior), Las Condes | [-33.4142, -70.5838] | Baños públicos pagados en galería comercial. | Naranjo |
| Baños Apumanque | Baños | Av. Manquehue Sur 31, Las Condes | [-33.4105, -70.5682] | Servicios higiénicos gratuitos y accesibles dentro de centro comercial. | Naranjo |
| Baños Parque Juan Pablo II | Baños | Cerro Colorado 6130, Las Condes | [-33.4044, -70.5678] | Sanitarios públicos gratuitos acceso Pdte. Riesco Estocolmo. | Naranjo |
| Parque Araucano | Áreas verdes | Av. Presidente Riesco 5877, Las Condes | [-33.4050, -70.5750] | Gran área verde con rosedal, canchas y juegos. | Verde |
| Parque Juan Pablo II | Áreas verdes, Baños | Cerro Colorado 6130, Las Condes | [-33.4042, -70.5681] | Parque cuenta con baños | Verde |
| Parque Los Dominicos | Áreas verdes | Av. Apoquindo 9085, Las Condes | [-33.4080, -70.5418] | Parque patrimonial junto al Pueblito Los Dominicos. | Verde |
| Parque Padre Hurtado | Áreas verdes | Av. Francisco Bilbao 8105, Las Condes | [-33.4285, -70.5515] | Extenso parque intercomunal con quinchos y zonas familiares. | Verde |
| Parque Cerro Calán | Áreas verdes | Camino del Observatorio 1515, Las Condes | [-33.3961, -70.5369] | Sendero peatonal en Cerro Calán. | Verde |
| Parque Santa Rosa de Apoquindo | Áreas verdes, Baños | Av. Cristóbal Colón 8914, Las Condes | [-33.4153, -70.5382] | Parque barrial con áreas verdes, juegos y baños. | Verde |
| Parque Cuauhtémoc | Áreas verdes | Av. Pdte. Kennedy Lateral 6461, Vitacura | [-33.3958, -70.5638] | Parque lineal con juegos infantiles y estaciones de ejercicio. | Verde |
| Plaza del Inca | Áreas verdes | La Capitanía 442, Las Condes | [-33.4132, -70.5735] | Plaza ovalada con canil, juegos infantiles y sombra. | Verde |
| Plaza La Concordia | Áreas verdes | Sector El Golf / La Concordia, Las Condes | [-33.4150, -70.5890] | Plaza residencial con juegos infantiles y zona canina. | Verde |
| Plaza María Luisa Bombal | Áreas verdes | IV Centenario esq. Alexander Fleming, Las Condes | [-33.4265, -70.5630] | Plaza de barrio con máquinas de calistenia. | Verde |
| Plaza La Comarca | Áreas verdes | Av. Pdte. Sebastián Piñera Echenique, Las Condes | [-33.4060, -70.5180] | Espacio vecinal con multicancha, ciclovía y juegos. | Verde |
| Plaza Papa Juan Pablo II | Áreas verdes, Agua | Santa Adriana / Bilbao, Las Condes | [-33.4310, -70.5685] | Plaza tranquila con canil cerrado y bebederos. | Verde |
| Plaza Loreto | Áreas verdes | Av. El Golf 40, Las Condes | [-33.4085, -70.5690] | Plaza vecinal tranquila con áreas verdes. | Verde |
| Plaza Nicaragua | Áreas verdes | Las Tranqueras 1138 (límite Vitacura), Las Condes | [-33.4130, -70.5630] | Espacio abierto ideal para descanso. | Verde |
| Plaza Brasilia | Áreas verdes | Av. Pdte. Kennedy Lateral / Brasilia, Las Condes | [-33.3976, -70.5678] | Área verde vecinal al sur de Av. Presidente Kennedy. | Verde |
| Plaza Brasilia | Áreas verdes | Brasilia / Av. Pdte. Kennedy Lateral, Vitacura | [-33.3953, -70.5678] | Plaza residencial con áreas verdes al norte de Av. Presidente Kennedy. | Verde |


fase 1: web
 - indicar categoria "baño pagado" o "baño gratis" en lugares baño.
 - el check "baños" debe
 - indicar categoria "baño cliente" si la cafeteria tiene.

 - cat:
    <div class="filter-chip"><input type="checkbox" id="cb-agua" data-cat="Agua" /><label for="cb-agua">Agua</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-av" data-cat="Áreas verdes" /><label for="cb-av">Áreas verdes</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-banos" data-cat="Baños" /><label for="cb-banos">Baños</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-cafe" data-cat="Café" /><label for="cb-cafe">Café</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-com" data-cat="Comercio" /><label for="cb-com">Comercio</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-pol" data-cat="Comisaría" /><label for="cb-pol">Comisaría</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-farm" data-cat="Farmacias" /><label for="cb-farm">Farmacias</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-seg" data-cat="Seguridad" /><label for="cb-seg">Seguridad</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-srv" data-cat="Servicentro" /><label for="cb-srv">Servicentro</label></div>
    <div class="filter-chip"><input type="checkbox" id="cb-veg" data-cat="Vegetales" /><label for="cb-veg">Vegetales</label></div>

fase 2: 
- pulir lista de lugares en el mapa.
- pulir lista de lugares in situ.

fase 3: lanzamiento

notas:
- operacion rastrillo: recorrer y opinion real
- crear un mapa del beinestar, asociar el mapa de clasificados seleccionados con el mapa del beinestar
- directorio de clasificados selectos aplicados en un mapa del bienestar.
