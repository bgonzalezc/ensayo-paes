"use strict";

/* ============================================================================
   PÁGINAS LEGALES: #/privacidad, #/terminos y #/cookies
   Para cambiar el contacto o agregar RUT y domicilio, edita LEGAL.
   Borrador preparado para Jitaku; conviene que lo revise un abogado.
   ============================================================================ */

const LEGAL = {
  owner: "Benjamín González",
  email: "benjamingonzalezc3@gmail.com",
  rut: "",       // RUT del responsable (requerido antes de vender)
  address: "",   // domicilio comercial (requerido antes de vender)
  updated: "9 de diciembre de 2026",
  version: "1.0"
};

const LEGAL_DOCS = {
  privacidad: { title: "Política de privacidad", short: "Privacidad" },
  terminos: { title: "Términos y condiciones", short: "Términos" },
  cookies: { title: "Política de cookies", short: "Cookies" }
};

function legalMail() {
  return `<a href="mailto:${LEGAL.email}">${LEGAL.email}</a>`;
}

function legalOwnerLine() {
  const bits = [`<strong>${LEGAL.owner}</strong>`];
  if (LEGAL.rut) bits.push(`RUT ${LEGAL.rut}`);
  if (LEGAL.address) bits.push(LEGAL.address);
  bits.push(`correo ${legalMail()}`);
  return bits.join(", ");
}

