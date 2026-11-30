/* COSAM La Reina — prototipo académico estático. No envía ni persiste información clínica. */
(() => {
  'use strict';
  const page = document.body.dataset.page;
  const app = document.querySelector('#app');
  const T = window.COSAM_TEXTOS || {};
  const txt = (group, key, fallback) => T[group]?.[key] ?? fallback;
  const demoNotice = 'Prototipo académico con datos ficticios. No usar para atención, registro de pacientes, alertas reales ni credenciales institucionales.';

  const icons = {
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    people:'<circle cx="12" cy="6" r="3.2"/><circle cx="4.5" cy="8" r="2.1"/><circle cx="19.5" cy="8" r="2.1"/><path d="M6 21v-4a6 6 0 0 1 12 0v4H6Zm-2 0H2v-6a4 4 0 0 1 3-3.6M20 21h2v-6a4 4 0 0 0-3-3.6"/>',
    bell:'<path d="M18 9a6 6 0 0 0-12 0v3c0 2-1 3-2.5 4h17C19 15 18 14 18 12V9ZM10 20a2 2 0 0 0 4 0M2 8c-1 2-1 6 0 8M22 8c1 2 1 6 0 8"/>',
    clipboard:'<rect x="5" y="4" width="14" height="18" rx="1.8"/><path d="M9 4.5V2h6v2.5M9 11l2 2 4-4"/>',
    grid:'<rect x="3.5" y="3.5" width="7" height="7" rx=".7"/><rect x="13.5" y="3.5" width="7" height="7" rx=".7"/><rect x="3.5" y="13.5" width="7" height="7" rx=".7"/><rect x="13.5" y="13.5" width="7" height="7" rx=".7"/>',
    user:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3.3"/><path d="M5.5 20a7 7 0 0 1 13 0"/>',
    arrow:'<path d="m9 18 6-6-6-6"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    crisis:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    link:'<path d="M9.5 14.5l5-5M8 17l-1.5 1.5a4 4 0 0 1-5.6-5.6l4.6-4.6a4 4 0 0 1 5.7 0M16 7l1.5-1.5a4 4 0 0 1 5.6 5.6l-4.6 4.6a4 4 0 0 1-5.7 0"/>',
    personCheck:'<circle cx="9" cy="7" r="3"/><path d="M2 20v-4a7 7 0 0 1 12-4"/><circle cx="17" cy="17" r="5"/><path d="m14.5 17 1.7 1.7 3.4-3.5"/>',
    watch:'<rect x="6" y="6" width="12" height="12" rx="5"/><path d="m9 6 1-4h4l1 4M9 18l1 4h4l1-4"/>',
    companion:'<path d="M12 3c6 0 9 4 9 9s-4 9-9 9-9-3-9-9 3-9 9-9Z M6 17c3-4 6-6 12-5"/>',
    close:'<path d="M5 5l14 14M19 5 5 19"/>',
    logout:'<path d="M11 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6M15 16l4-4-4-4M9 12h10"/>',
    check:'<path d="m5 12 5 5L20 7"/>',
    back:'<path d="m14 18-6-6 6-6"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>'
  };
  const icon = (name,cls='icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.grid}</svg>`;
  const sanitizeId = (id, defaultId='P-024') => /^[A-Z]-\d{1,3}$/.test(id||'') ? id : defaultId;
  const idParam = sanitizeId(new URLSearchParams(location.search).get('id'));

  // Nombres, documentos y antecedentes nunca son de personas reales.
  const patients = [
    {id:'P-024',title:'Paciente 024',cesfam:'CESFAM X',days:74,status:'REVISIÓN PENDIENTE',statusClass:'amber'},
    {id:'P-051',title:'Paciente 051',cesfam:'CESFAM X',days:0,status:'ALERTA ACTIVA',statusClass:'red'},
    {id:'P-012',title:'Paciente 012',cesfam:'CESFAM X',days:90,status:'REVISIÓN PENDIENTE',statusClass:'purple'},
    {id:'P-083',title:'Paciente 083',cesfam:'CESFAM X',days:55,status:'SEGUIMIENTO PENDIENTE',statusClass:'amber'},
    {id:'P-070',title:'Paciente 070',cesfam:'CESFAM X',days:31,status:'SIN CONEXIÓN',statusClass:'red'},
    {id:'P-034',title:'Paciente 034',cesfam:'CESFAM X',days:32,status:'SIN CONEXIÓN',statusClass:'red'},
    {id:'P-008',title:'Paciente 08',cesfam:'CESFAM X',days:47,status:'SIN CONEXIÓN',statusClass:'red'}
  ];
  const waitlist = [
    {id:'P-001',title:'Paciente 01',cesfam:'CESFAM X',days:20,status:'EN LISTA DE ESPERA',statusClass:'muted'},
    {id:'P-002',title:'Paciente 02',cesfam:'CESFAM X',days:20,status:'EN LISTA DE ESPERA',statusClass:'muted'},
    {id:'P-003',title:'Paciente 03',cesfam:'CESFAM Y',days:37,status:'CON SEGUIMIENTO',statusClass:'green'}
  ];
  const demoAlerts = [
    {id:'P-051',when:'Hoy · 14:32',grade:'URGENTE',gradeClass:'urgent',title:'Solicitud directa de ayuda',description:'Requiere aplicar el protocolo clínico correspondiente.'},
    {id:'P-083',when:'Ayer · 18:40',grade:'PRIORITARIO',gradeClass:'priority',title:'Aumento de episodios registrados',description:'Revisar informe.'}
  ];
  const noticePatients = [
    {...patients[1],status:'ALERTA ACTIVA',statusClass:'red'},
    {...patients[0],status:'CRISIS REGISTRADA',statusClass:'amber'},
    {...patients[2],status:'REVISIÓN PENDIENTE',statusClass:'purple'}
  ];
  const disconnected = [
    {id:'P-070',title:'Paciente 070',description:'Pulsera sin conexión'},
    {id:'P-034',title:'Paciente 034',description:'Compañero sin conexión'},
    {id:'P-008',title:'Paciente 08',description:'Ambos dispositivos sin conexión'}
  ];
  const getPatient=(id)=>patients.find(x=>x.id===id)||patients[0];
  const getWaitingPatient=(id)=>waitlist.find(x=>x.id===id)||waitlist[0];
  let noticeTimeout;

  function landing(){
    const p=T.portada||{};
    return `<div class="landing-screen">
      <div class="aurora-background" aria-hidden="true"><video autoplay muted loop playsinline preload="metadata" poster="aurora-poster.jpg"><source src="aurora.mp4" type="video/mp4"></video></div>
      <img class="landing-logo" src="logo-la-reina.png" alt="La Reina, alma de barrio">
      <main class="landing-main">
        <p class="institution">Unidad de seguimiento de pacientes en lista<br>de espera · <b>COSAM</b></p>
        <h1 class="hero-title"><span>${p.linea1||'Plataforma'}</span><strong>${p.linea2||'de monitoreo y'}<br>${p.linea3||'seguimiento clínico'}</strong></h1>
        <p class="hero-subtitle">${p.lema||'El cuidado continúa incluso durante la espera'}</p>
        <a class="pill-enter" href="login.html">${p.boton||'INGRESAR'}</a>
      </main>
    </div>`;
  }
  function login(){
    const a=T.acceso||{};
    return `<main class="login-layout">
      <section class="login-left" aria-labelledby="loginHeading"><div class="login-block">
        <h1 id="loginHeading">${a.titulo||'Bienvenido/a'}</h1><p>${a.subtitulo||'Accede a la plataforma de seguimiento de pacientes en lista de espera.'}</p>
        <form id="loginForm" autocomplete="off" novalidate>
          <label class="visually-hidden" for="emailInput">Correo institucional</label><input id="emailInput" name="email" type="email" autocomplete="off" placeholder="${a.correo||'CORREO INSTITUCIONAL'}">
          <label class="visually-hidden" for="passwordInput">Contraseña</label><input id="passwordInput" name="password" type="password" autocomplete="off" placeholder="${a.contrasena||'CONTRASEÑA'}">
          <div class="form-minor"><label class="remember"><input type="checkbox">${a.recordar||'Recordarme'}</label><button type="button" class="inline-link" data-modal="recuperar">${a.recuperar||'¿Olvidaste tu contraseña?'}</button></div>
          <button type="submit" class="login-cta">${a.boton||'REGISTRARSE'}</button>
        </form>
        <p class="login-helper">Vista demostrativa: no ingreses datos ni contraseñas reales. No se valida ni almacena información.</p>
        <a class="return-to-landing" href="index.html">${icon('back')} Volver al inicio</a>
      </div></section>
      <section class="login-right" aria-label="Composición abstracta azul y turquesa"><div class="login-image"><img src="imagen-acceso.webp" alt="Fondo abstracto azul, verde y turquesa"></div></section>
    </main>${modals()}`;
  }
  function navLink(label,href,ic,active){return `<a class="side-link ${active?'active':''}" href="${href}" ${active?'aria-current="page"':''}>${icon(ic)}<span>${label}</span></a>`;}
  function shell(current,body,headingIcon){
    const m=T.menu||{};
    const active = ['ficha','dispositivos','notificaciones','desconectados'].includes(current) ? 'pacientes' : current==='espera-ficha'?'lista-espera':current;
    const nav=[['panel',m.inicio||'Inicio','panel.html','grid'],['pacientes',m.pacientes||'Pacientes','pacientes.html','people'],['alertas',m.alertas||'Alertas','alertas.html','bell'],['lista-espera',m.lista||'Lista de espera','lista-espera.html','clipboard']];
    const isPanel=current==='panel';
    const headerGraphic=isPanel?`<div class="app-header-title"><b>Seguimiento</b> pacientes en lista de espera</div>`:icon(headingIcon||'people','app-header-symbol');
    return `<div class="app-layout" id="appLayout">
      <header class="app-header"><button type="button" class="hamburger" id="menuToggle" aria-label="Abrir o cerrar menú" aria-expanded="true">${icon('menu')}</button><div class="app-header-center">${headerGraphic}</div><button type="button" class="header-account" data-modal="cuenta" aria-label="Perfil del profesional">${icon('user')}</button></header>
      <aside class="sidebar" id="sidebar"><h2>${m.titulo||'Menú'}</h2><nav aria-label="Navegación principal">${nav.map(([id,label,href,ic])=>navLink(label,href,ic,id===active)).join('')}</nav></aside>
      <main class="app-main">${body}<p class="demo-note">${demoNotice}</p></main>
    </div>${modals()}<div class="toast" id="toast" aria-live="polite" role="status"></div>`;
  }
  function modals(){return `<dialog class="modal" id="cosamModal"><div id="modalContents"></div><button type="button" class="modal-close" aria-label="Cerrar" id="modalClose">${icon('close')}</button></dialog>`;}
  const statusBadge=(status,cls)=>`<span class="status status-${cls||'purple'}">${status}</span>`;
  const topTitle=(title,subtitle='',extraClass='')=>`<div class="center-heading ${extraClass}"><h1>${title}</h1>${subtitle?`<p>${subtitle}</p>`:''}</div>`;
  function statLink(iconName,n,label,href,cls='lavender'){return `<a class="stat-tile stat-${cls}" href="${href}">${icon(iconName,'tile-icon')}<strong>${n}</strong><span>${label}</span></a>`;}
  function dashboard(){return shell('panel',`
    <section class="dashboard screen-column"><div class="dash-head"><h1>${txt('titulos','panel','Panel general')}</h1><p><b>128</b> total pacientes en espera</p></div>
    <div class="recent-card"><h2>Alertas recientes</h2><a href="ficha.html?id=P-024"><div class="recent-line">${icon('crisis')}<span><strong>P-024</strong><small>Episodios repetidos</small></span></div>${icon('arrow','recent-arrow')}</a>
    <a href="alertas.html"><div class="recent-line">${icon('clock')}<span><strong>P-083</strong><small>Seguimiento pendiente</small></span></div>${icon('arrow','recent-arrow')}</a></div>
    <div class="stats-three">${statLink('clipboard','10','Pacientes asignados','pacientes.html')}${statLink('bell','03','Por revisar','notificaciones.html','purple')}${statLink('link','03','Sin conexión','desconectados.html','sand')}</div>
    </section>`,'grid');}
  function patientCard(p,href){return `<a href="${href}?id=${encodeURIComponent(p.id)}" class="patient-card" data-card-search="${p.id.toLowerCase()} ${p.title.toLowerCase()} ${p.cesfam.toLowerCase()}" data-status="${p.status}" data-cesfam="${p.cesfam}">
    <span class="patient-text"><b>${p.title}</b><small>${p.id} &nbsp; ${p.cesfam}</small></span>${icon('arrow','card-arrow')}
    <span class="patient-card-bottom"><span>${p.days?`${p.days} Días`:''}</span><span class="tag-text tag-${p.statusClass}">${p.status}</span></span></a>`;}
  function controls(kind='patients'){
    const isWait=kind==='wait';const isNotifications=kind==='notifications';
    if(isNotifications)return `<div class="filter-one"><label class="visually-hidden" for="urgencySelect">Clasificación de alerta</label><select id="urgencySelect"><option value="">CLASIFICACIÓN: todas</option><option value="red">CLASIFICACIÓN: urgente</option><option value="amber">CLASIFICACIÓN: prioritario</option><option value="purple">CLASIFICACIÓN: revisión pendiente</option></select></div>`;
    return `<div class="filters"><label class="search"><span class="visually-hidden">Buscar por nombre o código</span><input type="search" id="searchPatients" placeholder="BUSCAR POR NOMBRE O CÓDIGO" autocomplete="off">${icon('search')}</label>
      <div class="select-pair"><label><span class="visually-hidden">${isWait?'CESFAM':'Orden de la lista'}</span><select id="orderPatients">${isWait?'<option value="">CESFAM: todos</option><option value="CESFAM X">CESFAM X</option><option value="CESFAM Y">CESFAM Y</option>':'<option value="">ORDEN LISTA: todos</option><option value="days-desc">Mayor tiempo de espera</option><option value="days-asc">Menor tiempo de espera</option><option value="status">Por estado</option>'}</select></label>
      <label><span class="visually-hidden">Estado</span><select id="statusPatients"><option value="">ESTADO: todos</option>${isWait?'<option value="EN LISTA DE ESPERA">En espera</option><option value="CON SEGUIMIENTO">Con seguimiento</option>':'<option value="REVISIÓN PENDIENTE">Revisión pendiente</option><option value="ALERTA ACTIVA">Alerta activa</option>'}</select></label></div>
    </div>`;
  }
  function patientsPage(){return shell('pacientes',`<section class="list-screen screen-column">${topTitle(txt('titulos','pacientes','Pacientes'),txt('titulos','asignados','Seguimiento de pacientes asignados (10)'))}${controls()}
    <h2 class="subheading">Pacientes asignados</h2><div id="patientList" class="patient-list">${patients.slice(0,2).map(p=>patientCard(p,'ficha.html')).join('')}</div><p class="empty-message" id="emptyPatients" hidden>No se encontraron pacientes.</p>
  </section>`,'people');}
  function avatar(){return `<div class="silhouette" aria-hidden="true"><svg viewBox="0 0 88 88" fill="currentColor"><circle cx="44" cy="28" r="17"/><path d="M8 88c0-23 12-37 36-37s36 14 36 37z"/></svg></div>`;}
  function profile(p){return `<div class="profile-intro">${avatar()}<div><h1>${p.title}</h1><p>Nombre: Paciente de muestra<br>Edad: 21<br>RUT: No disponible (demo)</p></div></div>`;}
  function deviceRow(name,ic,desc){return `<div class="device-row">${icon(ic,'device-icon')}<div><b>${name}</b><small>${desc}</small></div><span class="badge-connect">CONECTADO</span></div>`;}
  function deviceSet(){return `<h3 class="devices-title">Estado de los dispositivos</h3>${deviceRow('Pulsera','watch','Última sincronización: hoy')}${deviceRow('Compañero','companion','Último estado recibido: hoy')}`;}
  function profileSidebar(p){return `<div class="profile-left">${profile(p)}<div class="profile-tags">${statusBadge(p.status==='ALERTA ACTIVA'?'Alerta activa':p.status==='SIN CONEXIÓN'?'Sin conexión':'Revisión pendiente',p.statusClass==='red'?'red':'amber')}${statusBadge('En lista de espera','gray')}</div>
    <div class="info-card"><span>Tiempo en espera</span><strong>${p.days||74} días</strong><small>Desde la derivación</small></div>
    <div class="info-card"><span>Último registro</span><strong>Hoy</strong><small>Fecha ilustrativa</small></div>
    <div class="assigned-professional">${icon('personCheck')}<div><b>Profesional asignado</b><small>Equipo de salud mental</small></div></div></div>`;}
  function clinicalSummary(){return `<section id="tabPanel-resumen" class="tab-panel" role="tabpanel" aria-labelledby="tab-resumen"><h2>Resumen clínico y administrativo</h2>
    <div class="purple-detail"><h3>Datos de derivación</h3><dl><dt>Fecha de derivación</dt><dd>09/08/2026</dd><dt>Origen</dt><dd>CESFAM X</dd><dt>Estado</dt><dd>En espera</dd></dl></div>
    <div class="notes-detail"><div><h3>Motivo de derivación</h3><p>Información clínica autorizada pendiente de completar en el sistema real.</p></div><div><h3>Antecedentes relevantes</h3><p>Consultar antecedentes registrados y validados por el equipo clínico.</p></div></div>
    ${deviceSet()}<a class="lavender-button" href="dispositivos.html?id=${idParam}">Ver datos recolectados</a>
  </section>`;}
  function evolutionChart(){return `<div class="chart-wrap"><svg viewBox="0 0 360 275" role="img" aria-label="Gráfico ilustrativo de evolución. Datos de ejemplo sin valores clínicos.">
    <path d="M36 25V238H335" fill="none" stroke="#686868" stroke-width="2.5"/>
    <path id="chartLine" d="M36 237 L90 164 L118 195 L151 123 L178 177 L205 142 L231 86 L254 188 L309 38" fill="none" stroke="#7775BA" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="m297 54 12-16 3 20" fill="none" stroke="#7775BA" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="#6865AE"><circle cx="90" cy="164" r="6"/><circle cx="118" cy="195" r="6"/><circle cx="151" cy="123" r="6"/><circle cx="178" cy="177" r="6"/><circle cx="205" cy="142" r="6"/><circle cx="231" cy="86" r="6"/></g>
    </svg><small>Representación visual de ejemplo; no corresponde a mediciones reales.</small></div>`;}
  function rangeSelect(){return `<label class="range-select"><span class="visually-hidden">Rango</span><select class="date-range"><option value="10">RANGO: Últimos 10 días</option><option value="30">RANGO: Últimos 30 días</option><option value="90">RANGO: Últimos 90 días</option></select></label>`;}
  function clinicalEvolution(){return `<section id="tabPanel-evolucion" class="tab-panel" role="tabpanel" aria-labelledby="tab-evolucion" hidden>
    <h2>Visualización de proceso del paciente</h2><p class="tab-subtitle">Basado en datos recolectados en los dispositivos</p>${rangeSelect()}${evolutionChart()}
  </section>`;}
  function clinicalAlerts(){return `<section id="tabPanel-alertas" class="tab-panel" role="tabpanel" aria-labelledby="tab-alertas" hidden>
    <h2>Alertas emitidas</h2><p class="tab-subtitle">Basado en datos recolectados en los dispositivos</p>${rangeSelect()}
    <div class="compact-alerts"><article class="compact-alert"><h3>Crisis prolongada</h3><p>Fecha: 26/11/2026<br>Hora: 12:30 pm</p></article>
    <article class="compact-alert"><h3>Revisión pendiente</h3><p>Fecha: 20/11/2026<br>Hora: 8:30 am</p></article>
    <article class="compact-alert"><h3>Aumento de episodios</h3><p>Fecha: 17/11/2026<br>Hora: 17:30 pm</p></article></div>
  </section>`;}
  function detailPage(){let p=getPatient(idParam);return shell('ficha',`<section class="detail-screen screen-column"><div class="breadcrumbs"><a href="pacientes.html">Pacientes</a> &gt; Ficha del paciente</div>
    <div class="detail-grid">${profileSidebar(p)}<div class="profile-right"><div class="tabs" role="tablist" aria-label="Ficha del paciente">
      <button type="button" class="tab selected" role="tab" id="tab-resumen" data-tab="resumen" aria-controls="tabPanel-resumen" aria-selected="true">Resumen</button>
      <button type="button" class="tab" role="tab" id="tab-evolucion" data-tab="evolucion" aria-controls="tabPanel-evolucion" aria-selected="false">Evolución</button>
      <button type="button" class="tab" role="tab" id="tab-alertas" data-tab="alertas" aria-controls="tabPanel-alertas" aria-selected="false">Alertas</button></div>
      ${clinicalSummary()}${clinicalEvolution()}${clinicalAlerts()}</div></div>
  </section>`,'people');}
  function monthCalendar(month=11,year=2026,selected=1){
    const date=new Date(year,month,1);let start=(date.getDay()+6)%7;let days=new Date(year,month+1,0).getDate();
    let cells='';for(let i=0;i<42;i++){let day=i-start+1;if(day<1||day>days){cells+=`<span class="cal-void" aria-hidden="true"></span>`;continue;}
      let hasData=month===11&&year===2026&&(day===1||day===2);
      cells+=`<button type="button" class="calendar-day ${hasData?'has-events':''} ${selected===day?'selected':''}" data-day="${day}" aria-label="${day} de ${date.toLocaleDateString('es-CL',{month:'long'})}${hasData?', crisis de ejemplo':''}" aria-pressed="${selected===day}"><small>${hasData?'●':''}</small><span>${String(day).padStart(2,'0')}</span></button>`;
    }
    return `<div class="calendar-grid"><div class="calendar-names"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span></div><div class="calendar-days" id="calendarDays">${cells}</div></div>`;
  }
  function devicesPage(){let p=getPatient(idParam);return shell('dispositivos',`<section class="devices-screen screen-column"><div class="breadcrumbs"><a href="pacientes.html">Pacientes</a> &gt; <a href="ficha.html?id=${p.id}">Ficha del paciente</a></div>
    <div class="devices-columns"><section class="device-patient-info">${profile(p)}<div class="device-status-list">${deviceSet()}</div></section>
    <section class="calendar-side"><label for="monthSelect" class="visually-hidden">Mes</label><select id="monthSelect" class="month-select"><option value="11">MES: Diciembre</option><option value="10">MES: Noviembre</option><option value="9">MES: Octubre</option><option value="0">MES: Enero</option></select>
      <div id="calendarPlace">${monthCalendar()}</div><div class="crisis-details" id="crisisDetails"><h3>Crisis 1</h3><p>Hora: 12:30 pm</p><h3>Crisis 2</h3><p>Hora: 12:30 pm</p></div>
    </section></div>
  </section>`,'people');}
  function notificationsPage(){return shell('notificaciones',`<section class="list-screen notifications-screen screen-column">${topTitle('Pacientes',txt('titulos','notificaciones','Últimas notificaciones'))}
    ${controls('notifications')}<div class="notice-list" id="noticeList">${noticePatients.map(p=>patientCard(p,'ficha.html')).join('')}</div><p class="empty-message" id="emptyNotices" hidden>No hay notificaciones con esa clasificación.</p>
  </section>`,'people');}
  function disconnectedPage(){return shell('desconectados',`<section class="disconnected-screen screen-column">${topTitle('Pacientes',txt('titulos','desconectados','Dispositivos desconectados'))}
    <div class="disconnect-list">${disconnected.map((p,i)=>`<article class="disconnect-card"><a href="ficha.html?id=${p.id}" aria-label="Abrir ${p.title}" class="disconnected-identity"><b>${p.title}</b><small>${p.id}</small></a>
      ${icon('arrow','card-arrow')}<div class="disconnect-footer"><p><b>Estado dispositivos:</b> ${p.description}</p><button class="text-action" type="button" data-modal="last-records" data-patient="${p.id}">Ver últimos registros</button></div></article>`).join('')}</div>
  </section>`,'people');}
  function alertCard(a,index){let received = sessionStorage.getItem('cosam_received_'+a.id)==='1';return `<article class="alert-card" data-alert-id="${a.id}"><div class="alert-card-head"><div><p><strong class="text-${a.gradeClass}">${a.id}</strong> · ${a.when}</p><h3>${a.title}</h3><p class="alert-description">${a.description}</p></div><span class="severity severity-${a.gradeClass}">${a.grade}</span></div>
    <div class="alert-card-actions"><button type="button" class="outline-button" data-modal="alert-detail" data-alert="${index}">VER DETALLES</button>
    <button type="button" class="receive-button" data-receive="${a.id}" ${received?'disabled':''}>${received?'RECIBIDO':'MARCAR RECIBIDO'}</button></div></article>`;}
  function alertsPage(){return shell('alertas',`<section class="alerts-screen screen-column">${topTitle(txt('titulos','alertas','Alertas'),txt('titulos','alertasSub','Eventos y solicitudes de atención'))}
    <div class="alert-counter"><span>Nuevas</span><strong id="newAlertCount">${String(Math.max(0,3-demoAlerts.filter(a=>sessionStorage.getItem('cosam_received_'+a.id)==='1').length)).padStart(2,'0')}</strong></div>
    <h2 class="subheading">Por revisar</h2><div class="full-alerts">${demoAlerts.map(alertCard).join('')}</div>
  </section>`,'bell');}
  function waitPage(){return shell('lista-espera',`<section class="list-screen screen-column wait-screen">${topTitle(txt('titulos','lista','Lista de espera'),txt('titulos','listaSub','Registro y seguimiento de la lista de espera'))}
    <div class="wait-stats"><div><span>Total en espera</span><strong>128</strong></div><div><span>Con seguimiento</span><strong>96</strong></div></div>
    ${controls('wait')}<h2 class="subheading">Listado de pacientes</h2><div class="patient-list" id="patientList">${waitlist.slice(0,2).map(p=>patientCard(p,'espera-ficha.html')).join('')}</div><p class="empty-message" id="emptyPatients" hidden>No se encontraron pacientes.</p>
  </section>`,'people');}
  function waitingDetail(){const p=getWaitingPatient(idParam);return shell('espera-ficha',`<section class="waiting-detail screen-column"><div class="breadcrumbs"><a href="lista-espera.html">Lista de espera</a> &gt; Ficha del paciente</div>
    <div class="wait-profile">${avatar()}<h1>${p.title}</h1><p>Nombre: Paciente de muestra<br>Edad: 22<br>RUT: No disponible (demo)</p>${statusBadge('En lista de espera','gray')}
      <div class="wait-info-card"><span>Tiempo en espera</span><strong>${p.days} días</strong><small>Desde la derivación</small></div>
      <div class="purple-detail wait-purple"><h3>Datos de derivación</h3><dl><dt>Fecha de derivación</dt><dd>09/08/2026</dd><dt>Origen</dt><dd>${p.cesfam}</dd><dt>Estado</dt><dd>En espera</dd></dl></div>
      <div class="wait-professional">${icon('personCheck')}<div><strong>Profesional asignado</strong><small>Equipo de salud mental (ejemplo)</small></div></div>
    </div>
  </section>`,'people');}
  const pages = {
    inicio:landing,login,panel:dashboard,pacientes:patientsPage,ficha:detailPage,dispositivos:devicesPage,notificaciones:notificationsPage,desconectados:disconnectedPage,alertas:alertsPage,'lista-espera':waitPage,'espera-ficha':waitingDetail
  };
  if (!pages[page]){app.textContent='Página no encontrada.';return;}
  app.innerHTML = pages[page]();

  function showToast(message){const box=document.querySelector('#toast');if(!box)return;box.textContent=message;box.classList.add('visible');clearTimeout(noticeTimeout);noticeTimeout=setTimeout(()=>box.classList.remove('visible'),4100);}
  function openModal(title,text,button='Cerrar'){
    const d=document.querySelector('#cosamModal');if(!d)return;
    document.querySelector('#modalContents').innerHTML=`<h2>${title}</h2><p>${text}</p><button type="button" class="modal-action" id="modalAction">${button}</button>`;
    d.showModal();document.querySelector('#modalAction').addEventListener('click',()=>d.close());
  }
  function initModal(){const d=document.querySelector('#cosamModal');if(!d)return;
    document.querySelector('#modalClose')?.addEventListener('click',()=>d.close());d.addEventListener('click',(e)=>{if(e.target===d)d.close()});
    document.addEventListener('click',(e)=>{const target=e.target.closest('[data-modal]');if(!target)return;
      const type=target.dataset.modal;
      if(type==='recuperar')openModal('Recuperación de contraseña','Esta maqueta no está conectada al sistema institucional. Las contraseñas reales solo podrán recuperarse cuando exista autenticación segura.');
      else if(type==='cuenta')openModal('Perfil del profesional','La vista de perfil es demostrativa. No existe una sesión institucional ni información de usuarios reales conectada.');
      else if(type==='last-records')openModal('Últimos registros · '+target.dataset.patient,'No se dispone de registros clínicos reales. El último estado del dispositivo se muestra únicamente como ejemplo de interfaz.');
      else if(type==='alert-detail'){const a=demoAlerts[Number(target.dataset.alert)]||demoAlerts[0];openModal(a.id+' · '+a.grade,a.title+'. '+a.description+' Esta pantalla es una demostración visual y no sustituye los protocolos clínicos.');}
    });
  }
  function initSidebar(){const layout=document.querySelector('#appLayout'),toggle=document.querySelector('#menuToggle');if(!layout||!toggle)return;
    if(matchMedia('(max-width:700px)').matches){layout.classList.add('is-collapsed');toggle.setAttribute('aria-expanded','false');}
    toggle.addEventListener('click',()=>{let state=layout.classList.toggle('is-collapsed');toggle.setAttribute('aria-expanded',String(!state));});
  }
  function initFilters(){const search=document.querySelector('#searchPatients'),select=document.querySelector('#orderPatients'),status=document.querySelector('#statusPatients'),list=document.querySelector('#patientList');
    if(!search||!select||!status||!list)return;
    const update=()=>{const cards=[...list.querySelectorAll('[data-card-search]')];let term=search.value.toLowerCase().trim(),val=select.value,state=status.value;
      let sorted=cards.slice();if(val==='days-desc'||val==='days-asc')sorted.sort((a,b)=>{
        let va=Number(a.querySelector('.patient-card-bottom>span')?.textContent.match(/\d+/)?.[0]||0),vb=Number(b.querySelector('.patient-card-bottom>span')?.textContent.match(/\d+/)?.[0]||0);return val==='days-desc'?vb-va:va-vb;});
      else if(val==='status')sorted.sort((a,b)=>a.dataset.status.localeCompare(b.dataset.status));sorted.forEach(el=>list.appendChild(el));
      let count=0;cards.forEach(el=>{const matchText=el.dataset.cardSearch.includes(term),matchOrigin=(page!=='lista-espera'||!val.startsWith('CESFAM'))||el.dataset.cesfam===val,matchState=!state||el.dataset.status===state;
        let show=matchText&&matchOrigin&&matchState;el.hidden=!show;if(show)count++;});document.querySelector('#emptyPatients').hidden=!!count;
    };[search,select,status].forEach(x=>x.addEventListener('input',update));
  }
  function initNotifications(){const select=document.querySelector('#urgencySelect');if(!select)return;
    select.addEventListener('input',()=>{const cards=[...document.querySelectorAll('#noticeList .patient-card')];let count=0;
      cards.forEach(c=>{let matches=!select.value||c.querySelector('.tag-text').classList.contains('tag-'+select.value);c.hidden=!matches;if(matches)count++;});document.querySelector('#emptyNotices').hidden=!!count;});
  }
  function initTabs(){let buttons=[...document.querySelectorAll('button[data-tab]')];if(!buttons.length)return;
    buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(btn=>{const selected=btn===b;btn.classList.toggle('selected',selected);btn.setAttribute('aria-selected',String(selected));document.querySelector('#tabPanel-'+btn.dataset.tab).hidden=!selected;});}));
  }
  function initReceived(){document.querySelectorAll('[data-receive]').forEach(btn=>btn.addEventListener('click',()=>{
    sessionStorage.setItem('cosam_received_'+btn.dataset.receive,'1');btn.textContent='RECIBIDO';btn.disabled=true;
    document.querySelector('#newAlertCount').textContent=String(Math.max(0,3-demoAlerts.filter(a=>sessionStorage.getItem('cosam_received_'+a.id)==='1').length)).padStart(2,'0');
    showToast('Alerta marcada como recibida solo en esta sesión de demostración. No se comunicó a un equipo clínico.');
  }));}
  function initCalendar(){const month=document.querySelector('#monthSelect'),holder=document.querySelector('#calendarPlace'),details=document.querySelector('#crisisDetails');if(!month||!holder||!details)return;
    const attach=()=>{holder.querySelectorAll('[data-day]').forEach(day=>day.addEventListener('click',()=>{let m=Number(month.value),num=Number(day.dataset.day);holder.innerHTML=monthCalendar(m,m===0?2027:2026,num);attach();
      if(m===11&&(num===1||num===2)){details.innerHTML=num===1?'<h3>Crisis 1</h3><p>Hora: 12:30 pm</p>':'<h3>Crisis 2</h3><p>Hora: 12:30 pm</p>';}else details.innerHTML='<p>Sin registros ilustrativos en este día.</p>';
    }));};
    month.addEventListener('change',()=>{let m=Number(month.value);holder.innerHTML=monthCalendar(m,m===0?2027:2026,1);attach();details.innerHTML=m===11?'<h3>Crisis 1</h3><p>Hora: 12:30 pm</p><h3>Crisis 2</h3><p>Hora: 12:30 pm</p>':'<p>Sin registros ilustrativos en este mes.</p>';});attach();
  }
  function initRange(){document.querySelectorAll('.date-range').forEach(el=>el.addEventListener('change',()=>{
    if(document.querySelector('#chartLine')){document.querySelector('#chartLine').setAttribute('d',el.value==='10'?'M36 237 L90 164 L118 195 L151 123 L178 177 L205 142 L231 86 L254 188 L309 38':el.value==='30'?'M36 218 L71 174 L103 192 L144 130 L180 166 L206 90 L244 143 L277 110 L309 38':'M36 236 L77 211 L114 167 L155 174 L189 105 L234 130 L278 91 L309 38');}
    showToast('Rango actualizado (valores gráficos de demostración).');
  }));}
  function initLogin(){document.querySelector('#loginForm')?.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#passwordInput').value='';location.href='panel.html';});}
  function initVideo(){const v=document.querySelector('.aurora-background video');if(!v)return;const m=matchMedia('(prefers-reduced-motion: reduce)');function update(){if(m.matches)v.pause();else v.play().catch(()=>{});}update();m.addEventListener?.('change',update);}
  initModal();initSidebar();initFilters();initNotifications();initTabs();initReceived();initCalendar();initRange();initLogin();initVideo();
})();
