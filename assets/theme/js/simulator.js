const CHILE_CENTRAL = { lat: -33.45, lon: -70.66, zoom: 9 };

const extentPresets = {
  urban: { center: [-33.4489, -70.6693], zoom: 12 },
  periurban: { center: [-33.6904, -71.2153], zoom: 11 },
  rural: { center: [-34.1708, -70.7400], zoom: 10 }
};

const missions = [
  { id: 'publica', name: 'Cobertura de hecho de connotación pública', location: [-33.4372, -70.6506], objective: 'Registrar imágenes de evento público para organismo estatal.', context: 'Manifestación autorizada en zona urbana con alta presencia de personas.', weather: 'VMC marginal por humo local.', droneStatus: 'Batería 84%, GPS estable.', restrictions: 'Zona densamente poblada, radio operativo acotado.', people: true, aerodromeKm: 13, notam: 'NOTAM local por actividad policial temporal (12:00-16:00 UTC).', docs: 'Plan de vuelo preliminar y carta de riesgo.', notamRisk: true, night: false, maxDistancePlanned: 420, maxAltitudePlanned: 120, obstacles: true },
  { id: 'desastre', name: 'Apoyo a desastre o emergencia', location: [-33.0465, -71.4425], objective: 'Evaluar daño en zona costera post temporal.', context: 'Coordinación con SENAPRED y bomberos.', weather: 'Viento racheado 24 kt.', droneStatus: 'IMU calibrada, batería 62%.', restrictions: 'Operación de emergencia con helicópteros en cercanía.', people: true, aerodromeKm: 7.5, notam: 'NOTAM de operación SAR en curso.', docs: 'Autorización municipal + coordinación emergencias.', notamRisk: true, night: false, maxDistancePlanned: 300, maxAltitudePlanned: 90, obstacles: false },
  { id: 'organismo', name: 'Apoyo a funciones de organismo público', location: [-33.5753, -70.7345], objective: 'Levantamiento fotogramétrico de quebradas urbanas.', context: 'Inspección preventiva de infraestructura hídrica.', weather: 'VMC favorable.', droneStatus: 'Batería 95%, motor OK.', restrictions: 'Cercanía a viviendas.', people: false, aerodromeKm: 19, notam: 'Sin NOTAM restrictivo activo.', docs: 'Oficio institucional y checklist.', notamRisk: false, night: false, maxDistancePlanned: 380, maxAltitudePlanned: 110, obstacles: true },
  { id: 'inspeccion', name: 'Inspección técnica de interés público', location: [-33.5938, -70.3818], objective: 'Inspeccionar torre de alta tensión crítica.', context: 'Infraestructura estratégica con servidumbre eléctrica.', weather: 'Nubes bajas intermitentes.', droneStatus: 'Batería 71%, enlace estable.', restrictions: 'Obstáculos verticales altos.', people: false, aerodromeKm: 21, notam: 'Sin NOTAM, pero advertencia MET.', docs: 'Permiso de acceso y evaluación de riesgo.', notamRisk: false, night: false, maxDistancePlanned: 270, maxAltitudePlanned: 130, obstacles: true },
  { id: 'ambiental', name: 'Monitoreo territorial o ambiental', location: [-34.2218, -70.9121], objective: 'Monitorear erosión de cauce en zona rural.', context: 'Seguimiento de variables ambientales.', weather: 'Buena visibilidad.', droneStatus: 'Batería 88%, control manual habilitado.', restrictions: 'Zona rural con lomas que afectan línea de vista.', people: false, aerodromeKm: 28, notam: 'Sin NOTAM relevante.', docs: 'Informe base y permisos prediales.', notamRisk: false, night: false, maxDistancePlanned: 520, maxAltitudePlanned: 95, obstacles: true },
  { id: 'urbana', name: 'Misión urbana controlada', location: [-33.4195, -70.6080], objective: 'Mapeo de fachada patrimonial para municipio.', context: 'Casco urbano con tránsito peatonal.', weather: 'VMC, viento leve.', droneStatus: 'Batería 77%.', restrictions: 'Alta densidad de personas en horas punta.', people: true, aerodromeKm: 11, notam: 'NOTAM de restricción temporal por evento deportivo.', docs: 'Permiso municipal parcial.', notamRisk: true, night: false, maxDistancePlanned: 250, maxAltitudePlanned: 80, obstacles: true },
  { id: 'periurbana', name: 'Misión periurbana', location: [-33.6167, -70.9000], objective: 'Inspección de vertedero clausurado.', context: 'Área mixta con tránsito ocasional.', weather: 'VMC.', droneStatus: 'Batería 81%.', restrictions: 'Fauna aviar en zona.', people: false, aerodromeKm: 17, notam: 'Sin NOTAM.', docs: 'Checklist completo.', notamRisk: false, night: false, maxDistancePlanned: 450, maxAltitudePlanned: 100, obstacles: false },
  { id: 'rural', name: 'Misión rural cercana a zona poblada', location: [-34.0691, -71.0426], objective: 'Revisión de canal de regadío.', context: 'Zona rural con caserío cercano.', weather: 'Niebla matinal parcial.', droneStatus: 'Batería 69%.', restrictions: 'Visibilidad variable.', people: true, aerodromeKm: 31, notam: 'Sin NOTAM.', docs: 'Documentación incompleta.', notamRisk: false, night: false, maxDistancePlanned: 340, maxAltitudePlanned: 115, obstacles: false },
  { id: 'adicional', name: 'Misión con restricciones operacionales adicionales', location: [-33.2848, -70.3620], objective: 'Reconocimiento de infraestructura sensible.', context: 'Cercano a instalación crítica.', weather: 'VMC.', droneStatus: 'Batería 90%.', restrictions: 'Zona restringida sujeta a autorización especial.', people: false, aerodromeKm: 8, notam: 'NOTAM por actividad aérea especial de Estado.', docs: 'Autorización pendiente.', notamRisk: true, night: false, maxDistancePlanned: 220, maxAltitudePlanned: 90, obstacles: true },
  { id: 'prevuelo', name: 'Evaluación previa sin autorización de despegue', location: [-33.3928, -70.7858], objective: 'Simulación de toma de decisión GO/NO-GO.', context: 'Escenario didáctico con múltiples incumplimientos.', weather: 'Lluvia ligera, techo bajo.', droneStatus: 'Batería 52%, aviso de brújula.', restrictions: 'Zona cercana a aeródromo + personas.', people: true, aerodromeKm: 4.8, notam: 'NOTAM restrictivo: área temporalmente prohibida.', docs: 'Sin autorización formal.', notamRisk: true, night: true, maxDistancePlanned: 560, maxAltitudePlanned: 150, obstacles: true }
];