function legalPrivacyHtml() {
  return `
  <section id="p-resumen" class="legal-summary">
    <h3>En pocas palabras</h3>
    <ul>
      <li>Guardamos lo necesario para que estudies: tu correo, tu progreso y, si te unes a un curso, tu nombre.</li>
      <li>No vendemos tus datos, no mostramos publicidad y no usamos cookies de rastreo.</li>
      <li>Si te unes a un curso, tu profesor ve tu nombre y tu progreso, pero nunca tu correo. Puedes salir cuando quieras.</li>
      <li>Puedes pedir una copia de tus datos, corregirlos o borrarlos escribiendo a ${legalMail()}.</li>
    </ul>
  </section>

  <section id="p-responsable">
    <h3>1. Quién es responsable de tus datos</h3>
    <p>Jitaku es un servicio de preparación para la PAES. El responsable del tratamiento de tus datos personales es ${legalOwnerLine()}.</p>
    <p>Esta política se rige por la Ley N° 19.628 sobre protección de la vida privada. También seguimos los principios y derechos de la Ley N° 21.719, que la reemplaza a partir del 15 de octubre de 2027 según la Ley N° 21.855.</p>
  </section>

  <section id="p-datos">
    <h3>2. Qué datos usamos</h3>
    <p><strong>Si usas Jitaku sin cuenta</strong>, tu progreso queda solo en tu navegador y nosotros no lo recibimos.</p>
    <p><strong>Si creas una cuenta</strong>, tratamos:</p>
    <ul>
      <li><strong>Datos de cuenta:</strong> tu correo electrónico, que usamos para enviarte el código de acceso. No usamos contraseñas.</li>
      <li><strong>Datos de estudio:</strong> tus respuestas, intentos, tiempos, puntajes estimados, nivel por eje, errores por habilidad, secciones leídas del libro y las anotaciones de la hoja para calcular.</li>
      <li><strong>Datos de curso:</strong> si te unes a un curso, el nombre y apellido que escribes, el código del curso y la fecha de ingreso.</li>
      <li><strong>Datos de compra:</strong> el plan, el monto, las fechas de vigencia y el número de la transacción. <strong>Nunca</strong> recibimos ni guardamos los datos de tu tarjeta: los maneja directamente el proveedor de pagos.</li>
      <li><strong>Datos de profesores:</strong> nombre, correo y los cursos que crean.</li>
      <li><strong>Datos técnicos:</strong> datos de la sesión iniciada y registros técnicos de nuestros proveedores, como la dirección IP, que se usan para la seguridad y el funcionamiento del servicio.</li>
    </ul>
    <p>No pedimos datos sensibles, como los de salud, origen étnico o creencias. Te pedimos no escribirlos en el nombre ni en las anotaciones.</p>
  </section>

  <section id="p-fines">
    <h3>3. Para qué los usamos</h3>
    <ul>
      <li>Darte el servicio: prácticas, ensayos, libro, nivel por eje y Mi progreso.</li>
      <li>Guardar tu avance en tu cuenta y sincronizarlo entre tus dispositivos.</li>
      <li>Si te unes a un curso, mostrarle tu avance a tu profesor (sección 5).</li>
      <li>Activar y administrar tus pases, aplicar descuentos y atender devoluciones.</li>
      <li>Enviarte mensajes necesarios para el servicio, como el código de acceso. No enviamos publicidad.</li>
      <li>Proteger el servicio y prevenir usos indebidos.</li>
      <li>Cumplir obligaciones legales, por ejemplo las tributarias.</li>
    </ul>
    <p>El nivel por eje y el puntaje estimado son cálculos automáticos <strong>solo orientativos</strong>. No se usan para tomar decisiones que te afecten jurídicamente.</p>
  </section>

  <section id="p-base">
    <h3>4. Por qué podemos usarlos</h3>
    <ul>
      <li><strong>Tu consentimiento</strong>, al crear tu cuenta y al unirte a un curso. Puedes retirarlo cuando quieras: sal del curso o pide eliminar tu cuenta.</li>
      <li><strong>El contrato</strong>, cuando compras un pase, para entregarte lo que pagaste.</li>
      <li><strong>Obligaciones legales</strong>, por ejemplo conservar los registros de compra.</li>
    </ul>
  </section>

  <section id="p-profesores">
    <h3>5. Cursos y profesores</h3>
    <p>Un profesor puede crear un curso y compartir su código. <strong>Solo si tú lo ingresas</strong> y aceptas el aviso, tu profesor podrá ver:</p>
    <ul>
      <li>tu nombre y la fecha en que te uniste;</li>
      <li>tu nivel por eje, tus ensayos, tus aciertos, tus errores por habilidad y tu actividad reciente.</li>
    </ul>
    <p>Tu profesor <strong>no ve tu correo</strong> ni puede modificar tu progreso. Puedes salir del curso en «Mi cuenta» cuando quieras, y el profesor también puede quitarte del curso. Desde ese momento deja de ver tus datos.</p>
    <p>El profesor se compromete a usar esta información solo para acompañar el aprendizaje de su curso.</p>
  </section>

  <section id="p-menores">
    <h3>6. Estudiantes menores de edad</h3>
    <p>Jitaku está pensado para estudiantes de enseñanza media, y muchos son menores de edad. Por eso:</p>
    <ul>
      <li>Los menores de 14 años necesitan la autorización de su madre, padre o tutor para crear una cuenta.</li>
      <li>Si tienes entre 14 y 17 años, te recomendamos usar Jitaku con conocimiento de tu familia. Las compras de pases deben hacerse con la autorización de un adulto responsable.</li>
      <li>Pedimos los mínimos datos posibles y no hacemos perfiles comerciales ni publicidad.</li>
      <li>Los padres o tutores pueden pedir acceso a los datos de su hijo o hija, o su eliminación, escribiendo a ${legalMail()}.</li>
    </ul>
  </section>

  <section id="p-terceros">
    <h3>7. Con quién compartimos datos</h3>
    <p>No vendemos ni arrendamos datos personales. Solo los compartimos con proveedores que nos ayudan a prestar el servicio, siguiendo nuestras instrucciones:</p>
    <div class="legal-table-wrap"><table class="legal-table">
      <thead><tr><th scope="col">Proveedor</th><th scope="col">Para qué</th><th scope="col">Dónde</th></tr></thead>
      <tbody>
        <tr><td>Supabase</td><td>Base de datos de cuentas y progreso, y envío del código de acceso</td><td>Servidores en São Paulo, Brasil</td></tr>
        <tr><td>GitHub (GitHub Pages)</td><td>Publicar el sitio web</td><td>Estados Unidos y otros países</td></tr>
        <tr><td>Cloudflare (cdnjs) y jsDelivr</td><td>Entregar librerías del sitio (fórmulas y conexión con la cuenta)</td><td>Red global</td></tr>
        <tr><td>Proveedor de pagos (cuando se active)</td><td>Cobrar los pases</td><td>Según el proveedor</td></tr>
      </tbody>
    </table></div>
    <p>Algunos proveedores están fuera de Chile, así que tus datos pueden transferirse a otros países. Elegimos proveedores que aplican medidas de seguridad reconocidas. También podemos entregar datos cuando una ley o una autoridad competente lo exija.</p>
  </section>

  <section id="p-plazos">
    <h3>8. Cuánto tiempo los guardamos</h3>
    <ul>
      <li>Mientras tu cuenta esté activa.</li>
      <li>Si pides eliminar tu cuenta, borramos tu progreso y tus datos de curso en un plazo máximo de 30 días.</li>
      <li>Los registros de compras se conservan por el plazo que exige la ley tributaria.</li>
      <li>Los datos que quedan solo en tu navegador los controlas tú, y se borran al limpiar los datos del sitio.</li>
    </ul>
  </section>

  <section id="p-seguridad">
    <h3>9. Cómo los protegemos</h3>
    <ul>
      <li>Toda la comunicación viaja cifrada (HTTPS).</li>
      <li>En la base de datos, cada persona solo puede leer y escribir lo suyo. Un profesor solo ve a los alumnos que usaron su código.</li>
      <li>El acceso es con un código de un solo uso enviado a tu correo, sin contraseñas que puedan filtrarse.</li>
      <li>Guardamos solo los datos necesarios.</li>
    </ul>
    <p>Si ocurriera un incidente de seguridad que afecte tus datos, te avisaremos según lo que exija la ley.</p>
  </section>

  <section id="p-derechos">
    <h3>10. Tus derechos y cómo ejercerlos</h3>
    <p>Puedes pedir:</p>
    <ul>
      <li><strong>Acceso:</strong> saber qué datos tuyos tenemos.</li>
      <li><strong>Rectificación:</strong> corregir datos inexactos, como tu nombre en el curso.</li>
      <li><strong>Eliminación:</strong> borrar tus datos y tu cuenta.</li>
      <li><strong>Oposición o bloqueo:</strong> detener un uso determinado.</li>
      <li><strong>Portabilidad:</strong> recibir tus datos en un formato que puedas reutilizar. Ya puedes descargar tu progreso con «Exportar progreso».</li>
    </ul>
    <p>Escríbenos a ${legalMail()} desde el correo de tu cuenta, indicando qué necesitas. Responderemos dentro del plazo que fija la ley. Ejercer estos derechos es gratuito.</p>
    <p>Si no estás conforme con nuestra respuesta, puedes recurrir a los tribunales de justicia. Desde que entre a regir la Ley N° 21.719, también podrás reclamar ante la Agencia de Protección de Datos Personales.</p>
  </section>

  <section id="p-cambios">
    <h3>11. Cambios a esta política</h3>
    <p>Si cambiamos algo importante, te avisaremos en la app antes de que se aplique. La fecha de la última actualización está al inicio de esta página.</p>
  </section>`;
}

