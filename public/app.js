{
  const WHATSAPP = '59894195800';
  const $ = id => document.getElementById(id);

  // Plano: x, y en unidades del SVG (640 x 520). cono: [ángulo inicial, ángulo final, radio].
  const PUNTOS = {
    camaras: [
      { x: 170, y: 340, cono: [12, 98, 210], nombre: 'Entrada', texto: 'Muestra quién llega al portón y a la puerta.' },
      { x: 590, y: 340, cono: [80, 168, 170], nombre: 'Garaje', texto: 'Cubre el vehículo y la entrada del garaje.' },
      { x: 490, y: 150, cono: [182, 275, 260], nombre: 'Fondo', texto: 'Vigila la parte del terreno que no se ve desde la calle.' },
      { x: 170, y: 150, cono: [92, 185, 185], nombre: 'Costado', texto: 'Cubre el pasillo lateral, que suele quedar sin vigilancia.' }
    ],
    alarma: [
      { x: 255, y: 340, nombre: 'Sensor de puerta', texto: 'Detecta si se abre la puerta con la alarma activada.' },
      { x: 184, y: 259, cono: [0, 90, 150], dentro: true, nombre: 'Sensor de movimiento', texto: 'Detecta a una persona que se mueve dentro de la sala.' },
      { x: 252, y: 150, nombre: 'Sensor de ventana', texto: 'Detecta si se abre la ventana del dormitorio.' },
      { x: 400, y: 340, nombre: 'Sirena', texto: 'Suena para alertar cuando se dispara la alarma.' },
      { x: 350, y: 262, central: true, nombre: 'Central', texto: 'Recibe la señal de todos los sensores sin usar cables.' }
    ]
  };

  // Equipos WiFi: el primero es el router principal. BUENA y DEBIL son radios de alcance ilustrativos.
  const BUENA = 150, DEBIL = 190;
  const EQUIPOS = [
    { x: 250, y: 268, central: true, nombre: 'Sala', de: 'de la sala', texto: 'El equipo principal se conecta a internet y reparte la red a los demás.' },
    { x: 465, y: 176, nombre: 'Dormitorio', de: 'del dormitorio', texto: 'Lleva señal a los dormitorios, lejos del equipo principal.' },
    { x: 560, y: 255, nombre: 'Garaje', de: 'del garaje', texto: 'Suma señal en el garaje y en la cocina.' },
    { x: 250, y: 108, nombre: 'Fondo', de: 'del fondo', texto: 'Extiende la misma red al patio o la barbacoa.' }
  ];
  PUNTOS.wifi = EQUIPOS.map(e => ({ ...e, alcance: BUENA }));
  const SVG = 'http://www.w3.org/2000/svg';
  const circulo = (x, y, r, clase) => {
    const c = document.createElementNS(SVG, 'circle');
    for (const [k, v] of Object.entries({ cx: x, cy: y, r, class: clase })) c.setAttribute(k, v);
    return c;
  };
  const crear = (d, clase) => {
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', d);
    if (clase) p.setAttribute('class', clase);
    return p;
  };
  const sector = ({ x, y, cono: [a, b, r] }) => {
    const en = g => [x + r * Math.cos(g * Math.PI / 180), y + r * Math.sin(g * Math.PI / 180)].map(n => n.toFixed(1)).join(' ');
    return `M${x} ${y}L${en(a)}A${r} ${r} 0 0 1 ${en(b)}Z`;
  };

  const mostrar = modo => {
    const lista = PUNTOS[modo];
    for (const id of ['conos', 'conos-dentro', 'senal', 'ondas', 'puntos']) $(id).replaceChildren();
    document.querySelectorAll('[data-modo]:is(button)').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === modo));
    const conos = [], botones = [];
    const elegir = i => {
      botones.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
      conos.forEach((c, n) => c && c.classList.toggle('activo', n === i));
      const fuerte = document.createElement('strong');
      fuerte.textContent = lista[i].nombre + '. ';
      $('detalle').replaceChildren(fuerte, lista[i].texto);
    };
    const central = lista.find(p => p.central);
    lista.forEach((p, i) => {
      if (p.cono) {
        conos[i] = crear(sector(p), 'cono');
        $(p.dentro ? 'conos-dentro' : 'conos').append(conos[i]);
      }
      if (p.alcance) {
        conos[i] = circulo(p.x, p.y, p.alcance, 'cono');
        $('senal').append(conos[i]);
      }
      if (central && p !== central) $('ondas').append(crear(`M${p.x} ${p.y}L${central.x} ${central.y}`));
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', p.nombre);
      b.style.left = p.x / 6.4 + '%';
      b.style.top = p.y / 5.2 + '%';
      b.append(document.createElement('span'));
      b.addEventListener('click', () => elegir(i));
      botones.push(b);
      $('puntos').append(b);
    });
    elegir(0);
  };
  document.querySelectorAll('[data-modo]:is(button)').forEach(b => b.addEventListener('click', () => mostrar(b.dataset.modo)));
  mostrar('camaras');

  // Comparación entre un solo router y una red mesh, con un celular que recorre la casa.
  const CAMINO = [[440, 228], [437, 292], [330, 292], [255, 292], [255, 365], [140, 365], [140, 110], [385, 92]];
  const tramos = CAMINO.slice(1).map((p, i) => Math.hypot(p[0] - CAMINO[i][0], p[1] - CAMINO[i][1]));
  const largo = tramos.reduce((a, b) => a + b);
  const posicion = parte => {
    let resto = parte * largo, i = 0;
    while (i < tramos.length - 1 && resto > tramos[i]) resto -= tramos[i++];
    const t = Math.min(resto / tramos[i], 1), [a, b] = [CAMINO[i], CAMINO[i + 1]];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const ambiente = (x, y) => {
    if (y < 150) return 'Fondo';
    if (x < 170) return 'Costado';
    if (y > 340) return 'Entrada';
    if (y < 245) return 'Dormitorio';
    return x < 330 ? 'Sala' : 'Cocina';
  };
  let red = 'mesh';
  const recorrer = () => {
    const [x, y] = posicion($('paso').value / 100);
    const lista = red === 'mesh' ? EQUIPOS : EQUIPOS.slice(0, 1);
    const distancia = e => Math.hypot(e.x - x, e.y - y);
    const cerca = lista.reduce((a, b) => distancia(b) < distancia(a) ? b : a);
    const d = distancia(cerca);
    const nivel = d <= BUENA ? 'buena' : d <= DEBIL ? 'debil' : 'nula';
    $('celular').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    $('celular').setAttribute('class', nivel);
    $('enlace').setAttribute('d', nivel === 'nula' ? '' : `M${cerca.x} ${cerca.y}L${x.toFixed(1)} ${y.toFixed(1)}`);
    $('enlace').setAttribute('class', nivel);
    const lugar = ambiente(x, y);
    const texto = nivel === 'nula' ? 'El router no llega hasta acá.'
      : nivel === 'debil' ? 'La señal del router llega débil.'
      : red === 'router' ? 'Buena señal: está cerca del router.'
      : `Conectado al equipo ${cerca.de}, con la misma red y la misma contraseña.`;
    if ($('estado-red').textContent !== `${lugar}. ${texto}`) {
      const fuerte = document.createElement('strong');
      fuerte.textContent = lugar + '. ';
      $('estado-red').replaceChildren(fuerte, texto);
    }
    $('paso').setAttribute('aria-valuetext', lugar);
  };
  const cambiarRed = nueva => {
    red = nueva;
    document.querySelectorAll('[data-red]').forEach(b => b.setAttribute('aria-pressed', b.dataset.red === red));
    const lista = red === 'mesh' ? EQUIPOS : EQUIPOS.slice(0, 1);
    $('cobertura').replaceChildren(...lista.flatMap(e => [circulo(e.x, e.y, DEBIL, 'alcance'), circulo(e.x, e.y, BUENA, 'alcance fuerte')]));
    $('equipos').replaceChildren(...lista.map(e => circulo(e.x, e.y, 12, 'equipo')));
    recorrer();
  };
  document.querySelectorAll('[data-red]').forEach(b => b.addEventListener('click', () => cambiarRed(b.dataset.red)));
  $('paso').addEventListener('input', recorrer);
  cambiarRed('mesh');

  const form = $('formulario');
  const armar = () => {
    const datos = new FormData(form);
    const { lugar, zona } = Object.fromEntries(datos);
    const servicios = datos.getAll('servicio');
    const pedido = servicios.length
      ? `consultar por ${new Intl.ListFormat('es').format(servicios)}`
      : 'hacer una consulta';
    const extra = $('extra').value.trim();
    const donde = zona === 'otra' ? '. Estoy en otra zona y quiero saber si llegan.' : ` ${zona}.`;
    const texto = `Hola FullNet, quiero ${pedido} para ${lugar}${donde}${extra ? ' ' + extra : ''}`;
    $('vista').textContent = texto;
    $('enviar').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  };
  form.addEventListener('input', armar);
  form.addEventListener('submit', e => e.preventDefault());
  document.querySelectorAll('[data-elegir]').forEach(a => a.addEventListener('click', () => { $(a.dataset.elegir).checked = true; armar(); }));
  armar();

  // Cada video de YouTube se carga recién al tocarlo. Sin JavaScript, el enlace lo abre en YouTube.
  document.querySelectorAll('[data-video]').forEach(video => video.addEventListener('click', e => {
    e.preventDefault();
    const marco = document.createElement('iframe');
    marco.className = video.className;
    marco.src = `https://www.youtube-nocookie.com/embed/${video.dataset.video}?autoplay=1&playsinline=1&rel=0`;
    marco.title = video.dataset.titulo;
    marco.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    marco.referrerPolicy = 'strict-origin-when-cross-origin';
    video.replaceWith(marco);
    marco.focus();
  }));

  // En el celular, el botón fijo se oculta cuando ya hay otro botón de WhatsApp a la vista.
  const visibles = new Set();
  const observador = new IntersectionObserver(cambios => {
    for (const c of cambios) visibles[c.isIntersecting ? 'add' : 'delete'](c.target);
    $('wa-flotante').classList.toggle('oculto', visibles.size > 0);
  });
  observador.observe($('wa-portada'));
  observador.observe($('enviar'));
}