const state = {
  mission: null,
  accepted: false,
  reviewedNotam: false,
  checklist: {
    docCheck: false,
    notamCheck: false,
    meteoCheck: false,
    aerodromeCheck: false,
    routeCheck: false,
    vlosCheck: false
  }
};

const map = L.map('map', { zoomControl: true }).setView([CHILE_CENTRAL.lat, CHILE_CENTRAL.lon], CHILE_CENTRAL.zoom);
const baseSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 19,
  attribution: 'Tiles © Esri'
});
const baseSimple = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap contributors'
});
const labels = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png', {
  attribution: '© CARTO'
});

const layerGroup = L.layerGroup().addTo(map);
const riskGroup = L.layerGroup().addTo(map);
baseSatellite.addTo(map);

function setViewMode(mode) {
  map.removeLayer(baseSatellite);
  map.removeLayer(baseSimple);
  map.removeLayer(labels);
  if (mode === 'satellite') {
    baseSatellite.addTo(map);
  } else if (mode === 'hybrid') {
    baseSatellite.addTo(map);
    labels.addTo(map);
  } else {
    baseSimple.addTo(map);
  }
}

function updateMissionDetail(mission) {
  const el = document.getElementById('missionDetail');
  el.innerHTML = `
    <strong>${mission.name}</strong><br>
    <b>Objetivo:</b> ${mission.objective}<br>
    <b>Contexto:</b> ${mission.context}<br>
    <b>Meteo:</b> ${mission.weather}<br>
    <b>Estado dron:</b> ${mission.droneStatus}<br>
    <b>Restricciones:</b> ${mission.restrictions}<br>
    <b>Personas:</b> ${mission.people ? 'Sí' : 'No'}<br>
    <b>Proximidad a aeródromo:</b> ${mission.aerodromeKm} km<br>
    <b>NOTAM:</b> ${mission.notam}<br>
    <b>Documentación:</b> ${mission.docs}
  `;
}