function legalTermsHtml() {
  return `
  <section id="t-resumen" class="legal-summary">
    <h3>En pocas palabras</h3>
    <ul>
      <li>Jitaku tiene un plan gratis y pases pagados por 2 semanas, 1 mes o 6 meses. Son un pago único, sin renovación automática.</li>
      <li>Puedes arrepentirte de una compra dentro de 10 días y te devolvemos el dinero.</li>
      <li>El contenido es original de Jitaku y es para tu uso personal. No lo compartas ni lo revendas.</li>
      <li>Los puntajes son estimaciones. Jitaku no tiene relación con el DEMRE.</li>
    </ul>
  </section>

  <section id="t-servicio">
    <h3>1. Qué es Jitaku y quién lo ofrece</h3>
    <p>Jitaku es una plataforma web para prepararse para la Prueba de Acceso a la Educación Superior (PAES). Ofrece prácticas por eje, ensayos con cronómetro, un libro de teoría y ejercicios, seguimiento del progreso y herramientas para profesores. La ofrece ${legalOwnerLine()}.</p>
    <p>Al usar Jitaku aceptas estos términos y la <a href="#/privacidad" data-route="">Política de privacidad</a>. Si no estás de acuerdo, no uses el servicio.</p>
  </section>

  <section id="t-cuentas">
    <h3>2. Cuentas</h3>
    <ul>
      <li>Puedes usar Jitaku sin cuenta. En ese caso, tu progreso se guarda solo en tu navegador.</li>
      <li>Para guardar tu progreso en la nube, usar un pase o unirte a un curso, necesitas una cuenta. Para entrar te enviamos un código a tu correo.</li>
      <li>Cada cuenta es personal. No la compartas: eres responsable de lo que se haga con ella.</li>
      <li>Si eres menor de 14 años, necesitas la autorización de tu madre, padre o tutor. Los menores de 18 años deben contar con la autorización de un adulto responsable para comprar.</li>
    </ul>
  </section>

  <section id="t-planes">
    <h3>3. Plan gratis y pases</h3>
    <p>El <strong>plan gratis</strong> incluye 1 práctica al día por eje, 1 ensayo completo al mes y los capítulos I y II del libro. Un <strong>pase</strong> da acceso completo a todas las pruebas durante su vigencia. El detalle está en <a href="#/planes" data-route="">Planes</a>.</p>
    <ul>
      <li>Precios actuales: 2 semanas $3.990, 1 mes $6.990 y 6 meses $29.990, en pesos chilenos. El precio que ves antes de pagar es el precio final.</li>
      <li>El pase es un <strong>pago único</strong> y <strong>no se renueva automáticamente</strong>. Su vigencia empieza cuando se confirma el pago.</li>
      <li>Al terminar el pase vuelves al plan gratis y tu progreso queda guardado.</li>
      <li>Un código de curso entregado por un profesor puede dar un descuento, que se muestra antes de pagar.</li>
      <li>Podemos cambiar los precios a futuro, pero nunca para pases ya pagados.</li>
    </ul>
  </section>

  <section id="t-pagos">
    <h3>4. Pagos y comprobantes</h3>
    <p>Los pagos se procesan con un proveedor de pagos externo. Jitaku no recibe ni guarda los datos de tu tarjeta. Después de cada compra te enviaremos al correo de tu cuenta una confirmación con el detalle de lo que compraste, su precio y su vigencia.</p>
  </section>

  <section id="t-retracto">
    <h3>5. Derecho a retracto y devoluciones</h3>
    <p>Según la Ley N° 19.496 sobre protección de los derechos de los consumidores, puedes <strong>arrepentirte de tu compra dentro de los 10 días corridos</strong> siguientes a la contratación. Escríbenos a ${legalMail()} desde el correo de tu cuenta y te devolveremos el total pagado en un máximo de 10 días, por el mismo medio de pago. Al hacerlo, el pase se desactiva.</p>
    <p>Si por una falla nuestra no puedes usar lo que pagaste, también puedes pedir una solución o la devolución. Esto no limita los demás derechos que te da la ley.</p>
  </section>

  <section id="t-cursos">
    <h3>6. Cursos y profesores</h3>
    <ul>
      <li>Las cuentas de profesor las habilita Jitaku. Un profesor puede crear cursos y compartir su código.</li>
      <li>El estudiante que ingresa un código acepta que su profesor vea su nombre y su progreso, como explica la <a href="#/privacidad" data-route="">Política de privacidad</a>. Puede salir del curso cuando quiera.</li>
      <li>El profesor se compromete a usar esa información solo para acompañar el aprendizaje de su curso, a no compartirla con terceros y a respetar la normativa de datos personales.</li>
    </ul>
  </section>

  <section id="t-uso">
    <h3>7. Uso permitido</h3>
    <p>Puedes usar Jitaku para estudiar y, si eres profesor, para acompañar a tu curso. No está permitido:</p>
    <ul>
      <li>copiar, publicar, revender o distribuir las preguntas, el libro o el PDF, total o parcialmente;</li>
      <li>compartir tu cuenta o tu pase con otras personas;</li>
      <li>descargar contenido de forma automática o masiva;</li>
      <li>intentar vulnerar la seguridad, saltarse los límites del plan o acceder a datos de otras personas;</li>
      <li>escribir contenido ofensivo, falso o que pertenezca a otra persona, por ejemplo en el nombre del curso.</li>
    </ul>
    <p>Si no se respetan estas reglas, podemos suspender la cuenta. Te avisaremos y podrás explicarnos lo ocurrido.</p>
  </section>

  <section id="t-propiedad">
    <h3>8. Propiedad intelectual</h3>
    <p>Las preguntas, explicaciones, el libro, los diseños y el software de Jitaku son obras originales protegidas por la Ley N° 17.336 de propiedad intelectual. Pertenecen a ${LEGAL.owner}. El PDF del libro lleva una marca de agua y es solo para uso personal.</p>
    <p>«PAES» y «DEMRE» pertenecen a sus respectivos titulares. <strong>Jitaku es un proyecto independiente y no tiene relación con el DEMRE ni con la Universidad de Chile.</strong> Los temarios oficiales se enlazan solo como referencia.</p>
  </section>

  <section id="t-resultados">
    <h3>9. Puntajes y resultados</h3>
    <p>El puntaje estimado, el nivel por eje y los rangos son <strong>referencias</strong> calculadas con tus respuestas en Jitaku. No son puntajes oficiales ni garantizan un resultado en la PAES, que depende de muchos factores.</p>
  </section>

  <section id="t-servicio-cambios">
    <h3>10. Disponibilidad y cambios del servicio</h3>
    <p>Hacemos lo posible para que Jitaku funcione siempre, pero puede haber interrupciones por mantenimiento o fallas de proveedores. Podemos mejorar, cambiar o quitar funciones. Si un cambio afecta de forma importante algo que pagaste, o si el servicio cierra, te avisaremos con al menos 30 días de anticipación y te devolveremos la parte proporcional de tu pase vigente.</p>
  </section>

  <section id="t-responsabilidad">
    <h3>11. Responsabilidad</h3>
    <p>En la medida que la ley lo permita, Jitaku no responde por daños indirectos derivados del uso del servicio, ni por interrupciones causadas por terceros o fuerza mayor. Nada de esto limita los derechos irrenunciables que te da la Ley N° 19.496.</p>
  </section>

  <section id="t-termino">
    <h3>12. Término</h3>
    <p>Puedes dejar de usar Jitaku y pedir que eliminemos tu cuenta en cualquier momento. Si eliminas tu cuenta durante la vigencia de un pase, el pase termina; si estás dentro del plazo de retracto, se aplica la sección 5.</p>
  </section>

  <section id="t-ley">
    <h3>13. Ley aplicable, reclamos y contacto</h3>
    <p>Estos términos se rigen por las leyes de Chile. Para cualquier consulta o reclamo, escríbenos a ${legalMail()}: buscaremos resolverlo rápido. Como consumidor también puedes acudir al Servicio Nacional del Consumidor (SERNAC) o al juzgado de policía local que corresponda.</p>
    <p>Si actualizamos estos términos, te avisaremos en la app. Los cambios no afectan las compras ya hechas.</p>
  </section>`;
}

