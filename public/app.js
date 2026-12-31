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
  const SVG = 'http://www.w3.org/2000/svg';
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
    for (const id of ['conos', 'conos-dentro', 'ondas', 'puntos']) $(id).replaceChildren();
    document.querySelectorAll('.modos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === modo));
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
  document.querySelectorAll('.modos button').forEach(b => b.addEventListener('click', () => mostrar(b.dataset.modo)));
  mostrar('camaras');

  const form = $('formulario');
  const armar = () => {
    const { servicio, lugar, zona } = Object.fromEntries(new FormData(form));
    const extra = $('extra').value.trim();
    const donde = zona === 'otra' ? '. Estoy en otra zona y quiero saber si llegan.' : ` ${zona}.`;
    const texto = `Hola FullNet, quiero consultar por ${servicio} para ${lugar}${donde}${extra ? ' ' + extra : ''}`;
    $('vista').textContent = texto;
    $('enviar').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  };
  form.addEventListener('input', armar);
  form.addEventListener('submit', e => e.preventDefault());
  document.querySelectorAll('[data-elegir]').forEach(a => a.addEventListener('click', () => { $(a.dataset.elegir).checked = true; armar(); }));
  armar();
}