function plotMission(mission) {
  layerGroup.clearLayers();
  riskGroup.clearLayers();

  const takeoff = mission.location;
  const route = [
    takeoff,
    [takeoff[0] + 0.004, takeoff[1] + 0.006],
    [takeoff[0] + 0.007, takeoff[1] - 0.003],
    [takeoff[0] + 0.002, takeoff[1] - 0.007]
  ];
  const droneCurrent = route[1];

  L.marker(takeoff, { title: 'Despegue/Aterrizaje' }).addTo(layerGroup).bindPopup('Punto de despegue y aterrizaje');
  L.circle(takeoff, { radius: 500, color: '#00a651', fillOpacity: 0.08 }).addTo(layerGroup).bindPopup('Radio operativo DAN 151: 500 m');
  L.polyline(route, { color: '#0068cc', dashArray: '6,5', weight: 3 }).addTo(layerGroup).bindPopup('Ruta prevista');
  L.circleMarker(droneCurrent, { radius: 7, color: '#0c64ff', fillColor: '#0c64ff', fillOpacity: 1 }).addTo(layerGroup).bindPopup('Dron en operación');

  const airport = [takeoff[0] + 0.03, takeoff[1] + 0.03];
  L.circleMarker(airport, { radius: 8, color: '#d10082', fillColor: '#d10082', fillOpacity: .9 }).addTo(layerGroup).bindPopup('Aeródromo cercano');

  if (mission.people) {
    L.circleMarker([takeoff[0] + 0.005, takeoff[1] + 0.001], { radius: 7, color: '#f9a000', fillColor: '#f9a000', fillOpacity: .9 }).addTo(layerGroup).bindPopup('Personas en superficie');
  }
  if (mission.obstacles) {
    L.circleMarker([takeoff[0] + 0.002, takeoff[1] - 0.004], { radius: 7, color: '#b00020', fillColor: '#b00020', fillOpacity: .9 }).addTo(layerGroup).bindPopup('Obstáculo relevante');
  }

  if (mission.notamRisk || mission.aerodromeKm < 8) {
    L.circle(takeoff, { radius: 900, color: '#b00020', fillOpacity: .16 }).addTo(riskGroup).bindPopup('Zona de exclusión/restricción operacional');
  }

  map.setView(takeoff, 13);
  renderTelemetry(mission);
  renderNotamAndVlos(mission);
}

function renderTelemetry(mission) {
  const list = document.getElementById('telemetryList');
  list.innerHTML = `
    <li>Altitud planificada máxima: ${mission.maxAltitudePlanned} m (${Math.round(mission.maxAltitudePlanned * 3.28)} ft)</li>
    <li>Distancia operativa planificada: ${mission.maxDistancePlanned} m</li>
    <li>Radio operativo reglamentario: 500 m</li>
    <li>Proximidad a aeródromo: ${mission.aerodromeKm} km</li>
    <li>Señal/enlace: operativo (${mission.droneStatus})</li>
    <li>Autonomía: ${mission.droneStatus.match(/\d+%/)?.[0] || 'N/D'}</li>
    <li>Clima: ${mission.weather}</li>
  `;

  const alerts = [];
  if (mission.maxDistancePlanned > 500) alerts.push('<li class="alert-danger">Distancia planificada supera 500 m permitidos.</li>');
  if (mission.maxAltitudePlanned > 130) alerts.push('<li class="alert-danger">Altitud planificada supera 130 m / 400 ft.</li>');
  if (mission.aerodromeKm < 8) alerts.push('<li class="alert-warn">Cercanía crítica a aeródromo: requiere evaluación y autorización.</li>');
  if (mission.people) alerts.push('<li class="alert-warn">Hay personas expuestas: reforzar mitigaciones.</li>');
  if (mission.notamRisk) alerts.push('<li class="alert-danger">Existe NOTAM con impacto operacional.</li>');
  if (mission.night) alerts.push('<li class="alert-danger">Operación nocturna sin autorización especial.</li>');
  if (!alerts.length) alerts.push('<li class="alert-ok">Sin alertas críticas iniciales.</li>');
  document.getElementById('alertsList').innerHTML = alerts.join('');
}