function legalCookiesHtml() {
  return `
  <section id="c-resumen" class="legal-summary">
    <h3>En pocas palabras</h3>
    <ul>
      <li>Jitaku <strong>no usa cookies de publicidad ni de analítica</strong>, y no te rastrea en otros sitios.</li>
      <li>Usamos el almacenamiento de tu navegador solo para lo necesario: guardar tu progreso, tu sesión y tu plan, y funcionar sin conexión.</li>
      <li>Por eso no te mostramos un aviso de cookies.</li>
    </ul>
  </section>

  <section id="c-que">
    <h3>1. Qué son las cookies y el almacenamiento local</h3>
    <p>Las cookies y el almacenamiento local son pequeños datos que un sitio guarda en tu navegador para recordar algo entre visitas. Jitaku usa principalmente el almacenamiento local y la caché de la app. Estos datos no viajan en cada visita como las cookies tradicionales.</p>
  </section>

  <section id="c-lista">
    <h3>2. Qué guardamos en tu navegador</h3>
    <div class="legal-table-wrap"><table class="legal-table">
      <thead><tr><th scope="col">Nombre</th><th scope="col">Para qué sirve</th><th scope="col">Duración</th></tr></thead>
      <tbody>
        <tr><td><code>paes-m2-stats-v2</code>, <code>paes-lectora-stats-v2</code>, etc.</td><td>Tu progreso en cada prueba: historial, práctica en curso, nivel y preferencias</td><td>Hasta que borres los datos del sitio</td></tr>
        <tr><td><code>visaq-studios-m1-stats-v2</code></td><td>Tu progreso en M1 (nombre heredado de una versión anterior)</td><td>Hasta que borres los datos del sitio</td></tr>
        <tr><td><code>paes-active-exam</code></td><td>Recordar la última prueba que abriste</td><td>Hasta que borres los datos del sitio</td></tr>
        <tr><td><code>jitaku-access</code></td><td>Recordar tu plan (gratis o pase) para mostrarlo sin esperar</td><td>Se actualiza al iniciar o cerrar sesión</td></tr>
        <tr><td><code>sb-…-auth-token</code></td><td>Mantener tu sesión iniciada (Supabase)</td><td>Hasta que cierres sesión</td></tr>
        <tr><td>Caché <code>jitaku-v…</code></td><td>Guardar los archivos de la app para que cargue rápido y funcione sin conexión</td><td>Se reemplaza con cada versión</td></tr>
      </tbody>
    </table></div>
    <p>Todos son <strong>estrictamente necesarios</strong> para que Jitaku funcione como pediste. No se usan para publicidad ni se comparten con anunciantes.</p>
  </section>

  <section id="c-terceros">
    <h3>3. Servicios de terceros</h3>
    <p>Para dibujar las fórmulas y conectar tu cuenta, el sitio carga librerías desde cdnjs (Cloudflare) y jsDelivr. Jitaku no les pide instalar cookies. Como cualquier servidor web, pueden registrar datos técnicos, como tu dirección IP, según sus propias políticas. Los proveedores están detallados en la <a href="#/privacidad" data-route="">Política de privacidad</a>.</p>
    <p>Cuando se active el pago en línea, el proveedor de pagos podrá usar sus propias cookies en su página de pago, por ejemplo para prevenir fraudes.</p>
  </section>

  <section id="c-control">
    <h3>4. Cómo borrarlas o bloquearlas</h3>
    <p>Puedes borrar estos datos desde la configuración de tu navegador («Borrar datos de navegación» o «Datos de sitios web»). Ten en cuenta:</p>
    <ul>
      <li>si no tienes cuenta, <strong>perderás tu progreso</strong>. Antes puedes usar «Exportar progreso»;</li>
      <li>si tienes cuenta, tu progreso sigue guardado en la nube y vuelve al iniciar sesión.</li>
    </ul>
    <p>Si bloqueas el almacenamiento del sitio, Jitaku funcionará, pero no podrá recordar tu avance entre visitas.</p>
  </section>

  <section id="c-cambios">
    <h3>5. Cambios</h3>
    <p>Si en el futuro quisiéramos usar cookies de analítica u otras que no sean necesarias, <strong>te pediremos permiso antes</strong> y actualizaremos esta política.</p>
  </section>`;
}

