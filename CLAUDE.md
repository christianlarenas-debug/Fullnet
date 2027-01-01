# FullNet: página web

Sitio de FullNet, que ofrece cámaras de seguridad, alarmas inalámbricas, instalaciones de red y WiFi mesh en Uruguay.
Objetivo de la página: que el visitante escriba por WhatsApp.

## Datos confirmados por el dueño
- Eslogan: "La seriedad es nuestro compromiso"
- Servicios: cámaras de seguridad, alarmas inalámbricas, instalaciones de red y WiFi mesh
- Zonas: Canelones, Montevideo y Maldonado. "Consulte por otras zonas"
- Lugares: casas, apartamentos, comercios, edificios y cooperativas
- Teléfono con WhatsApp: 094 19 58 00 (internacional: +598 94 195 800)
- Teléfono de línea: 2204 6138 (internacional: +598 2204 6138), en el cabezal debajo del celular y en Contacto. No tiene enlace de WhatsApp
- Oficinas: Espinillo 573, Araminda, Canelones, en Contacto con enlace a Google Maps
- Correo público: christian.larenas@gmail.com
- Redes: Instagram @fullneturuguay y YouTube @FullnetUruguay, con ícono en Contacto
- Videos de YouTube en la sección `#video`: "Analógico a IP" (`PLiIioKSRoM`) y "fullnet ezviz" (`407u5s2uXjQ`,
  vertical). Se cargan recién al tocarlos
- Dominio principal: fullnet.com.uy. fullnet.uy es del dueño y lleva al principal
- Las cámaras graban y se pueden ver desde el celular
- La alarma usa sensores de puerta, ventana y movimiento, con sirena y central
- Instalaciones de red: lo necesario para que quede funcionando y prolijo
- Marcas con las que trabaja: Hikvision, Dahua, Intelbras, TP-Link, VIGI, Tiandy y EZVIZ
- "Nosotros", en este orden: Christian Larenas (director), Adrián Bonfrisco (socio-técnico) y Carlos Costa (socio-técnico).
  Foto, nombre y cargo, sin celulares ni correos personales
- Las ocho fotos de `public/trabajos` son trabajos de FullNet y los clientes permiten mostrarlas.
  Las dos de cableado son un antes y después del mismo trabajo. No nombrar edificios ni direcciones
- Mesh mejora la cobertura: nunca decir que aumenta la velocidad contratada

## Pendiente
- Logos de proveedores: van los nombres en texto hasta tener los archivos oficiales y su
  autorización de uso (Dahua la exige por escrito)
- Qué marca se usa para mesh
- Sección "Nosotros": descripción de Carlos (el dueño la dará más adelante). Las de Christian y Adrián se armaron
  con lo que escribió el dueño
- Precios o planes y garantía, si se quieren mostrar

No inventar precios, garantías, testimonios ni datos: si falta algo, preguntar.

## Publicación
- GitHub está conectado a Cloudflare (Workers Builds): pasar algo a `main` publica la página. Hacerlo solo con la
  aprobación del dueño, y comprobar después la página en línea
- Publicada el 31/12/2026 en https://fullnet.com.uy (Worker `fullnet`). También responde en
  https://fullnet.christian-larenas.workers.dev
- Los dominios y la redirección de fullnet.uy se configuran en Cloudflare, no en `wrangler.jsonc`
- El dueño quiere mantener activa la medición de visitas de Cloudflare (Web Analytics)
- El repositorio es público: no subir fotos ni datos de personas sin aprobación del dueño

## Archivos
- `public/index.html`: textos y estructura
- `public/estilos.css`: diseño
- `public/app.js`: plano interactivo, comparación de WiFi mesh y armado del mensaje de WhatsApp
- `public/logo.webp`, `public/icono.png`: versiones para la web
- `public/video-ip.webp`, `public/video-ezviz.webp`: portadas de los videos de YouTube
- `public/trabajos/`: fotos de trabajos realizados
- `recursos/logo-original.png`: logo original, no se publica
- `wrangler.jsonc`: Cloudflare Workers, sirve la carpeta `public`

HTML, CSS y JavaScript simples, sin compilación ni dependencias. El teléfono aparece en
`index.html` (enlaces y datos estructurados) y en `app.js`: si cambia, actualizar los dos.

## Diseño y textos
- Colores: azul `#0a57c9`, marino `#071a47`, celeste `#5bb4fa`, cielo `#cbe5ff`, blanco `#fefefe`
- El logo tiene fondo blanco: usarlo solo sobre `#fefefe`
- Tipografía: Fira Sans. Títulos en 800 cursiva, como la palabra "Full" del logo
- Pieza central: el plano de la casa con cámaras, sensores y WiFi. La sección mesh reutiliza el mismo dibujo
- Textos en español, trato de usted, frases claras y sin exageraciones

## Forma de trabajo
- Comunicarse con el dueño en español
- Probar cada cambio en celular (375 px) y computadora (1280 px)
- Mostrar los cambios y pedir su aprobación antes de publicar
- No guardar contraseñas ni claves en el repositorio