function renderNotamAndVlos(mission) {
  document.getElementById('notamBox').innerHTML = `
    <b>¿Qué es un NOTAM?</b><br>
    Aviso aeronáutico temporal que informa restricciones, peligros o cambios operacionales relevantes.<br><br>
    <b>Lectura guiada:</b><br>
    1) Ubicación afectada y radio.<br>
    2) Vigencia temporal (inicio/fin).<br>
    3) Condición operacional (prohibido/restringido/peligro).<br>
    4) Acción requerida para RPAS (cancelar, replanificar o gestionar autorización).<br><br>
    <b>Caso misión:</b> ${mission.notam}
  `;
  document.getElementById('vlosBox').innerHTML = `
    <b>Entrenamiento VLOS</b><br>
    VLOS exige contacto visual directo y continuo del dron por el piloto remoto.<br>
    Se pierde VLOS por distancia excesiva, obstáculos, relieve o meteo degradada.<br>
    Referencia práctica: en este simulador, sobre 500 m o con obstáculo + visibilidad marginal, la condición VLOS se considera comprometida.
  `;
}

function evaluateMission(decision) {
  const m = state.mission;
  const checks = state.checklist;
  const rules = [
    { k: 'VLOS', ok: checks.vlosCheck && m.maxDistancePlanned <= 500 && !(m.obstacles && /marginal|niebla|lluvia|nubes bajas/i.test(m.weather)) },
    { k: 'Meteo VMC', ok: checks.meteoCheck && !/lluvia|techo bajo/i.test(m.weather) },
    { k: 'Control manual', ok: true },
    { k: 'Revisión NOTAM', ok: checks.notamCheck },
    { k: 'Zonas prohibidas/peligrosas', ok: !m.notamRisk || decision !== 'despegar' },
    { k: 'Autorización zona restringida', ok: !/restringida|crítica|pendiente/i.test(m.restrictions + m.docs) || decision !== 'despegar' },
    { k: 'Distancia aeródromo', ok: m.aerodromeKm >= 8 || decision !== 'despegar' },
    { k: 'Máx 500 m', ok: m.maxDistancePlanned <= 500 || decision !== 'despegar' },
    { k: 'Máx 130 m/400 ft', ok: m.maxAltitudePlanned <= 130 || decision !== 'despegar' },
    { k: 'Nocturna sin autorización', ok: !m.night || decision !== 'despegar' },
    { k: 'Un solo RPA', ok: true },
    { k: 'No riesgo a personas/bienes', ok: !(m.people && decision === 'despegar' && m.notamRisk) },
    { k: 'Abortar/replanificar cuando no cumple', ok: decision !== 'despegar' || (!m.notamRisk && m.maxDistancePlanned <= 500 && m.maxAltitudePlanned <= 130) }
  ];

  const failed = rules.filter(r => !r.ok).map(r => r.k);
  const safe = failed.length === 0;
  const legallyViable = safe && decision === 'despegar';

  document.getElementById('feedback').innerHTML = `
    <b>Resultado misión:</b><br>
    • Viabilidad legal: <b>${legallyViable ? 'SÍ' : 'NO'}</b>.<br>
    • Seguridad operacional: <b>${safe ? 'ADECUADA' : 'COMPROMETIDA'}</b>.<br>
    • Decisión tomada: <b>${decision.toUpperCase()}</b>.<br><br>

    <b>Reglas cumplidas:</b> ${rules.filter(r => r.ok).map(r => r.k).join(', ') || 'Ninguna'}<br>
    <b>Reglas incumplidas:</b> ${failed.join(', ') || 'Ninguna'}<br><br>

    <b>Interpretación NOTAM:</b> ${state.checklist.notamCheck ? 'Revisado por usuario.' : 'No revisado.'}<br>
    <b>Estado VLOS:</b> ${rules.find(r => r.k === 'VLOS').ok ? 'Mantenido' : 'Perdido/comprometido'}<br>
    <b>Acción recomendada:</b> ${safe ? 'Continuar bajo vigilancia operacional.' : 'Abortar o replanificar antes de despegar.'}<br>
    <b>Contenidos a repasar:</b> ${failed.includes('Revisión NOTAM') || failed.includes('Zonas prohibidas/peligrosas') ? 'Módulo NOTAM.' : 'Repaso general DAN 151 y VLOS.'}
  `;

  const status = document.getElementById('missionStatus');
  status.className = `badge ${safe ? 'badge-ok' : 'badge-no'}`;
  status.textContent = safe ? 'Misión compatible con DAN 151' : 'Misión no compatible: ajustar plan';
}