function renderLegalView(doc) {
  focusedQuestionId = null;
  const key = LEGAL_DOCS[doc] ? doc : "privacidad";
  const meta = LEGAL_DOCS[key];
  const body = key === "terminos" ? legalTermsHtml() : key === "cookies" ? legalCookiesHtml() : legalPrivacyHtml();
  const tabs = Object.entries(LEGAL_DOCS).map(([k, d]) =>
    `<a class="tp-exam${k === key ? " is-current" : ""}" href="#/${k}" data-route=""${k === key ? ' aria-current="page"' : ""}>${d.short}</a>`).join("");
  mainContainer.innerHTML = `
    <article class="view legal-view">
      ${viewHeadHtml({
        back: "#/",
        backLabel: "Inicio",
        kicker: "Legal",
        title: meta.title,
        lede: `Última actualización: ${LEGAL.updated} · versión ${LEGAL.version}`,
        extra: `<nav class="tp-exams legal-tabs" aria-label="Documentos legales">${tabs}</nav>`
      })}
      <div class="legal-body">${body}</div>
      <p class="legal-contact">¿Dudas? Escríbenos a ${legalMail()}.</p>
    </article>`;
  // Enlaces internos de la página (índice): desplazamiento suave sin cambiar la dirección.
  mainContainer.onclick = e => {
    const a = e.target.closest('a[href^="#p-"],a[href^="#t-"],a[href^="#c-"]');
    if (!a) return;
    e.preventDefault();
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}