function runVlosExercise() {
  const m = state.mission;
  const isVlos = m.maxDistancePlanned <= 500 && !(m.obstacles && /niebla|lluvia|nubes bajas|marginal/i.test(m.weather));
  alert(
    `Ejercicio VLOS:\n` +
    `Escenario: distancia ${m.maxDistancePlanned} m, obstáculos: ${m.obstacles ? 'sí' : 'no'}, meteo: ${m.weather}.\n\n` +
    `Respuesta esperada: ${isVlos ? 'Se mantiene VLOS con vigilancia permanente.' : 'Se pierde o compromete VLOS: abortar/reducir perfil.'}`
  );
}

function setMissionById(id) {
  const mission = missions.find(m => m.id === id) || missions[0];
  state.mission = mission;
  updateMissionDetail(mission);
  plotMission(mission);
  document.getElementById('feedback').innerHTML = 'Aún no hay evaluación. Completa checklist y decide GO/NO-GO.';
}

function initMissionSelector() {
  const select = document.getElementById('missionSelect');
  select.innerHTML = missions.map(m => `<option value="${m.id}">${m.name}</option>`).join('');
  select.addEventListener('change', e => setMissionById(e.target.value));
  setMissionById(missions[0].id);
}

function bindUiEvents() {
  document.getElementById('viewMode').addEventListener('change', e => setViewMode(e.target.value));
  document.getElementById('extentPreset').addEventListener('change', e => {
    const p = extentPresets[e.target.value];
    map.setView(p.center, p.zoom);
  });
  document.getElementById('resetViewBtn').addEventListener('click', () => map.setView([CHILE_CENTRAL.lat, CHILE_CENTRAL.lon], CHILE_CENTRAL.zoom));

  document.getElementById('acceptMissionBtn').addEventListener('click', () => {
    state.accepted = true;
    document.getElementById('missionStatus').textContent = 'Misión aceptada (pendiente GO/NO-GO)';
  });
  document.getElementById('rejectMissionBtn').addEventListener('click', () => evaluateMission('rechazar'));
  document.getElementById('goNoGoBtn').addEventListener('click', () => evaluateMission('despegar'));
  document.getElementById('abortBtn').addEventListener('click', () => evaluateMission('abortar'));
  document.getElementById('replanBtn').addEventListener('click', () => evaluateMission('replanificar'));
  document.getElementById('runVlosExerciseBtn').addEventListener('click', runVlosExercise);

  Object.keys(state.checklist).forEach(id => {
    document.getElementById(id).addEventListener('change', e => {
      state.checklist[id] = e.target.checked;
    });
  });
}

initMissionSelector();
bindUiEvents();
