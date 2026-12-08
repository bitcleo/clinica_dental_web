import {
  createContext,
  FormEvent,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { createPortal } from "react-dom"
import {
  createBrowserRouter,
  Link,
  Navigate,
  Outlet,
  useLocation,
  useSearchParams,
} from "react-router"
import dentalfortHero from "../imports/dentalfort-hero.png"
import aestheticSmile from "../imports/dentalfort-aesthetic-smile.png"
import dentalCheckup from "../imports/dentalfort-checkup.png"
import dentalClinicRoom from "../imports/dentalfort-clinic-room.png"
import dentalFamily from "../imports/dentalfort-family.png"
import dentalfortEntrance from "../imports/dentalfort-entrada.png"
import eldinaMateos from "../imports/eldina-mateos-clinica.png"
import marcosPaez from "../imports/marcos-paez-clinica.png"
import treatmentSmile from "../imports/dentalfort-treatment-smile.png"
import premiumSmile from "../imports/dentalfort-premium-smile.png"
import marcosProfile from "../imports/marcos-dentalfort-profile.png"
import eldinaProfile from "../imports/eldina-dentalfort-profile.png"
import reviewSmile from "../imports/dentalfort-review-smile.png"
import dentalfortLogo from "../imports/dentalfort-logo.png"

const DENTAL_IMAGES = {
  childCare:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Child_receives_dental_care_in_a_clinic_with_a_smiling_dentist.jpg/1920px-Child_receives_dental_care_in_a_clinic_with_a_smiling_dentist.jpg",
  childCheckup:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Child_receiving_dental_checkup_in_a_clinic.jpg/1920px-Child_receiving_dental_checkup_in_a_clinic.jpg",
  dentalLight:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Dental_clinic_keeps_JB_Charleston_-_Air_Base_smiling_140416-F-EV310-036.jpg/1920px-Dental_clinic_keeps_JB_Charleston_-_Air_Base_smiling_140416-F-EV310-036.jpg",
  dentalProcedure:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Dental_clinic_keeps_JB_Charleston_-_Air_Base_smiling_140416-F-EV310-088.jpg/1920px-Dental_clinic_keeps_JB_Charleston_-_Air_Base_smiling_140416-F-EV310-088.jpg",
  dentalCloseup:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Dental_clinic_keeps_JB_Charleston_-_Air_Base_smiling_140416-F-EV310-207.jpg/1920px-Dental_clinic_keeps_JB_Charleston_-_Air_Base_smiling_140416-F-EV310-207.jpg",
  digitalScan:
    "https://upload.wikimedia.org/wikipedia/commons/d/d6/Dentist_Calgary_Alberta_Canada_Beacon_Smiles_Dental.jpg",
  clinicPortrait:
    "https://upload.wikimedia.org/wikipedia/commons/6/6b/20190202_GCC_%40_Moss_Dental_Clinic_-_32122739647.jpg",
  activeTreatment:
    "https://upload.wikimedia.org/wikipedia/commons/5/56/20190202_GCC_%40_Moss_Dental_Clinic_-_32122739727.jpg",
  dentalMirror:
    "https://upload.wikimedia.org/wikipedia/commons/1/1f/20190202_GCC_%40_Moss_Dental_Clinic_-_32122739777.jpg",
  treatmentRoom:
    "https://upload.wikimedia.org/wikipedia/commons/f/f2/20190202_GCC_%40_Moss_Dental_Clinic_-_32122739857.jpg",
  patientConversation:
    "https://upload.wikimedia.org/wikipedia/commons/1/10/20190202_GCC_%40_Moss_Dental_Clinic_-_32122739907.jpg",
  dentalReview:
    "https://upload.wikimedia.org/wikipedia/commons/0/03/20190202_GCC_%40_Moss_Dental_Clinic_-_32122739937.jpg",
  familyDentistry:
    "https://upload.wikimedia.org/wikipedia/commons/2/20/20190202_GCC_%40_Moss_Dental_Clinic_-_32122740057.jpg",
  consultation:
    "https://upload.wikimedia.org/wikipedia/commons/2/2c/20190202_GCC_%40_Moss_Dental_Clinic_-_32122740277.jpg",
  smileReview:
    "https://upload.wikimedia.org/wikipedia/commons/5/54/20190202_GCC_%40_Moss_Dental_Clinic_-_32122740327.jpg",
  emptyDentalRoom:
    "https://upload.wikimedia.org/wikipedia/commons/4/4a/20190202_GCC_%40_Moss_Dental_Clinic_-_32122740377.jpg",
}

type Language = "es" | "ca" | "en"

const languageNames: Record<Language, string> = {
  es: "Español",
  ca: "Català",
  en: "English",
}

const translations: Record<Exclude<Language, "es">, Record<string, string>> = {
  ca: {
    Nosotras: "Nosaltres",
    Servicios: "Serveis",
    Pedidos: "Comandes",
    Contacto: "Contacte",
    "Pedir cita": "Demanar cita",
    "Centro de estética · Sabadell": "Centre d'estètica · Sabadell",
    "Cuidado real · Resultados visibles": "Cura real · Resultats visibles",
    "Tu momento empieza aquí": "El teu moment comença aquí",
    "Tu piel,": "La teva pell,",
    "en buenas manos.": "en bones mans.",
    "Estética avanzada": "Estètica avançada",
    "Tecnología y cuidado personalizado": "Tecnologia i cura personalitzada",
    "Descubrir tratamientos": "Descobrir tractaments",
    "Resultados que se sienten. Rituales que se disfrutan. Un espacio pensado para ti.":
      "Resultats que es senten. Rituals que es gaudeixen. Un espai pensat per a tu.",
    "Reserva tu cita": "Reserva la teva cita",
    "Nuestra esencia": "La nostra essència",
    "Belleza consciente": "Bellesa conscient",
    "Cuidarte no es un lujo.": "Cuidar-te no és un luxe.",
    "Es volver a": "És tornar a",
    ti: "tu",
    "En Nou Sol entendemos la estética como un cuidado que empieza escuchándote. Cada piel, cada cuerpo y cada momento necesitan una atención diferente.":
      "A Nou Sol entenem l'estètica com una cura que comença escoltant-te. Cada pell, cada cos i cada moment necessiten una atenció diferent.",
    "Combinamos experiencia, diagnóstico y productos seleccionados para crear rituales sencillos, efectivos y sin prisas, en Sabadell.":
      "Combinem experiència, diagnòstic i productes seleccionats per crear rituals senzills, efectius i sense presses, a Sabadell.",
    "Conoce Nou Sol": "Coneix Nou Sol",
    "Qué hacemos": "Què fem",
    "Tu piel habla.": "La teva pell parla.",
    escuchamos: "escoltem",
    "Ver todos los servicios": "Veure tots els serveis",
    "Estética facial": "Estètica facial",
    "Cuidado corporal": "Cura corporal",
    "Mirada y belleza": "Mirada i bellesa",
    "Diagnóstico y tratamientos personalizados para devolver equilibrio, luz y confort a tu piel.":
      "Diagnòstic i tractaments personalitzats per retornar equilibri, llum i confort a la teva pell.",
    "Protocolos manuales y momentos de bienestar adaptados a lo que tu cuerpo necesita.":
      "Protocols manuals i moments de benestar adaptats al que el teu cos necessita.",
    "Gestos precisos para realzar tu expresión con un resultado natural y cuidado.":
      "Gestos precisos per realçar la teva expressió amb un resultat natural i cuidat.",
    "Sesiones de bronceado en cabina con tecnología ISOItalia® y atención personalizada.":
      "Sessions de bronzejat en cabina amb tecnologia ISOItalia® i atenció personalitzada.",
    "Tecnología aplicada a protocolos faciales y corporales adaptados a tus objetivos.":
      "Tecnologia aplicada a protocols facials i corporals adaptats als teus objectius.",
    "Depilación láser con valoración previa y un protocolo ajustado a cada persona.":
      "Depilació làser amb valoració prèvia i un protocol ajustat a cada persona.",
    "Tecnología estética corporal integrada en planes personalizados y con seguimiento.":
      "Tecnologia estètica corporal integrada en plans personalitzats i amb seguiment.",
    "Protocolo de estética avanzada definido según tus necesidades y objetivos.":
      "Protocol d'estètica avançada definit segons les teves necessitats i objectius.",
    "Belleza con criterio": "Bellesa amb criteri",
    "No buscamos cambiarte.": "No busquem canviar-te.",
    "Queremos que te veas": "Volem que et vegis",
    "más tú.": "més tu.",
    "Diagnóstico, manos expertas y una selección honesta de tratamientos. Sin excesos, sin prisas y con toda la atención puesta en ti.":
      "Diagnòstic, mans expertes i una selecció honesta de tractaments. Sense excessos, sense presses i amb tota l'atenció posada en tu.",
    "Nuestra filosofía": "La nostra filosofia",
    "Nuestra forma de hacer": "La nostra manera de fer",
    "Menos promesas.": "Menys promeses.",
    "Más escucha, más criterio": "Més escolta, més criteri",
    "y más": "i més",
    cuidado: "cura",
    "¿Empezamos?": "Comencem?",
    "Reserva tu momento": "Reserva el teu moment",
    "Quiénes somos": "Qui som",
    "Cuidado que": "Cura que",
    "se nota.": "es nota.",
    "Nuestros valores": "Els nostres valors",
    Escucha: "Escolta",
    Criterio: "Criteri",
    Cercanía: "Proximitat",
    Constancia: "Constància",
    "Antes de recomendar, preguntamos. Antes de tratar, entendemos.":
      "Abans de recomanar, preguntem. Abans de tractar, entenem.",
    "Elegimos lo que tu piel necesita, no lo que está de moda.":
      "Triem el que la teva pell necessita, no el que està de moda.",
    "Un trato humano, claro y sin prisas en cada visita.":
      "Un tracte humà, clar i sense presses a cada visita.",
    "Los mejores resultados nacen de cuidar bien, cada día.":
      "Els millors resultats neixen de cuidar bé, cada dia.",
    Tratamientos: "Tractaments",
    "Elige cómo quieres": "Tria com et vols",
    "cuidarte hoy.": "cuidar avui.",
    "Reservar este servicio": "Reservar aquest servei",
    "Tratamientos con": "Tractaments amb",
    "propósito.": "propòsit.",
    "¿No sabes qué elegir?": "No saps què triar?",
    "Te ayudamos a encontrar el cuidado que mejor encaja contigo.":
      "T'ajudem a trobar la cura que encaixa millor amb tu.",
    Selección: "Selecció",
    "El cuidado continúa": "La cura continua",
    "en casa.": "a casa.",
    "Encarga tus productos habituales, pide una recomendación o prepara un regalo especial. Confirmaremos disponibilidad y recogida.":
      "Encarrega els teus productes habituals, demana una recomanació o prepara un regal especial. Confirmarem disponibilitat i recollida.",
    Solicitar: "Sol·licitar",
    Ritual: "Ritual",
    Regalo: "Regal",
    "Rutina facial personalizada": "Rutina facial personalitzada",
    "Tarjeta regalo Nou Sol": "Targeta regal Nou Sol",
    "Producto recomendado": "Producte recomanat",
    "Una selección pensada según tu tipo de piel y tus objetivos.":
      "Una selecció pensada segons el teu tipus de pell i els teus objectius.",
    "Regala tiempo, cuidado y una experiencia elegida a medida.":
      "Regala temps, cura i una experiència triada a mida.",
    "Cuéntanos qué necesita tu piel y te ayudamos a elegir.":
      "Explica'ns què necessita la teva pell i t'ajudem a triar.",
    "Tu ritual,": "El teu ritual,",
    "también en casa.": "també a casa.",
    "¿Buscas algo concreto?": "Busques alguna cosa concreta?",
    "Escríbenos y prepararemos una recomendación para ti.":
      "Escriu-nos i prepararem una recomanació per a tu.",
    "Hablar con Nou Sol": "Parlar amb Nou Sol",
    "Hablemos de": "Parlem de",
    "Dinos qué necesitas y contactaremos contigo para confirmar tu cita o pedido.":
      "Digues-nos què necessites i contactarem amb tu per confirmar la cita o comanda.",
    Visítanos: "Visita'ns",
    Teléfono: "Telèfon",
    Móvil: "Mòbil",
    "Quiero una cita": "Vull una cita",
    "Quiero hacer un pedido": "Vull fer una comanda",
    "Nombre y apellidos": "Nom i cognoms",
    "Escribe tu nombre": "Escriu el teu nom",
    Servicio: "Servei",
    "¿Qué quieres pedir?": "Què vols demanar?",
    "Selecciona una opción": "Selecciona una opció",
    "Cuéntanos un poco más": "Explica'ns una mica més",
    "Disponibilidad, dudas o preferencias":
      "Disponibilitat, dubtes o preferències",
    "Producto, cantidad o consulta": "Producte, quantitat o consulta",
    "Acepto que me contacten para gestionar mi solicitud.":
      "Accepto que em contactin per gestionar la meva sol·licitud.",
    "Enviar solicitud": "Enviar sol·licitud",
    "Solicitud recibida": "Sol·licitud rebuda",
    "Gracias por escribirnos.": "Gràcies per escriure’ns.",
    "Te responderemos personalmente para confirmar todos los detalles.":
      "Et respondrem personalment per confirmar tots els detalls.",
    "Enviar otra solicitud": "Enviar una altra sol·licitud",
  },
  en: {
    Nosotras: "About us",
    Servicios: "Services",
    Pedidos: "Orders",
    Contacto: "Contact",
    "Pedir cita": "Book now",
    "Centro de estética · Sabadell": "Beauty centre · Sabadell",
    "Cuidado real · Resultados visibles": "Real care · Visible results",
    "Tu momento empieza aquí": "Your moment starts here",
    "Tu piel,": "Your skin,",
    "en buenas manos.": "in good hands.",
    "Estética avanzada": "Advanced aesthetics",
    "Tecnología y cuidado personalizado": "Technology and personalised care",
    "Descubrir tratamientos": "Discover treatments",
    "Resultados que se sienten. Rituales que se disfrutan. Un espacio pensado para ti.":
      "Results you can feel. Rituals you can enjoy. A space designed for you.",
    "Reserva tu cita": "Book your appointment",
    "Nuestra esencia": "Our essence",
    "Belleza consciente": "Conscious beauty",
    "Cuidarte no es un lujo.": "Self-care is not a luxury.",
    "Es volver a": "It is coming back to",
    ti: "you",
    "En Nou Sol entendemos la estética como un cuidado que empieza escuchándote. Cada piel, cada cuerpo y cada momento necesitan una atención diferente.":
      "At Nou Sol, beauty care starts with listening to you. Every skin, body and moment deserves a different approach.",
    "Combinamos experiencia, diagnóstico y productos seleccionados para crear rituales sencillos, efectivos y sin prisas, en Sabadell.":
      "We combine experience, diagnosis and selected products to create simple, effective and unrushed rituals in Sabadell.",
    "Conoce Nou Sol": "Discover Nou Sol",
    "Qué hacemos": "What we do",
    "Tu piel habla.": "Your skin speaks.",
    escuchamos: "we listen",
    "Ver todos los servicios": "View all services",
    "Estética facial": "Facial aesthetics",
    "Cuidado corporal": "Body care",
    "Mirada y belleza": "Eyes and beauty",
    "Diagnóstico y tratamientos personalizados para devolver equilibrio, luz y confort a tu piel.":
      "Personalised diagnosis and treatments to restore balance, radiance and comfort to your skin.",
    "Protocolos manuales y momentos de bienestar adaptados a lo que tu cuerpo necesita.":
      "Hands-on protocols and wellbeing moments tailored to what your body needs.",
    "Gestos precisos para realzar tu expresión con un resultado natural y cuidado.":
      "Precise treatments that enhance your expression with a natural, polished result.",
    "Sesiones de bronceado en cabina con tecnología ISOItalia® y atención personalizada.":
      "Tanning sessions with ISOItalia® technology and personalised attention.",
    "Tecnología aplicada a protocolos faciales y corporales adaptados a tus objetivos.":
      "Technology applied to facial and body protocols tailored to your goals.",
    "Depilación láser con valoración previa y un protocolo ajustado a cada persona.":
      "Laser hair removal with a prior assessment and a protocol tailored to each person.",
    "Tecnología estética corporal integrada en planes personalizados y con seguimiento.":
      "Body aesthetic technology integrated into personalised plans with follow-up.",
    "Protocolo de estética avanzada definido según tus necesidades y objetivos.":
      "An advanced aesthetics protocol defined around your needs and goals.",
    "Belleza con criterio": "Beauty with purpose",
    "No buscamos cambiarte.": "We are not here to change you.",
    "Queremos que te veas": "We want you to look",
    "más tú.": "more like you.",
    "Diagnóstico, manos expertas y una selección honesta de tratamientos. Sin excesos, sin prisas y con toda la atención puesta en ti.":
      "Diagnosis, expert hands and an honest treatment selection. No excess, no rush and all our attention on you.",
    "Nuestra filosofía": "Our philosophy",
    "Nuestra forma de hacer": "Our approach",
    "Menos promesas.": "Fewer promises.",
    "Más escucha, más criterio": "More listening, more expertise",
    "y más": "and more",
    cuidado: "care",
    "¿Empezamos?": "Shall we begin?",
    "Reserva tu momento": "Book your moment",
    "Quiénes somos": "Who we are",
    "Cuidado que": "Care you can",
    "se nota.": "feel.",
    "Nuestros valores": "Our values",
    Escucha: "Listening",
    Criterio: "Expertise",
    Cercanía: "Warmth",
    Constancia: "Consistency",
    "Antes de recomendar, preguntamos. Antes de tratar, entendemos.":
      "Before recommending, we ask. Before treating, we understand.",
    "Elegimos lo que tu piel necesita, no lo que está de moda.":
      "We choose what your skin needs, not what is trending.",
    "Un trato humano, claro y sin prisas en cada visita.":
      "Human, clear and unrushed care at every visit.",
    "Los mejores resultados nacen de cuidar bien, cada día.":
      "The best results come from caring well, every day.",
    Tratamientos: "Treatments",
    "Elige cómo quieres": "Choose how you want to",
    "cuidarte hoy.": "care for yourself today.",
    "Reservar este servicio": "Book this service",
    "Tratamientos con": "Treatments with",
    "propósito.": "purpose.",
    "¿No sabes qué elegir?": "Not sure what to choose?",
    "Te ayudamos a encontrar el cuidado que mejor encaja contigo.":
      "We will help you find the care that suits you best.",
    Selección: "Selection",
    "El cuidado continúa": "Care continues",
    "en casa.": "at home.",
    "Encarga tus productos habituales, pide una recomendación o prepara un regalo especial. Confirmaremos disponibilidad y recogida.":
      "Order your usual products, ask for a recommendation or prepare a special gift. We will confirm availability and collection.",
    Solicitar: "Request",
    Ritual: "Ritual",
    Regalo: "Gift",
    "Rutina facial personalizada": "Personalised facial routine",
    "Tarjeta regalo Nou Sol": "Nou Sol gift card",
    "Producto recomendado": "Recommended product",
    "Una selección pensada según tu tipo de piel y tus objetivos.":
      "A selection designed around your skin type and goals.",
    "Regala tiempo, cuidado y una experiencia elegida a medida.":
      "Give time, care and a made-to-measure experience.",
    "Cuéntanos qué necesita tu piel y te ayudamos a elegir.":
      "Tell us what your skin needs and we will help you choose.",
    "Tu ritual,": "Your ritual,",
    "también en casa.": "also at home.",
    "¿Buscas algo concreto?": "Looking for something specific?",
    "Escríbenos y prepararemos una recomendación para ti.":
      "Write to us and we will prepare a recommendation for you.",
    "Hablar con Nou Sol": "Talk to Nou Sol",
    "Hablemos de": "Let's talk about",
    "Dinos qué necesitas y contactaremos contigo para confirmar tu cita o pedido.":
      "Tell us what you need and we will contact you to confirm your appointment or order.",
    Visítanos: "Visit us",
    Teléfono: "Telephone",
    Móvil: "Mobile",
    "Quiero una cita": "I want an appointment",
    "Quiero hacer un pedido": "I want to place an order",
    "Nombre y apellidos": "Full name",
    "Escribe tu nombre": "Enter your name",
    Servicio: "Service",
    "¿Qué quieres pedir?": "What would you like to order?",
    "Selecciona una opción": "Select an option",
    "Cuéntanos un poco más": "Tell us a little more",
    "Disponibilidad, dudas o preferencias":
      "Availability, questions or preferences",
    "Producto, cantidad o consulta": "Product, quantity or question",
    "Acepto que me contacten para gestionar mi solicitud.":
      "I agree to be contacted to manage my request.",
    "Enviar solicitud": "Send request",
    "Solicitud recibida": "Request received",
    "Gracias por escribirnos.": "Thank you for writing to us.",
    "Te responderemos personalmente para confirmar todos los detalles.":
      "We will reply personally to confirm all the details.",
    "Enviar otra solicitud": "Send another request",
  },
}

const dentalTranslations: Record<Exclude<Language, "es">, Record<string, string>> =
  {
    ca: {
      Clínica: "Clínica",
      Reseñas: "Ressenyes",
      "Tu visita": "La teva visita",
      "Clínica dental · Sabadell": "Clínica dental · Sabadell",
      "Precisión clínica · Trato humano": "Precisió clínica · Tracte humà",
      "Tu sonrisa empieza aquí": "El teu somriure comença aquí",
      "Tu sonrisa,": "El teu somriure,",
      "para toda la vida.": "per a tota la vida.",
      "Odontología de confianza": "Odontologia de confiança",
      "Tecnología, precisión y un plan pensado para ti":
        "Tecnologia, precisió i un pla pensat per a tu",
      "Diagnósticos claros. Tratamientos precisos. Un equipo que te escucha de verdad.":
        "Diagnòstics clars. Tractaments precisos. Un equip que t'escolta de debò.",
      "Odontología consciente": "Odontologia conscient",
      "Cuidar tu sonrisa es": "Cuidar el teu somriure és",
      "cuidar de": "cuidar de",
      "En Dentalfort entendemos la odontología como una relación de confianza. Primero te escuchamos, después estudiamos tu caso y solo entonces te proponemos un plan.":
        "A Dentalfort entenem l'odontologia com una relació de confiança. Primer t'escoltem, després estudiem el teu cas i només llavors et proposem un pla.",
      "Combinamos experiencia, diagnóstico digital y tratamientos conservadores para cuidar tu salud oral con rigor, cercanía y sin prisas.":
        "Combinem experiència, diagnòstic digital i tractaments conservadors per cuidar la teva salut oral amb rigor, proximitat i sense presses.",
      "Conoce Dentalfort": "Coneix Dentalfort",
      "Cada sonrisa es única.": "Cada somriure és únic.",
      Nosotros: "Nosaltres",
      "la cuidamos": "el cuidem",
      "Menos incertidumbre.": "Menys incertesa.",
      "Más información, más precisión": "Més informació, més precisió",
      confianza: "confiança",
      "Salud con criterio": "Salut amb criteri",
      "No tratamos dientes.": "No tractem dents.",
      "Cuidamos personas": "Cuidem persones",
      "como tú.": "com tu.",
      "Un buen tratamiento empieza con un diagnóstico riguroso y una conversación honesta. Te explicamos alternativas, tiempos y costes para que decidas con tranquilidad.":
        "Un bon tractament comença amb un diagnòstic rigorós i una conversa honesta. T’expliquem alternatives, temps i costos perquè decideixis amb tranquil·litat.",
      "Da el primer paso": "Fes el primer pas",
      "La clínica": "La clínica",
      "DentalFort,": "DentalFort,",
      "tu clínica familiar.": "la teva clínica familiar.",
      "Experiencia clínica,": "Experiència clínica,",
      "trato cercano.": "tracte proper.",
      Diagnóstico: "Diagnòstic",
      "Miramos más allá de lo evidente para entender el origen y tratar con precisión.":
        "Mirem més enllà del que és evident per entendre l'origen i tractar amb precisió.",
      Honestidad: "Honestedat",
      "Te recomendamos únicamente lo que necesitas y te explicamos siempre el porqué.":
        "Et recomanem únicament el que necessites i sempre t’expliquem el perquè.",
      "Queremos que entiendas el proceso y te sientas acompañado en cada visita.":
        "Volem que entenguis el procés i et sentis acompanyat en cada visita.",
      Excelencia: "Excel·lència",
      "Formación continua y tecnología avanzada al servicio de resultados duraderos.":
        "Formació contínua i tecnologia avançada al servei de resultats duradors.",
      Especialidades: "Especialitats",
      "Todo lo que tu sonrisa": "Tot el que el teu somriure",
      "necesita.": "necessita.",
      "Precisión con": "Precisió amb",
      "¿No sabes qué necesitas?": "No saps què necessites?",
      "Una primera visita nos ayudará a darte respuestas claras.":
        "Una primera visita ens ajudarà a donar-te respostes clares.",
      "Tu primera visita,": "La teva primera visita,",
      "sin incertidumbre.": "sense incertesa.",
      "Queremos que cuidar tu salud dental sea sencillo desde el primer contacto. Te explicamos el proceso, las opciones y las facilidades disponibles.":
        "Volem que cuidar la teva salut dental sigui senzill des del primer contacte. T’expliquem el procés, les opcions i les facilitats disponibles.",
      "Atendemos odontología general, estética dental, ortodoncia con brackets, implantes, prótesis, endodoncia, odontopediatría y cirugía maxilofacial.":
        "Atenem odontologia general, estètica dental, ortodòncia amb brackets, implants, pròtesis, endodòncia, odontopediatria i cirurgia maxil·lofacial.",
      "Ver todos los tratamientos": "Veure tots els tractaments",
      "Líderes en urgencias dentales": "Líders en urgències dentals",
      "Una atención rápida y cercana cuando más importa":
        "Una atenció ràpida i propera quan més importa",
      "Nuestro servicio de urgencias está disponible hasta las 23 h llamando al 937 160 912. La confianza de nuestros pacientes nos avala.":
        "El nostre servei d’urgències està disponible fins a les 23 h trucant al 937 160 912. La confiança dels nostres pacients ens avala.",
      "reseñas en Google": "ressenyes a Google",
      "Ver reseñas": "Veure ressenyes",
      "Llamar por una urgencia": "Trucar per una urgència",
      "Resumen de reseñas de Google": "Resum de ressenyes de Google",
      "Temas más mencionados": "Temes més mencionats",
      precio: "preu",
      domingo: "diumenge",
      "muela del juicio": "queixal del seny",
      sábado: "dissabte",
      "Muy buen profesional. La extracción fue rápida, el trato excelente y todo con mucha profesionalidad. Después de meses con dolor, ahora me siento muy bien. Totalmente recomendable.":
        "Molt bon professional. L’extracció va ser ràpida, el tracte excel·lent i tot amb molta professionalitat. Després de mesos amb dolor, ara em trobo molt bé. Totalment recomanable.",
      "Hace 7 meses": "Fa 7 mesos",
      "Más información": "Més informació",
      "Cuidarte,": "Cuidar-te,",
      "sin complicaciones.": "sense complicacions.",
      "¿Tienes alguna duda?": "Tens algun dubte?",
      "Cuéntanos tu caso y te orientaremos personalmente.":
        "Explica’ns el teu cas i t’orientarem personalment.",
      "Hablar con Dentalfort": "Parlar amb Dentalfort",
      "Tu sonrisa empieza en": "El teu somriure comença a",
      "Dinos qué necesitas y contactaremos contigo para resolver tus dudas o confirmar tu cita.":
        "Digues-nos què necessites i contactarem amb tu per resoldre els teus dubtes o confirmar la teva cita.",
      "Quiero información": "Vull informació",
      Tratamiento: "Tractament",
      "¿Sobre qué necesitas información?": "Sobre què necessites informació?",
      "Tratamiento, financiación o consulta":
        "Tractament, finançament o consulta",
      "Hablemos de tu": "Parlem del teu",
      "sonrisa.": "somriure.",
      "Odontología general": "Odontologia general",
      "Estética dental": "Estètica dental",
      Implantología: "Implantologia",
      Periodoncia: "Periodòncia",
      Endodoncia: "Endodòncia",
      Odontopediatría: "Odontopediatria",
      "Cirugía oral": "Cirurgia oral",
      "Primera visita": "Primera visita",
      "Financiación flexible": "Finançament flexible",
      "Urgencias dentales": "Urgències dentals",
      Facilidades: "Facilitats",
      Atención: "Atenció",
      "Prevención, diagnóstico y cuidado integral para mantener tu boca sana en cada etapa.":
        "Prevenció, diagnòstic i cura integral per mantenir la boca sana en cada etapa.",
      "Revisión y diagnóstico": "Revisió i diagnòstic",
      "Higiene dental": "Higiene dental",
      "Tratamiento de caries": "Tractament de càries",
      "Salud de las encías": "Salut de les genives",
      "Diseñamos sonrisas armónicas y naturales respetando siempre tus rasgos y tu identidad.":
        "Dissenyem somriures harmònics i naturals respectant sempre els teus trets i la teva identitat.",
      "Blanqueamiento dental": "Blanquejament dental",
      Carillas: "Carilles",
      "Diseño de sonrisa": "Disseny de somriure",
      "Reconstrucciones estéticas": "Reconstruccions estètiques",
      "Recupera función, estabilidad y confianza con soluciones precisas y duraderas.":
        "Recupera funció, estabilitat i confiança amb solucions precises i duradores.",
      "Implantes dentales": "Implants dentals",
      "Carga inmediata": "Càrrega immediata",
      "Regeneración ósea": "Regeneració òssia",
      "Prótesis sobre implantes": "Pròtesis sobre implants",
      "Cuidamos las encías y los tejidos que sostienen tus dientes para proteger tu sonrisa.":
        "Cuidem les genives i els teixits que sostenen les dents per protegir el teu somriure.",
      "Diagnóstico periodontal": "Diagnòstic periodontal",
      "Limpieza profunda": "Neteja profunda",
      "Mantenimiento de encías": "Manteniment de genives",
      "Cirugía periodontal": "Cirurgia periodontal",
      "Tratamos el dolor y conservamos tu diente natural con técnicas de máxima precisión.":
        "Tractem el dolor i conservem la dent natural amb tècniques de màxima precisió.",
      "Diagnóstico avanzado": "Diagnòstic avançat",
      "Endodoncia rotatoria": "Endodòncia rotatòria",
      Retratamientos: "Retractaments",
      "Reconstrucción dental": "Reconstrucció dental",
      "Visitas positivas y cercanas para que los más pequeños crezcan con una boca sana.":
        "Visites positives i properes perquè els més petits creixin amb una boca sana.",
      "Primera visita infantil": "Primera visita infantil",
      "Prevención de caries": "Prevenció de càries",
      "Ortodoncia temprana": "Ortodòncia primerenca",
      "Educación dental": "Educació dental",
      "Intervenciones seguras y mínimamente invasivas, con acompañamiento antes y después.":
        "Intervencions segures i mínimament invasives, amb acompanyament abans i després.",
      Extracciones: "Extraccions",
      "Muelas del juicio": "Queixals del seny",
      "Cirugía guiada": "Cirurgia guiada",
      "Control postoperatorio": "Control postoperatori",
      "Te escuchamos, realizamos un estudio completo y explicamos cada opción con claridad.":
        "T'escoltem, fem un estudi complet i expliquem cada opció amb claredat.",
      "Planes de pago adaptados para que puedas cuidar tu sonrisa sin aplazarla.":
        "Plans de pagament adaptats perquè puguis cuidar el teu somriure sense ajornar-ho.",
      "Si tienes dolor o una urgencia, llámanos y buscaremos atenderte cuanto antes.":
        "Si tens dolor o una urgència, truca'ns i mirarem d'atendre't al més aviat possible.",
      "Dentista de urgencias hasta las 23 h. Llama al 937 160 912 para activar el servicio.":
        "Dentista d’urgències fins a les 23 h. Truca al 937 160 912 per activar el servei.",
      "Ortodoncia con brackets": "Ortodòncia amb brackets",
      "Corregimos la posición dental con brackets metálicos y un seguimiento cercano en cada fase.":
        "Corregim la posició dental amb brackets metàl·lics i un seguiment proper en cada fase.",
      "Brackets metálicos": "Brackets metàl·lics",
      "Estudio de ortodoncia": "Estudi d’ortodòncia",
      "Urgencias de ortodoncia": "Urgències d’ortodòncia",
      "Férulas según condiciones": "Fèrules segons condicions",
      "Prótesis dental": "Pròtesi dental",
      "Recuperamos comodidad, función y estética con soluciones protésicas adaptadas a ti.":
        "Recuperem comoditat, funció i estètica amb solucions protètiques adaptades a tu.",
      "Prótesis fija": "Pròtesi fixa",
      "Prótesis removible": "Pròtesi removible",
      "Coronas dentales": "Corones dentals",
      "Rehabilitación oral": "Rehabilitació oral",
      "Cirugía maxilofacial": "Cirurgia maxil·lofacial",
      "Abordamos casos quirúrgicos con planificación rigurosa y acompañamiento antes y después.":
        "Abordem casos quirúrgics amb planificació rigorosa i acompanyament abans i després.",
      "Urgencias y ortodoncia": "Urgències i ortodòncia",
      "Por qué DentalFort": "Per què DentalFort",
      "Clínica familiar": "Clínica familiar",
      "Adultos y niños": "Adults i infants",
      "Atención cuando más importa": "Atenció quan més importa",
      "Tratamientos en cuotas": "Tractaments a terminis",
      "Horario partido": "Horari partit",
      "Dirección clínica": "Direcció clínica",
      "Experiencia, cercanía": "Experiència, proximitat",
      "y vocación.": "i vocació.",
      "Marco y Eldina Mateo dirigen DentalFort con una idea sencilla: escuchar primero, explicar con claridad y tratar a cada paciente como único.":
        "Marco i Eldina Mateo dirigeixen DentalFort amb una idea senzilla: escoltar primer, explicar amb claredat i tractar cada pacient com a únic.",
      "Profesional del equipo de DentalFort":
        "Professional de l’equip de DentalFort",
      "Dirección clínica · Odontología integral":
        "Direcció clínica · Odontologia integral",
      "Dirección clínica · Atención al paciente":
        "Direcció clínica · Atenció al pacient",
      "Equipo DentalFort": "Equip DentalFort",
      "Eldina Mateos y Marco forman un equipo con amplia experiencia y una idea sencilla: escuchar, explicar con claridad y acompañar a cada paciente de forma cercana.":
        "Eldina Mateos i Marco formen un equip amb una àmplia experiència i una idea senzilla: escoltar, explicar amb claredat i acompanyar cada pacient de manera propera.",
      "Equipo DentalFort · Amplia experiencia":
        "Equip DentalFort · Àmplia experiència",
      "Equipo DentalFort · Atención cercana":
        "Equip DentalFort · Atenció propera",
      Horario: "Horari",
      "Ubicación de DentalFort": "Ubicació de DentalFort",
      "En el corazón de Sabadell": "Al cor de Sabadell",
      "Estamos cerca.": "Som a prop.",
      "Cuando nos necesites.": "Quan ens necessitis.",
      "A solo 20 km de Barcelona, nuestra clínica está preparada para recibir a toda la familia y atender también situaciones urgentes.":
        "A només 20 km de Barcelona, la nostra clínica està preparada per rebre tota la família i atendre també situacions urgents.",
      Dirección: "Adreça",
      Llámanos: "Truca’ns",
      "Urgencias hasta las 23 h": "Urgències fins a les 23 h",
      "Dentista hasta las 23 h": "Dentista fins a les 23 h",
      "Conoce nuestra clínica": "Coneix la nostra clínica",
      "Bienvenido a DentalFort": "Benvingut a DentalFort",
      "Una clínica familiar": "Una clínica familiar",
      "Comunicación, confianza": "Comunicació, confiança",
      "y resultados reales.": "i resultats reals.",
      "DentalFort es una clínica dental familiar orientada a resolver las principales necesidades bucodentales de adultos y niños. Escuchamos para entender qué necesitas y plantear soluciones realistas, claras y personalizadas.":
        "DentalFort és una clínica dental familiar orientada a resoldre les principals necessitats bucodentals d’adults i infants. Escoltem per entendre què necessites i plantejar solucions realistes, clares i personalitzades.",
      "La participación del paciente es esencial: la tecnología y los materiales importan, pero la confianza, la prevención y el cuidado diario son parte del resultado.":
        "La participació del pacient és essencial: la tecnologia i els materials importen, però la confiança, la prevenció i la cura diària són part del resultat.",
      "Tu confianza es nuestra motivación.":
        "La teva confiança és la nostra motivació.",
      "Experiencia que": "Experiència que",
      "Director de DentalFort": "Director de DentalFort",
      "Licenciado en Medicina y Odontología por la Universidad Nacional de Córdoba, homologado por la Facultad de Santiago de Compostela y con más de 20 años de experiencia profesional.":
        "Llicenciat en Medicina i Odontologia per la Universitat Nacional de Córdoba, homologat per la Facultat de Santiago de Compostel·la i amb més de 20 anys d’experiència professional.",
      "Cirugía bucal y maxilofacial": "Cirurgia bucal i maxil·lofacial",
      "Odontología integral": "Odontologia integral",
      "Universidad Nacional de Córdoba · Medicina y Odontología":
        "Universitat Nacional de Córdoba · Medicina i Odontologia",
      "Agregado al servicio de cirugía bucal de la Facultad de Odontología":
        "Agregat al servei de cirurgia bucal de la Facultat d’Odontologia",
      "Cirugía maxilofacial · Hospital Misericordia de Córdoba":
        "Cirurgia maxil·lofacial · Hospital Misericordia de Córdoba",
      "Emergencias médicas y urgencias · Zamora":
        "Emergències mèdiques i urgències · Zamora",
      Equipo: "Equip",
      "Atención y acompañamiento": "Atenció i acompanyament",
      "Parte esencial de DentalFort, combina experiencia, cercanía y una atención personal para que cada paciente se sienta escuchado y acompañado durante su tratamiento.":
        "Part essencial de DentalFort, combina experiència, proximitat i una atenció personal perquè cada pacient se senti escoltat i acompanyat durant el tractament.",
      "Profesionalidad · Cercanía · Confianza":
        "Professionalitat · Proximitat · Confiança",
      "Dentista de urgencias": "Dentista d’urgències",
      "Cuando no puede esperar,": "Quan no pot esperar,",
      "estamos contigo.": "som amb tu.",
      "Disponemos de dentista de urgencias hasta las 23 h. Llama al 937 160 912 para activar el servicio y te atenderemos con la mayor brevedad posible.":
        "Disposem de dentista d’urgències fins a les 23 h. Truca al 937 160 912 per activar el servei i t’atendrem al més aviat possible.",
      "Activar urgencia": "Activar urgència",
      "Ortodoncia DentalFort": "Ortodòncia DentalFort",
      "Más de 30 años de experiencia.": "Més de 30 anys d’experiència.",
      "Urgencias de ortodoncia, consulta condiciones.":
        "Urgències d’ortodòncia, consulta’n les condicions.",
      "Garantía de tiempo y férulas, según condiciones.":
        "Garantia de temps i fèrules, segons condicions.",
      "Tratamiento con brackets y pagos fraccionados.":
        "Tractament amb brackets i pagaments fraccionats.",
      "Consultar ortodoncia": "Consultar ortodòncia",
    },
    en: {
      Clínica: "Clinic",
      Reseñas: "Reviews",
      "Tu visita": "Your visit",
      "Clínica dental · Sabadell": "Dental clinic · Sabadell",
      "Precisión clínica · Trato humano": "Clinical precision · Human care",
      "Tu sonrisa empieza aquí": "Your smile starts here",
      "Tu sonrisa,": "Your smile,",
      "para toda la vida.": "for life.",
      "Odontología de confianza": "Dentistry you can trust",
      "Tecnología, precisión y un plan pensado para ti":
        "Technology, precision and a plan made for you",
      "Diagnósticos claros. Tratamientos precisos. Un equipo que te escucha de verdad.":
        "Clear diagnoses. Precise treatments. A team that truly listens.",
      "Odontología consciente": "Thoughtful dentistry",
      "Cuidar tu sonrisa es": "Caring for your smile means",
      "cuidar de": "caring for",
      "En Dentalfort entendemos la odontología como una relación de confianza. Primero te escuchamos, después estudiamos tu caso y solo entonces te proponemos un plan.":
        "At Dentalfort, dentistry is a relationship built on trust. We listen first, study your case and only then propose a plan.",
      "Combinamos experiencia, diagnóstico digital y tratamientos conservadores para cuidar tu salud oral con rigor, cercanía y sin prisas.":
        "We combine experience, digital diagnosis and conservative treatments to care for your oral health with rigour, warmth and no rush.",
      "Conoce Dentalfort": "Discover Dentalfort",
      "Cada sonrisa es única.": "Every smile is unique.",
      Nosotros: "We",
      "la cuidamos": "care for it",
      "Menos incertidumbre.": "Less uncertainty.",
      "Más información, más precisión": "More information, more precision",
      confianza: "trust",
      "Salud con criterio": "Care with purpose",
      "No tratamos dientes.": "We do not treat teeth.",
      "Cuidamos personas": "We care for people",
      "como tú.": "like you.",
      "Un buen tratamiento empieza con un diagnóstico riguroso y una conversación honesta. Te explicamos alternativas, tiempos y costes para que decidas con tranquilidad.":
        "Good treatment starts with a rigorous diagnosis and an honest conversation. We explain options, timing and costs so you can decide with confidence.",
      "Da el primer paso": "Take the first step",
      "La clínica": "The clinic",
      "DentalFort,": "DentalFort,",
      "tu clínica familiar.": "your family dental clinic.",
      "Experiencia clínica,": "Clinical experience,",
      "trato cercano.": "personal care.",
      Diagnóstico: "Diagnosis",
      "Miramos más allá de lo evidente para entender el origen y tratar con precisión.":
        "We look beyond the obvious to understand the cause and treat with precision.",
      Honestidad: "Honesty",
      "Te recomendamos únicamente lo que necesitas y te explicamos siempre el porqué.":
        "We only recommend what you need and always explain why.",
      "Queremos que entiendas el proceso y te sientas acompañado en cada visita.":
        "We want you to understand the process and feel supported at every visit.",
      Excelencia: "Excellence",
      "Formación continua y tecnología avanzada al servicio de resultados duraderos.":
        "Continuous training and advanced technology in service of lasting results.",
      Especialidades: "Specialities",
      "Todo lo que tu sonrisa": "Everything your smile",
      "necesita.": "needs.",
      "Precisión con": "Precision with",
      "¿No sabes qué necesitas?": "Not sure what you need?",
      "Una primera visita nos ayudará a darte respuestas claras.":
        "A first visit will help us give you clear answers.",
      "Tu primera visita,": "Your first visit,",
      "sin incertidumbre.": "with no uncertainty.",
      "Queremos que cuidar tu salud dental sea sencillo desde el primer contacto. Te explicamos el proceso, las opciones y las facilidades disponibles.":
        "We want dental care to feel simple from your first contact. We explain the process, options and available payment plans.",
      "Atendemos odontología general, estética dental, ortodoncia con brackets, implantes, prótesis, endodoncia, odontopediatría y cirugía maxilofacial.":
        "We provide general dentistry, cosmetic dentistry, metal braces, implants, dental prosthetics, root canal treatment, paediatric dentistry and maxillofacial surgery.",
      "Ver todos los tratamientos": "View all treatments",
      "Líderes en urgencias dentales": "Leaders in emergency dentistry",
      "Una atención rápida y cercana cuando más importa":
        "Fast, personal care when it matters most",
      "Nuestro servicio de urgencias está disponible hasta las 23 h llamando al 937 160 912. La confianza de nuestros pacientes nos avala.":
        "Our emergency service is available until 11 pm by calling 937 160 912. Our patients’ trust speaks for us.",
      "reseñas en Google": "Google reviews",
      "Ver reseñas": "View reviews",
      "Llamar por una urgencia": "Call for an emergency",
      "Resumen de reseñas de Google": "Google review summary",
      "Temas más mencionados": "Most mentioned topics",
      precio: "price",
      domingo: "Sunday",
      "muela del juicio": "wisdom tooth",
      sábado: "Saturday",
      "Muy buen profesional. La extracción fue rápida, el trato excelente y todo con mucha profesionalidad. Después de meses con dolor, ahora me siento muy bien. Totalmente recomendable.":
        "A very good professional. The extraction was quick, the care was excellent and everything was handled very professionally. After months of pain, I now feel very well. Highly recommended.",
      "Hace 7 meses": "7 months ago",
      "Más información": "More information",
      "Cuidarte,": "Looking after you,",
      "sin complicaciones.": "without complications.",
      "¿Tienes alguna duda?": "Do you have a question?",
      "Cuéntanos tu caso y te orientaremos personalmente.":
        "Tell us about your case and we will guide you personally.",
      "Hablar con Dentalfort": "Talk to Dentalfort",
      "Tu sonrisa empieza en": "Your smile starts at",
      "Dinos qué necesitas y contactaremos contigo para resolver tus dudas o confirmar tu cita.":
        "Tell us what you need and we will contact you to answer your questions or confirm your appointment.",
      "Quiero información": "I want information",
      Tratamiento: "Treatment",
      "¿Sobre qué necesitas información?":
        "What would you like information about?",
      "Tratamiento, financiación o consulta":
        "Treatment, financing or question",
      "Hablemos de tu": "Let's talk about your",
      "sonrisa.": "smile.",
      "Odontología general": "General dentistry",
      "Estética dental": "Cosmetic dentistry",
      Implantología: "Dental implants",
      Periodoncia: "Periodontics",
      Endodoncia: "Root canal treatment",
      Odontopediatría: "Paediatric dentistry",
      "Cirugía oral": "Oral surgery",
      "Primera visita": "First visit",
      "Financiación flexible": "Flexible financing",
      "Urgencias dentales": "Dental emergencies",
      Facilidades: "Payment options",
      Atención: "Care",
      "Prevención, diagnóstico y cuidado integral para mantener tu boca sana en cada etapa.":
        "Prevention, diagnosis and comprehensive care to keep your mouth healthy at every stage.",
      "Revisión y diagnóstico": "Check-up and diagnosis",
      "Higiene dental": "Dental hygiene",
      "Tratamiento de caries": "Cavity treatment",
      "Salud de las encías": "Gum health",
      "Diseñamos sonrisas armónicas y naturales respetando siempre tus rasgos y tu identidad.":
        "We design harmonious, natural smiles while always respecting your features and identity.",
      "Blanqueamiento dental": "Teeth whitening",
      Carillas: "Veneers",
      "Diseño de sonrisa": "Smile design",
      "Reconstrucciones estéticas": "Aesthetic restorations",
      "Recupera función, estabilidad y confianza con soluciones precisas y duraderas.":
        "Restore function, stability and confidence with precise, lasting solutions.",
      "Implantes dentales": "Dental implants",
      "Carga inmediata": "Immediate loading",
      "Regeneración ósea": "Bone regeneration",
      "Prótesis sobre implantes": "Implant-supported prosthetics",
      "Cuidamos las encías y los tejidos que sostienen tus dientes para proteger tu sonrisa.":
        "We care for the gums and tissues supporting your teeth to protect your smile.",
      "Diagnóstico periodontal": "Periodontal diagnosis",
      "Limpieza profunda": "Deep cleaning",
      "Mantenimiento de encías": "Gum maintenance",
      "Cirugía periodontal": "Periodontal surgery",
      "Tratamos el dolor y conservamos tu diente natural con técnicas de máxima precisión.":
        "We treat pain and preserve your natural tooth using highly precise techniques.",
      "Diagnóstico avanzado": "Advanced diagnosis",
      "Endodoncia rotatoria": "Rotary endodontics",
      Retratamientos: "Retreatment",
      "Reconstrucción dental": "Dental restoration",
      "Visitas positivas y cercanas para que los más pequeños crezcan con una boca sana.":
        "Positive, friendly visits so children can grow up with healthy mouths.",
      "Primera visita infantil": "Child's first visit",
      "Prevención de caries": "Cavity prevention",
      "Ortodoncia temprana": "Early orthodontics",
      "Educación dental": "Dental education",
      "Intervenciones seguras y mínimamente invasivas, con acompañamiento antes y después.":
        "Safe, minimally invasive procedures with support before and after.",
      Extracciones: "Extractions",
      "Muelas del juicio": "Wisdom teeth",
      "Cirugía guiada": "Guided surgery",
      "Control postoperatorio": "Post-operative care",
      "Te escuchamos, realizamos un estudio completo y explicamos cada opción con claridad.":
        "We listen, carry out a complete study and explain every option clearly.",
      "Planes de pago adaptados para que puedas cuidar tu sonrisa sin aplazarla.":
        "Flexible payment plans so you can care for your smile without putting it off.",
      "Si tienes dolor o una urgencia, llámanos y buscaremos atenderte cuanto antes.":
        "If you are in pain or have an emergency, call us and we will try to see you as soon as possible.",
      "Dentista de urgencias hasta las 23 h. Llama al 937 160 912 para activar el servicio.":
        "Emergency dentist until 11 pm. Call 937 160 912 to activate the service.",
      "Ortodoncia con brackets": "Metal braces",
      "Corregimos la posición dental con brackets metálicos y un seguimiento cercano en cada fase.":
        "We correct tooth position with metal braces and close follow-up at every stage.",
      "Brackets metálicos": "Metal braces",
      "Estudio de ortodoncia": "Orthodontic assessment",
      "Urgencias de ortodoncia": "Orthodontic emergencies",
      "Férulas según condiciones": "Retainers subject to conditions",
      "Prótesis dental": "Dental prosthetics",
      "Recuperamos comodidad, función y estética con soluciones protésicas adaptadas a ti.":
        "We restore comfort, function and aesthetics with prosthetic solutions tailored to you.",
      "Prótesis fija": "Fixed prosthetics",
      "Prótesis removible": "Removable dentures",
      "Coronas dentales": "Dental crowns",
      "Rehabilitación oral": "Full-mouth rehabilitation",
      "Cirugía maxilofacial": "Maxillofacial surgery",
      "Abordamos casos quirúrgicos con planificación rigurosa y acompañamiento antes y después.":
        "We approach surgical cases with rigorous planning and support before and after.",
      "Urgencias y ortodoncia": "Emergencies and orthodontics",
      "Por qué DentalFort": "Why DentalFort",
      "Clínica familiar": "Family clinic",
      "Adultos y niños": "Adults and children",
      "Atención cuando más importa": "Care when it matters most",
      "Tratamientos en cuotas": "Payment by instalments",
      "Horario partido": "Split opening hours",
      "Dirección clínica": "Clinical directors",
      "Experiencia, cercanía": "Experience, warmth",
      "y vocación.": "and dedication.",
      "Marco y Eldina Mateo dirigen DentalFort con una idea sencilla: escuchar primero, explicar con claridad y tratar a cada paciente como único.":
        "Marco and Eldina Mateo lead DentalFort with a simple idea: listen first, explain clearly and treat every patient as unique.",
      "Profesional del equipo de DentalFort": "DentalFort team professional",
      "Dirección clínica · Odontología integral":
        "Clinical director · Comprehensive dentistry",
      "Dirección clínica · Atención al paciente":
        "Clinical director · Patient care",
      "Equipo DentalFort": "DentalFort team",
      "Eldina Mateos y Marco forman un equipo con amplia experiencia y una idea sencilla: escuchar, explicar con claridad y acompañar a cada paciente de forma cercana.":
        "Eldina Mateos and Marco are an experienced team with a simple idea: listen, explain clearly and support every patient with warmth.",
      "Equipo DentalFort · Amplia experiencia":
        "DentalFort team · Extensive experience",
      "Equipo DentalFort · Atención cercana": "DentalFort team · Personal care",
      Horario: "Opening hours",
      "Ubicación de DentalFort": "DentalFort location",
      "En el corazón de Sabadell": "In the heart of Sabadell",
      "Estamos cerca.": "We are close by.",
      "Cuando nos necesites.": "Whenever you need us.",
      "A solo 20 km de Barcelona, nuestra clínica está preparada para recibir a toda la familia y atender también situaciones urgentes.":
        "Just 20 km from Barcelona, our clinic is ready to welcome the whole family and handle urgent situations too.",
      Dirección: "Address",
      Llámanos: "Call us",
      "Urgencias hasta las 23 h": "Emergencies until 11 pm",
      "Dentista hasta las 23 h": "Dentist until 11 pm",
      "Conoce nuestra clínica": "Discover our clinic",
      "Bienvenido a DentalFort": "Welcome to DentalFort",
      "Una clínica familiar": "A family dental clinic",
      "Comunicación, confianza": "Communication, trust",
      "y resultados reales.": "and realistic results.",
      "DentalFort es una clínica dental familiar orientada a resolver las principales necesidades bucodentales de adultos y niños. Escuchamos para entender qué necesitas y plantear soluciones realistas, claras y personalizadas.":
        "DentalFort is a family dental clinic focused on the main oral health needs of adults and children. We listen to understand your needs and propose realistic, clear and personalised solutions.",
      "La participación del paciente es esencial: la tecnología y los materiales importan, pero la confianza, la prevención y el cuidado diario son parte del resultado.":
        "Patient participation is essential: technology and materials matter, but trust, prevention and daily care are also part of the result.",
      "Tu confianza es nuestra motivación.": "Your trust is our motivation.",
      "Experiencia que": "Experience that",
      "Director de DentalFort": "Director of DentalFort",
      "Licenciado en Medicina y Odontología por la Universidad Nacional de Córdoba, homologado por la Facultad de Santiago de Compostela y con más de 20 años de experiencia profesional.":
        "Graduated in Medicine and Dentistry from the National University of Córdoba, officially recognised by the University of Santiago de Compostela, with over 20 years of professional experience.",
      "Cirugía bucal y maxilofacial": "Oral and maxillofacial surgery",
      "Odontología integral": "Comprehensive dentistry",
      "Universidad Nacional de Córdoba · Medicina y Odontología":
        "National University of Córdoba · Medicine and Dentistry",
      "Agregado al servicio de cirugía bucal de la Facultad de Odontología":
        "Oral Surgery Department, Faculty of Dentistry",
      "Cirugía maxilofacial · Hospital Misericordia de Córdoba":
        "Maxillofacial Surgery · Hospital Misericordia, Córdoba",
      "Emergencias médicas y urgencias · Zamora":
        "Medical emergencies and urgent care · Zamora",
      Equipo: "Team",
      "Atención y acompañamiento": "Care and support",
      "Parte esencial de DentalFort, combina experiencia, cercanía y una atención personal para que cada paciente se sienta escuchado y acompañado durante su tratamiento.":
        "An essential part of DentalFort, combining experience, warmth and personal care so every patient feels heard and supported throughout treatment.",
      "Profesionalidad · Cercanía · Confianza":
        "Professionalism · Warmth · Trust",
      "Dentista de urgencias": "Emergency dentist",
      "Cuando no puede esperar,": "When it cannot wait,",
      "estamos contigo.": "we are here.",
      "Disponemos de dentista de urgencias hasta las 23 h. Llama al 937 160 912 para activar el servicio y te atenderemos con la mayor brevedad posible.":
        "Our emergency dentist is available until 11 pm. Call 937 160 912 to activate the service and we will see you as soon as possible.",
      "Activar urgencia": "Call emergency dentist",
      "Ortodoncia DentalFort": "DentalFort orthodontics",
      "Más de 30 años de experiencia.": "Over 30 years of experience.",
      "Urgencias de ortodoncia, consulta condiciones.":
        "Orthodontic emergency care, subject to conditions.",
      "Garantía de tiempo y férulas, según condiciones.":
        "Time guarantee and retainers, subject to conditions.",
      "Tratamiento con brackets y pagos fraccionados.":
        "Braces treatment with instalment payments.",
      "Consultar ortodoncia": "Ask about orthodontics",
    },
  }

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (text: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("dentalfort-language")
    return saved === "ca" || saved === "en" ? saved : "es"
  })

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage)
    localStorage.setItem("dentalfort-language", nextLanguage)
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (text: string) =>
        language === "es"
          ? text
          : (dentalTranslations[language][text] ??
            translations[language][text] ??
            text),
    }),
    [language],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context)
    throw new Error("useLanguage must be used within LanguageProvider")
  return context
}

type Service = {
  id: string
  number: string
  name: string
  summary: string
  details: string[]
  image: string
  homeImage?: string
}

const services: Service[] = [
  {
    id: "odontologia-general",
    number: "01",
    name: "Odontología general",
    summary:
      "Prevención, diagnóstico y cuidado integral para mantener tu boca sana en cada etapa.",
    details: [
      "Revisión y diagnóstico",
      "Higiene dental",
      "Tratamiento de caries",
      "Salud de las encías",
    ],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1400",
    homeImage: DENTAL_IMAGES.childCare,
  },
  {
    id: "estetica-dental",
    number: "02",
    name: "Estética dental",
    summary:
      "Diseñamos sonrisas armónicas y naturales respetando siempre tus rasgos y tu identidad.",
    details: [
      "Blanqueamiento dental",
      "Carillas",
      "Diseño de sonrisa",
      "Reconstrucciones estéticas",
    ],
    image: DENTAL_IMAGES.dentalProcedure,
    homeImage: aestheticSmile,
  },
  {
    id: "ortodoncia",
    number: "03",
    name: "Ortodoncia con brackets",
    summary:
      "Corregimos la posición dental con brackets metálicos y un seguimiento cercano en cada fase.",
    details: [
      "Brackets metálicos",
      "Estudio de ortodoncia",
      "Urgencias de ortodoncia",
      "Férulas según condiciones",
    ],
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1400",
    homeImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1200",
  },
  {
    id: "implantes",
    number: "04",
    name: "Implantología",
    summary:
      "Recupera función, estabilidad y confianza con soluciones precisas y duraderas.",
    details: [
      "Implantes dentales",
      "Carga inmediata",
      "Regeneración ósea",
      "Prótesis sobre implantes",
    ],
    image: DENTAL_IMAGES.digitalScan,
  },
  {
    id: "protesis",
    number: "05",
    name: "Prótesis dental",
    summary:
      "Recuperamos comodidad, función y estética con soluciones protésicas adaptadas a ti.",
    details: [
      "Prótesis fija",
      "Prótesis removible",
      "Coronas dentales",
      "Rehabilitación oral",
    ],
    image:
      "https://images.unsplash.com/photo-1607278843240-419b8d83672d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1400",
  },
  {
    id: "endodoncia",
    number: "06",
    name: "Endodoncia",
    summary:
      "Tratamos el dolor y conservamos tu diente natural con técnicas de máxima precisión.",
    details: [
      "Diagnóstico avanzado",
      "Endodoncia rotatoria",
      "Retratamientos",
      "Reconstrucción dental",
    ],
    image: DENTAL_IMAGES.familyDentistry,
  },
  {
    id: "odontopediatria",
    number: "07",
    name: "Odontopediatría",
    summary:
      "Visitas positivas y cercanas para que los más pequeños crezcan con una boca sana.",
    details: [
      "Primera visita infantil",
      "Prevención de caries",
      "Ortodoncia temprana",
      "Educación dental",
    ],
    image: DENTAL_IMAGES.childCheckup,
  },
  {
    id: "cirugia-maxilofacial",
    number: "08",
    name: "Cirugía maxilofacial",
    summary:
      "Abordamos casos quirúrgicos con planificación rigurosa y acompañamiento antes y después.",
    details: [
      "Extracciones",
      "Muelas del juicio",
      "Cirugía maxilofacial",
      "Control postoperatorio",
    ],
    image: DENTAL_IMAGES.activeTreatment,
  },
]

const products = [
  {
    id: "primera-visita",
    type: "Diagnóstico",
    name: "Primera visita",
    copy: "Te escuchamos, realizamos un estudio completo y explicamos cada opción con claridad.",
    image: DENTAL_IMAGES.emptyDentalRoom,
  },
  {
    id: "financiacion",
    type: "Facilidades",
    name: "Financiación flexible",
    copy: "Planes de pago adaptados para que puedas cuidar tu sonrisa sin aplazarla.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200",
  },
  {
    id: "urgencias",
    type: "Atención",
    name: "Urgencias dentales",
    copy: "Dentista de urgencias hasta las 23 h. Llama al 937 160 912 para activar el servicio.",
    image: DENTAL_IMAGES.dentalReview,
  },
]

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=DentalFort+Rese%C3%B1as"

function ArrowIcon({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon ${direction === "down" ? "rotate-90" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <img
      className={`brand-logo ${light ? "brand-logo--light" : ""}`}
      src={dentalfortLogo}
      alt="DentalFort"
    />
  )
}

function LanguageSwitcher({ mobile = false }: { mobile?: boolean }) {
  const { language, setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
  }, [open])

  return (
    <div
      ref={ref}
      className={`language-switcher ${
        mobile ? "language-switcher--mobile" : ""
      }`}
    >
      <button
        className="language-trigger"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Cambiar idioma"
      >
        <span>{language.toUpperCase()}</span>
        <svg aria-hidden="true" viewBox="0 0 12 12" fill="none">
          <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      {open && (
        <div className="language-menu" role="listbox" aria-label="Idioma">
          {(Object.keys(languageNames) as Language[]).map((option) => (
            <button
              key={option}
              role="option"
              aria-selected={language === option}
              className={language === option ? "is-active" : ""}
              onClick={() => {
                setLanguage(option)
                setOpen(false)
              }}
            >
              <span>{option.toUpperCase()}</span>
              {languageNames[option]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { t } = useLanguage()
  const isHome = location.pathname === "/"
  const solid = scrolled || open || !isHome

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [open])

  const navItems = [
    ["Clínica", "#clinica"],
    ["Urgencias dentales", "#urgencias"],
    ["Reseñas", "#visita"],
    ["Contacto", "#contacto"],
  ]

  return (
    <>
      <header
        className={`site-header ${solid ? "site-header--solid" : ""} ${
          open ? "site-header--menu-open" : ""
        }`}
      >
        <Link className="logo-button" to="/" aria-label="Ir a la portada">
          <Wordmark light={!solid} />
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navItems.map(([label, path]) => (
            <a key={path} href={path} className="nav-link">
              {t(label)}
            </a>
          ))}
        </nav>

        <div className="header-tools">
          <LanguageSwitcher />
          <a className="header-cta" href="#contacto">
            {t("Pedir cita")} <ArrowIcon />
          </a>
        </div>

        <button
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          <span />
          <span />
        </button>
      </header>

      {open &&
        createPortal(
          <div className="mobile-menu">
            {navItems.map(([label, path], index) => (
              <a
                key={path}
                href={path}
                className="mobile-link"
                onClick={() => setOpen(false)}
              >
                <span>0{index + 1}</span>
                {t(label)}
              </a>
            ))}
            <div className="mobile-menu-footer">
              <LanguageSwitcher mobile />
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}

function Footer() {
  const { t } = useLanguage()
  return (
    <footer>
      <div className="footer-top">
        <Wordmark light />
        <p>
          Carrer de Roca, 25
          <br />
          08208 · Sabadell
          <br />
          <a href="tel:+34937160912">937 160 912</a>
        </p>
        <nav aria-label="Enlaces del pie">
          <a href="#clinica">{t("Clínica")}</a>
          <a href="#visita">{t("Reseñas")}</a>
          <a href="#contacto">{t("Pedir cita")}</a>
          <button type="button" popoverTarget="legal-dialog">
            Legal y privacidad
          </button>
        </nav>
        <a className="footer-emergency" href="tel:+34937160912">
          <span>{t("Urgencias hasta las 23 h")}</span>
          937 160 912
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dentalfort</span>
        <span>Odontología honesta · Sonrisas para siempre</span>
      </div>
    </footer>
  )
}

function LegalDialog() {
  return (
    <section
      className="legal-dialog"
      id="legal-dialog"
      popover="auto"
      aria-labelledby="legal-dialog-title"
    >
      <div className="legal-dialog-heading">
        <div>
          <p className="eyebrow">DentalFort · Sabadell</p>
          <h2 id="legal-dialog-title">Legal y privacidad</h2>
        </div>
        <button
          type="button"
          popoverTarget="legal-dialog"
          popoverTargetAction="hide"
          aria-label="Cerrar"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="legal-details">
        <details>
          <summary>Aviso legal</summary>
          <p>
            DentalFort presta servicios odontológicos en Carrer de Roca, 25,
            08208 Sabadell. El contenido de esta web es informativo y no
            sustituye un diagnóstico profesional. Contacto: 937 160 912.
          </p>
        </details>
        <details>
          <summary>Política de privacidad</summary>
          <p>
            Los datos facilitados se utilizarán exclusivamente para responder y
            gestionar tu solicitud. No se cederán a terceros salvo obligación
            legal. Puedes solicitar acceso, rectificación o supresión
            contactando con DentalFort. El formulario de esta demostración no
            almacena información en un servidor.
          </p>
        </details>
        <details>
          <summary>Política de cookies</summary>
          <p>
            Esta web guarda únicamente tu preferencia de idioma y consentimiento
            en el dispositivo. Google Maps y el vídeo externo permanecen
            bloqueados hasta que aceptas su carga. Puedes cambiar la elección
            eliminando los datos del sitio en tu navegador.
          </p>
        </details>
      </div>
    </section>
  )
}

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])
  return null
}

const supportContent = {
  es: {
    label: "Asistente DentalFort",
    status: "Respuesta inmediata",
    greeting:
      "Hola, soy el asistente de DentalFort. Puedo ayudarte con horarios, urgencias, ubicación, citas y tratamientos.",
    placeholder: "Escribe tu pregunta…",
    send: "Enviar",
    close: "Cerrar asistente",
    open: "Abrir asistente DentalFort",
    prompts: ["Horario", "Urgencias", "Tratamientos", "Ubicación"],
    answers: {
      schedule:
        "Nuestro horario de atención es de 10:00 a 13:00 y de 17:00 a 20:00.",
      emergency:
        "Disponemos de dentista de urgencias hasta las 23:00. Para activar el servicio llama al 937 160 912 y te atenderemos lo antes posible.",
      services:
        "Atendemos odontología general, estética dental, ortodoncia con brackets, implantes, prótesis, endodoncia, odontopediatría y cirugía maxilofacial.",
      location:
        "Estamos en Carrer de Roca, 25, 08208 Sabadell, a unos 20 km de Barcelona. Puedes consultar el mapa completo en la página Contacto.",
      phone:
        "Puedes llamarnos al 937 160 912. Para urgencias, este mismo número activa el servicio hasta las 23:00.",
      appointment:
        "Puedes solicitar cita desde la página Contacto o llamando al 937 160 912. Te responderemos para confirmar todos los detalles.",
      orthodontics:
        "Ofrecemos ortodoncia con brackets, pagos fraccionados, atención de urgencias de ortodoncia y férulas bajo condiciones específicas.",
      fallback:
        "Puedo informarte sobre horario, teléfono, ubicación, urgencias, citas y tratamientos. Si tu consulta es clínica o personal, llama al 937 160 912.",
    },
  },
  ca: {
    label: "Assistent DentalFort",
    status: "Resposta immediata",
    greeting:
      "Hola, soc l’assistent de DentalFort. Puc ajudar-te amb horaris, urgències, ubicació, cites i tractaments.",
    placeholder: "Escriu la teva pregunta…",
    send: "Enviar",
    close: "Tancar assistent",
    open: "Obrir assistent DentalFort",
    prompts: ["Horari", "Urgències", "Tractaments", "Ubicació"],
    answers: {
      schedule:
        "El nostre horari d’atenció és de 10:00 a 13:00 i de 17:00 a 20:00.",
      emergency:
        "Disposem de dentista d’urgències fins a les 23:00. Per activar el servei truca al 937 160 912 i t’atendrem al més aviat possible.",
      services:
        "Atenem odontologia general, estètica dental, ortodòncia amb brackets, implants, pròtesis, endodòncia, odontopediatria i cirurgia maxil·lofacial.",
      location:
        "Som al Carrer de Roca, 25, 08208 Sabadell, a uns 20 km de Barcelona. Pots consultar el mapa complet a la pàgina Contacte.",
      phone:
        "Pots trucar-nos al 937 160 912. Per a urgències, aquest mateix número activa el servei fins a les 23:00.",
      appointment:
        "Pots sol·licitar cita des de la pàgina Contacte o trucant al 937 160 912. Et respondrem per confirmar tots els detalls.",
      orthodontics:
        "Oferim ortodòncia amb brackets, pagaments fraccionats i urgències d’ortodòncia gratuïtes sota condicions específiques. També disposem de fèrules gratuïtes segons condicions.",
      fallback:
        "Puc informar-te sobre horari, telèfon, ubicació, urgències, cites i tractaments. Si la consulta és clínica o personal, truca al 937 160 912.",
    },
  },
  en: {
    label: "DentalFort assistant",
    status: "Instant response",
    greeting:
      "Hello, I am the DentalFort assistant. I can help with opening hours, emergencies, location, appointments and treatments.",
    placeholder: "Type your question…",
    send: "Send",
    close: "Close assistant",
    open: "Open DentalFort assistant",
    prompts: ["Opening hours", "Emergencies", "Treatments", "Location"],
    answers: {
      schedule: "Our opening hours are 10:00–13:00 and 17:00–20:00.",
      emergency:
        "Our emergency dentist is available until 11 pm. Call 937 160 912 to activate the service and we will see you as soon as possible.",
      services:
        "We provide general dentistry, cosmetic dentistry, metal braces, implants, prosthetics, root canal treatment, paediatric dentistry and maxillofacial surgery.",
      location:
        "We are at Carrer de Roca, 25, 08208 Sabadell, around 20 km from Barcelona. The full map is available on the Contact page.",
      phone:
        "Call us on 937 160 912. For emergencies, the same number activates the service until 11 pm.",
      appointment:
        "Request an appointment on the Contact page or call 937 160 912. We will contact you to confirm the details.",
      orthodontics:
        "We offer metal braces, instalment payments, orthodontic emergency care and retainers under specific conditions.",
      fallback:
        "I can help with opening hours, phone, location, emergencies, appointments and treatments. For a personal clinical question, call 937 160 912.",
    },
  },
} satisfies Record<Language, {
  label: string
  status: string
  greeting: string
  placeholder: string
  send: string
  close: string
  open: string
  prompts: string[]
  answers: Record<string, string>
}>

type SupportMessage = { role: "user" | "assistant" text: string }

function SupportAssistant() {
  const { language } = useLanguage()
  const content = supportContent[language]
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<SupportMessage[]>([])

  const getAnswer = (question: string) => {
    const normalized = question
      .toLocaleLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")

    if (/urgenc|dolor|23/.test(normalized)) return content.answers.emergency
    if (/horari|hour|obert|abiert|10:|17:/.test(normalized))
      return content.answers.schedule
    if (
      /ubic|direccion|adreca|address|location|donde|on som|mapa/.test(
        normalized,
      )
    ) {
      return content.answers.location
    }
    if (/telefono|telefon|phone|llam|truc/.test(normalized))
      return content.answers.phone
    if (/cita|appointment|visita|reserv/.test(normalized))
      return content.answers.appointment
    if (/ortodon|bracket|ferula|retainer/.test(normalized))
      return content.answers.orthodontics
    if (
      /trat|treat|serv|implant|protes|endodon|estetic|cirug|infant|nino|child/.test(
        normalized,
      )
    ) {
      return content.answers.services
    }
    return content.answers.fallback
  }

  const ask = (question: string) => {
    const value = question.trim()
    if (!value) return
    setMessages((current) => [
      ...current,
      { role: "user", text: value },
      { role: "assistant", text: getAnswer(value) },
    ])
    setInput("")
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    ask(input)
  }

  return (
    <div className={`support-assistant ${open ? "is-open" : ""}`}>
      {open && (
        <section
          className="support-panel"
          role="dialog"
          aria-label={content.label}
        >
          <header>
            <div className="support-mark" aria-hidden="true">
              D
            </div>
            <div>
              <strong>{content.label}</strong>
              <span>
                <i /> {content.status}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={content.close}
            >
              ×
            </button>
          </header>
          <div className="support-conversation" aria-live="polite">
            <p className="support-message support-message--assistant">
              {content.greeting}
            </p>
            {messages.map((message, index) => (
              <p
                key={`${message.role}-${index}`}
                className={`support-message support-message--${message.role}`}
              >
                {message.text}
              </p>
            ))}
          </div>
          <div className="support-prompts">
            {content.prompts.map((prompt) => (
              <button key={prompt} type="button" onClick={() => ask(prompt)}>
                {prompt}
              </button>
            ))}
          </div>
          <form onSubmit={submit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={content.placeholder}
              aria-label={content.placeholder}
            />
            <button type="submit" aria-label={content.send}>
              <ArrowIcon />
            </button>
          </form>
          <a href="tel:+34937160912">
            <span>
              {language === "ca"
                ? "Urgències"
                : language === "en"
                  ? "Emergencies"
                  : "Urgencias"}
            </span>
            937 160 912
          </a>
        </section>
      )}
      <button
        type="button"
        className="support-trigger"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? content.close : content.open}
      >
        <span className="support-trigger-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M5 6.5h14v9H9l-4 3v-12Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 10.5h7M8.5 13h4"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
        </span>
        <span>{content.label}</span>
      </button>
    </div>
  )
}

function RootLayout() {
  return (
    <LanguageProvider>
      <div className="app-shell">
        <ScrollManager />
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        <LegalDialog />
      </div>
    </LanguageProvider>
  )
}

function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero">
      <img
        src={dentalfortHero}
        alt="Mujer sonriendo de forma natural en una clínica luminosa"
        className="hero-image"
      />
      <div className="hero-shade" />
      <div className="hero-brand" aria-hidden="true">
        DENTALFORT
      </div>
      <div className="hero-content">
        <div className="hero-topline">
          <p className="eyebrow eyebrow--light">
            {t("Clínica dental · Sabadell")}
          </p>
          <p className="hero-edition">
            {t("Precisión clínica · Trato humano")}
          </p>
        </div>
        <div className="hero-title-wrap">
          <span className="hero-kicker">{t("Tu sonrisa empieza aquí")}</span>
          <h1>
            {t("Tu sonrisa,")}
            <br />
            <em>{t("para toda la vida.")}</em>
          </h1>
        </div>
        <aside className="hero-treatment-card">
          <div className="hero-treatment-image">
            <img
              src="https://images.unsplash.com/photo-1593022356769-11f762e25ed9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=500"
              alt=""
            />
          </div>
          <div>
            <span>01 / DENTALFORT</span>
            <h2>{t("Odontología de confianza")}</h2>
            <p>{t("Tecnología, precisión y un plan pensado para ti")}</p>
            <Link to="/servicios">
              {t("Descubrir tratamientos")} <ArrowIcon />
            </Link>
          </div>
        </aside>
        <div className="hero-bottom">
          <p>
            {t(
              "Diagnósticos claros. Tratamientos precisos. Un equipo que te escucha de verdad.",
            )}
          </p>
          <div className="hero-actions">
            <Link to="/contacto" className="hero-primary-link">
              {t("Reserva tu cita")} <ArrowIcon />
            </Link>
            <Link
              to="/servicios"
              className="circle-link"
              aria-label="Descubrir servicios"
            >
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
      <span className="hero-index">DENTALFORT / 08200</span>
    </section>
  )
}

function CareStrip() {
  return (
    <div className="care-strip" aria-label="Especialidades">
      <div>
        {[
          "Odontología general",
          "Estética dental",
          "Ortodoncia con brackets",
          "Implantes",
          "Prótesis dental",
          "Odontopediatría",
        ].map((item, index) => (
          <span key={`${item}-${index}`}>
            {item} <i aria-hidden="true">·</i>
          </span>
        ))}
      </div>
    </div>
  )
}

function ClinicHighlights() {
  const { t } = useLanguage()
  return (
    <section className="clinic-highlights" aria-label={t("Por qué DentalFort")}>
      <div className="section-shell clinic-highlights-grid">
        {[
          ["01", "Clínica familiar", "Adultos y niños"],
          ["02", "Urgencias dentales", "Dentista hasta las 23 h"],
          ["03", "Financiación flexible", "Tratamientos en cuotas"],
          ["04", "Horario partido", "10—13 h · 17—20 h"],
        ].map(([number, title, copy]) => (
          <article key={number}>
            <span>{number}</span>
            <h2>{t(title)}</h2>
            <p>{t(copy)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function HomeEmergencyStrip() {
  const { t } = useLanguage()
  return (
    <section className="home-emergency-strip">
      <div className="section-shell home-emergency-strip-inner">
        <div>
          <span>23:00</span>
          <p>{t("Urgencias hasta las 23 h")}</p>
        </div>
        <p>
          {t(
            "Disponemos de dentista de urgencias hasta las 23 h. Llama al 937 160 912 para activar el servicio y te atenderemos con la mayor brevedad posible.",
          )}
        </p>
        <a href="tel:+34937160912">
          <span>{t("Activar urgencia")}</span>
          <strong>937 160 912</strong>
          <ArrowIcon />
        </a>
      </div>
    </section>
  )
}

function Introduction({ extended = false }: { extended?: boolean }) {
  const { t } = useLanguage()
  return (
    <section
      className={`section-shell intro-section ${
        extended ? "intro-section--extended" : ""
      }`}
    >
      <div className="section-label">
        <span>01</span>
        <p>{t("Nuestra esencia")}</p>
      </div>
      <div className="intro-copy">
        <p className="eyebrow">{t("Odontología consciente")}</p>
        <h2>
          {t("Cuidar tu sonrisa es")}
          <br />
          {t("cuidar de")} <em>{t("ti")}.</em>
        </h2>
        <div className="intro-columns">
          <p>
            {t(
              "En Dentalfort entendemos la odontología como una relación de confianza. Primero te escuchamos, después estudiamos tu caso y solo entonces te proponemos un plan.",
            )}
          </p>
          <p>
            {t(
              "Combinamos experiencia, diagnóstico digital y tratamientos conservadores para cuidar tu salud oral con rigor, cercanía y sin prisas.",
            )}
          </p>
        </div>
        {!extended && (
          <Link to="/nosotras" className="text-link intro-more">
            {t("Conoce Dentalfort")} <ArrowIcon />
          </Link>
        )}
      </div>
      <div className="intro-stamp" aria-hidden="true">
        <span>DentalFort</span>
        <small>EST. · SABADELL</small>
      </div>
    </section>
  )
}

function HomeServices() {
  const { t } = useLanguage()
  return (
    <section className="home-services">
      <div className="section-shell">
        <div className="home-services-head">
          <p className="eyebrow">{t("Qué hacemos")}</p>
          <h2>
            {t("Cada sonrisa es única.")}
            <br />
            {t("Nosotros")} <em>{t("la cuidamos")}.</em>
          </h2>
          <Link to="/servicios" className="text-link text-link--light">
            {t("Ver todos los servicios")} <ArrowIcon />
          </Link>
        </div>
        <div className="home-services-grid">
          {services.slice(0, 3).map((service) => (
            <Link
              to="/servicios"
              key={service.id}
              className="home-service-card"
            >
              <img
                src={service.homeImage ?? service.image}
                alt={service.name}
              />
              <span>{service.number}</span>
              <h3>{t(service.name)}</h3>
              <ArrowIcon />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function QuoteSection() {
  const { t } = useLanguage()
  return (
    <section className="quote-section">
      <div className="quote-image">
        <img
          src={dentalCheckup}
          alt="Dentista realizando una revisión en un gabinete luminoso"
        />
      </div>
      <div className="quote-copy">
        <p className="eyebrow">{t("Nuestra forma de hacer")}</p>
        <blockquote>
          “{t("Menos incertidumbre.")}
          <br />
          {t("Más información, más precisión")}
          <br />
          {t("y más")} <em>{t("confianza")}.</em>”
        </blockquote>
        <Link to="/nosotras" className="text-link">
          {t("Conoce nuestra clínica")} <ArrowIcon />
        </Link>
      </div>
    </section>
  )
}

function HomeEditorial() {
  const { t } = useLanguage()
  return (
    <section className="home-editorial">
      <div className="editorial-main">
        <img
          src={dentalClinicRoom}
          alt="Gabinete odontológico moderno de DentalFort"
        />
        <span>01 / Salud</span>
      </div>
      <div className="editorial-copy">
        <p className="eyebrow">{t("Salud con criterio")}</p>
        <h2>
          {t("No tratamos dientes.")}
          <br />
          {t("Cuidamos personas")}
          <br />
          <em>{t("como tú.")}</em>
        </h2>
        <p>
          {t(
            "Un buen tratamiento empieza con un diagnóstico riguroso y una conversación honesta. Te explicamos alternativas, tiempos y costes para que decidas con tranquilidad.",
          )}
        </p>
        <Link to="/nosotras" className="text-link">
          {t("Nuestra filosofía")} <ArrowIcon />
        </Link>
      </div>
      <div className="editorial-detail">
        <img
          src={DENTAL_IMAGES.dentalCloseup}
          alt="Tratamiento odontológico de precisión"
        />
        <span>02 / Precisión</span>
      </div>
    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M20.3 11.8a8.3 8.3 0 0 1-12.2 7.3L4 20.2l1.1-4a8.3 8.3 0 1 1 15.2-4.4Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.6 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.1.4 0 .6.5.9 1.3 1.7 2.3 2.2.2.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.3.3.3.5 0 .5-.3 1.4-.8 1.7-.5.4-1.3.6-2.1.4-1.2-.3-2.7-1-4.2-2.4-1.2-1.1-2.1-2.6-2.4-3.6-.3-.9 0-1.7.3-2.1.4-.4.8-.6 1.3-.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

function SinglePageHero() {
  return (
    <section className="single-hero" id="inicio">
      <img
        src={premiumSmile}
        alt="Sonrisa natural y saludable"
        className="single-hero-image"
      />
      <div className="single-hero-overlay" />
      <div className="single-hero-content">
        <p className="eyebrow eyebrow--light">
          Clínica dental familiar · Sabadell
        </p>
        <h1>
          Bienvenido a
          <br />
          <em>DentalFort.</em>
        </h1>
        <div className="single-hero-copy">
          <article>
            <span>01 / Clínica familiar</span>
            <p>
              Bienvenido a DentalFort, la clínica dental familiar ubicada en el
              corazón de Sabadell, a tan solo 20 km de Barcelona. Nuestro
              enfoque se centra en ofrecerte una atención dental integral,
              priorizando siempre la comunicación efectiva y la comprensión de
              tus necesidades. Cada paciente es único, y nuestro objetivo es
              generar soluciones personalizadas que se ajusten a tus
              expectativas y cuidar tu sonrisa.
            </p>
          </article>
          <article>
            <span>02 / Atención integral</span>
            <p>
              En DentalFort atendemos tanto a adultos como a niños, ofreciendo
              una amplia gama de servicios que incluyen implantes, prótesis,
              estética dental, endodoncia y cirugía maxilofacial. Nuestro equipo
              está dirigido por un médico dentista altamente experimentado en el
              manejo de urgencias dentales, garantizando que siempre puedas
              contar con nosotros para atender cualquier situación crítica.
            </p>
          </article>
          <article>
            <span>03 / Visítanos</span>
            <p>
              Ubicados en Carrer de Roca, 25, te invitamos a visitarnos en
              nuestro horario de atención, de 10:00 a 13:00 y de 17:00 a 20:00.
              Para reservar una cita, llámanos al 937 160 912. En DentalFort
              valoramos tu confianza y estamos aquí para ayudarte.
            </p>
          </article>
        </div>
        <div className="single-hero-actions">
          <a href="#contacto">
            Pedir cita <ArrowIcon />
          </a>
          <a href="tel:+34937160912">937 160 912</a>
        </div>
      </div>
    </section>
  )
}

function SingleClinicSection() {
  return (
    <section className="single-clinic" id="clinica">
      <div className="single-clinic-image">
        <img
          src={dentalfortEntrance}
          alt="Entrada de DentalFort en Carrer de Roca, 25"
        />
        <span>Carrer de Roca, 25 · Sabadell</span>
      </div>
      <div className="single-clinic-content">
        <p className="eyebrow">La clínica</p>
        <h2>
          Experiencia clínica,
          <br />
          <em>trato familiar.</em>
        </h2>
        <p>
          Una clínica cercana para adultos y niños, con comunicación clara,
          atención integral y especial experiencia en situaciones urgentes.
        </p>
        <div className="single-team">
          <article>
            <img
              src={marcosProfile}
              alt="Dr. Marcos Páez Morón atendiendo a una paciente en DentalFort"
            />
            <span>Dirección médica</span>
            <h3>Dr. Marcos Páez Morón</h3>
            <p>
              Licenciado en Medicina y Odontología por la Universidad Nacional
              de Córdoba, homologado por la Facultad de Santiago de Compostela y
              con más de 20 años de experiencia profesional.
            </p>
            <ul>
              <li>Universidad Nacional de Córdoba · Medicina y Odontología</li>
              <li>
                Agregado al servicio de cirugía bucal de la Facultad de
                Odontología
              </li>
              <li>Cirugía maxilofacial · Hospital Misericordia de Córdoba</li>
            </ul>
            <strong>7135 COEC · Metge col. 27278</strong>
          </article>
          <article>
            <img
              src={eldinaProfile}
              alt="Dra. Eldina Ester Mateos junto a pacientes de DentalFort"
            />
            <span>Equipo DentalFort</span>
            <h3>Dra. Eldina Ester Mateos</h3>
            <p>
              Parte esencial de DentalFort, combina experiencia, cercanía y una
              atención personal para que cada paciente se sienta escuchado y
              acompañado durante su tratamiento.
            </p>
            <strong>6860 COEC</strong>
          </article>
        </div>
      </div>
    </section>
  )
}

function SingleEmergencySection() {
  return (
    <section className="single-emergency" id="urgencias">
      <div>
        <p className="eyebrow eyebrow--light">Dentista de urgencias</p>
        <h2>
          Cuando no puede esperar,
          <br />
          <em>estamos contigo.</em>
        </h2>
      </div>
      <p>
        Servicio de urgencias dentales hasta las 23:00. Llama para activar la
        atención y te atenderemos con la mayor brevedad posible.
      </p>
      <a href="tel:+34937160912">
        <span>Urgencias hasta las 23 h</span>
        <strong>937 160 912</strong>
        <ArrowIcon />
      </a>
    </section>
  )
}

function SingleReviewsSection({
  externalMediaAllowed,
  onAllowExternalMedia,
}: {
  externalMediaAllowed: boolean
  onAllowExternalMedia: () => void
}) {
  return (
    <section className="single-reviews section-shell" id="visita">
      <div className="single-reviews-heading">
        <p className="eyebrow">Opiniones de pacientes</p>
        <h2>
          La confianza,
          <br />
          <em>en sus palabras.</em>
        </h2>
      </div>
      <a
        className="single-rating"
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noreferrer"
      >
        <span>Google</span>
        <strong>
          4,9<small>/5</small>
        </strong>
        <p>★★★★★ · 130 reseñas</p>
        <em>
          Ver todas las reseñas <ArrowIcon />
        </em>
      </a>
      <blockquote className="single-review-quote">
        <p>
          “Muy buen profesional. La extracción fue rápida, el trato excelente y
          todo con mucha profesionalidad. Después de meses con dolor, ahora me
          siento muy bien. Totalmente recomendable.”
        </p>
        <div className="single-review-author">
          <strong>Sara H</strong>
          <span>5/5 · Reseña de Google</span>
        </div>
      </blockquote>
      <div className="single-review-media">
        <div>
          <div className="single-review-player">
            {externalMediaAllowed ? (
              <video
                controls
                playsInline
                preload="metadata"
                poster={reviewSmile}
              >
                <source src="https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RwtYSkpzDwwseJQ2tRTvQ-2ciCaxCUk2okzrud9LlLzsl--QaZSPL9ECg1FV2DWQxaYFEDQ7m9pWmH8aNJZjwlInlE-Q4ioGAUd4kNlJZzeCfLvb9VLrAPytmVm8eFU-M9VXED=m18" />
                Tu navegador no permite reproducir este vídeo.
              </video>
            ) : (
              <button
                type="button"
                onClick={onAllowExternalMedia}
                style={{ backgroundImage: `url(${reviewSmile})` }}
                aria-label="Aceptar contenido externo y reproducir vídeo"
              >
                <i aria-hidden="true">▶</i>
                <span>Reproducir vídeo</span>
              </button>
            )}
          </div>
          <div className="single-review-media-copy">
            <span>Experiencia DentalFort</span>
            <h3>Una sonrisa cuidada se nota. La confianza también.</h3>
            <p>
              Una experiencia compartida por nuestros pacientes: atención
              cercana, resultados naturales y acompañamiento durante todo el
              proceso.
            </p>
            <small>
              El vídeo se carga desde un proveedor externo únicamente con tu
              consentimiento.
            </small>
          </div>
        </div>
      </div>
    </section>
  )
}

function SingleContactSection({
  externalMediaAllowed,
  onAllowExternalMedia,
}: {
  externalMediaAllowed: boolean
  onAllowExternalMedia: () => void
}) {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section className="single-contact" id="contacto">
      <div className="single-contact-main section-shell">
        <div className="single-contact-copy">
          <p className="eyebrow">Contacto</p>
          <h2>
            Contacta con
            <br />
            <em>DentalFort.</em>
          </h2>
          <div className="single-contact-facts">
            <a href="tel:+34937160912">
              <span>Teléfono y citas</span>
              <strong>937 160 912</strong>
            </a>
            <p>
              <span>Horario</span>
              <strong>10:00—13:00 · 17:00—20:00</strong>
            </p>
            <p>
              <span>Dirección</span>
              <strong>Carrer de Roca, 25 · 08208 Sabadell</strong>
            </p>
          </div>
          <a
            className="whatsapp-contact"
            href="https://wa.me/34640763974"
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            <span>
              Escríbenos por WhatsApp
              <strong>+34 640 76 39 74</strong>
            </span>
            <ArrowIcon />
          </a>
        </div>
        <div className="single-contact-form">
          {sent ? (
            <div className="single-contact-success">
              <span>Solicitud recibida</span>
              <h3>Gracias por escribirnos.</h3>
              <p>Te contactaremos para confirmar los detalles de tu cita.</p>
              <button type="button" onClick={() => setSent(false)}>
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label>
                <span>Nombre y apellidos</span>
                <input name="name" required placeholder="Tu nombre" />
              </label>
              <label>
                <span>Teléfono</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="Tu teléfono"
                />
              </label>
              <label className="single-form-full">
                <span>¿Cómo podemos ayudarte?</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Cuéntanos brevemente tu consulta"
                />
              </label>
              <label className="single-form-check single-form-full">
                <input type="checkbox" required />
                <span>
                  Acepto que DentalFort me contacte para gestionar mi solicitud.
                </span>
              </label>
              <button
                className="single-form-submit single-form-full"
                type="submit"
              >
                Enviar solicitud <ArrowIcon />
              </button>
            </form>
          )}
        </div>
      </div>
      <div className="single-map">
        {externalMediaAllowed ? (
          <iframe
            title="Ubicación de DentalFort"
            src="https://www.google.com/maps?q=Carrer%20de%20Roca%2025%2C%2008208%20Sabadell&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <button
            type="button"
            className="single-map-consent"
            onClick={onAllowExternalMedia}
          >
            Mostrar mapa de Google
          </button>
        )}
        <a
          href="https://www.google.com/maps/search/?api=1&query=Carrer+de+Roca+25+08208+Sabadell"
          target="_blank"
          rel="noreferrer"
        >
          Cómo llegar <ArrowIcon />
        </a>
      </div>
    </section>
  )
}

function CookieNotice({
  onAccept,
  onNecessaryOnly,
}: {
  onAccept: () => void
  onNecessaryOnly: () => void
}) {
  return (
    <aside className="cookie-notice" aria-label="Preferencias de cookies">
      <div>
        <strong>Tu privacidad importa</strong>
        <p>
          Usamos almacenamiento técnico y, solo con tu permiso, contenido
          externo de Google para el vídeo y el mapa.
        </p>
      </div>
      <div>
        <button type="button" popoverTarget="legal-dialog">
          Ver políticas
        </button>
        <button type="button" onClick={onNecessaryOnly}>
          Solo necesarias
        </button>
        <button type="button" onClick={onAccept}>
          Aceptar
        </button>
      </div>
    </aside>
  )
}

function HomePage() {
  const [consent, setConsent] = useState<"accepted" | "necessary" | null>(
    () => {
      const saved = localStorage.getItem("dentalfort-cookie-consent")
      return saved === "accepted" || saved === "necessary" ? saved : null
    },
  )
  const chooseConsent = (choice: "accepted" | "necessary") => {
    localStorage.setItem("dentalfort-cookie-consent", choice)
    setConsent(choice)
  }

  return (
    <>
      <SinglePageHero />
      <SingleClinicSection />
      <SingleEmergencySection />
      <SingleReviewsSection
        externalMediaAllowed={consent === "accepted"}
        onAllowExternalMedia={() => chooseConsent("accepted")}
      />
      <SingleContactSection
        externalMediaAllowed={consent === "accepted"}
        onAllowExternalMedia={() => chooseConsent("accepted")}
      />
      {consent === null && (
        <CookieNotice
          onAccept={() => chooseConsent("accepted")}
          onNecessaryOnly={() => chooseConsent("necessary")}
        />
      )}
    </>
  )
}

function ClinicStory() {
  const { t } = useLanguage()
  return (
    <section className="clinic-story section-shell">
      <div className="section-label">
        <span>01</span>
        <p>{t("Bienvenido a DentalFort")}</p>
      </div>
      <div className="clinic-story-copy">
        <p className="eyebrow">{t("Una clínica familiar")}</p>
        <h2>
          {t("Comunicación, confianza")}
          <br />
          <em>{t("y resultados reales.")}</em>
        </h2>
        <div>
          <p>
            {t(
              "DentalFort es una clínica dental familiar orientada a resolver las principales necesidades bucodentales de adultos y niños. Escuchamos para entender qué necesitas y plantear soluciones realistas, claras y personalizadas.",
            )}
          </p>
          <p>
            {t(
              "La participación del paciente es esencial: la tecnología y los materiales importan, pero la confianza, la prevención y el cuidado diario son parte del resultado.",
            )}
          </p>
        </div>
      </div>
      <blockquote>
        “{t("Tu confianza es nuestra motivación.")}”
        <small>DentalFort · Sabadell</small>
      </blockquote>
    </section>
  )
}

function TeamSection() {
  const { t } = useLanguage()
  return (
    <section className="team-section">
      <div className="section-shell">
        <div className="team-heading">
          <p className="eyebrow">{t("Equipo DentalFort")}</p>
          <h2>
            {t("Experiencia clínica,")}
            <br />
            <em>{t("trato cercano.")}</em>
          </h2>
        </div>
        <div className="team-profiles">
          <article className="team-profile">
            <div className="team-profile-image team-profile-image--marcos">
              <img
                src={marcosPaez}
                alt="Marcos Páez Morón atendiendo a una paciente en DentalFort"
              />
              <span>01 / {t("Dirección")}</span>
            </div>
            <div className="team-profile-copy">
              <p className="eyebrow">{t("Director de DentalFort")}</p>
              <h3>Dr. Marcos Páez Morón</h3>
              <p>
                {t(
                  "Licenciado en Medicina y Odontología por la Universidad Nacional de Córdoba, homologado por la Facultad de Santiago de Compostela y con más de 20 años de experiencia profesional.",
                )}
              </p>
              <ul>
                <li>
                  {t(
                    "Universidad Nacional de Córdoba · Medicina y Odontología",
                  )}
                </li>
                <li>
                  {t(
                    "Agregado al servicio de cirugía bucal de la Facultad de Odontología",
                  )}
                </li>
                <li>
                  {t("Cirugía maxilofacial · Hospital Misericordia de Córdoba")}
                </li>
                <li>{t("Emergencias médicas y urgencias · Zamora")}</li>
              </ul>
            </div>
          </article>
          <article className="team-profile team-profile--reverse">
            <div className="team-profile-image team-profile-image--eldina">
              <img
                src={eldinaMateos}
                alt="Eldina Ester Mateos junto a pacientes de DentalFort"
              />
              <span>02 / {t("Equipo")}</span>
            </div>
            <div className="team-profile-copy">
              <p className="eyebrow">{t("Atención y acompañamiento")}</p>
              <h3>Dra. Eldina Ester Mateos</h3>
              <p>
                {t(
                  "Parte esencial de DentalFort, combina experiencia, cercanía y una atención personal para que cada paciente se sienta escuchado y acompañado durante su tratamiento.",
                )}
              </p>
              <p className="team-signoff">
                {t("Profesionalidad · Cercanía · Confianza")}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function EmergencySection() {
  const { t } = useLanguage()
  return (
    <section className="clinic-practical">
      <div className="clinic-emergency">
        <span>23:00</span>
        <p className="eyebrow eyebrow--light">{t("Dentista de urgencias")}</p>
        <h2>
          {t("Cuando no puede esperar,")}
          <br />
          <em>{t("estamos contigo.")}</em>
        </h2>
        <p>
          {t(
            "Disponemos de dentista de urgencias hasta las 23 h. Llama al 937 160 912 para activar el servicio y te atenderemos con la mayor brevedad posible.",
          )}
        </p>
        <a href="tel:+34937160912">
          {t("Activar urgencia")} <strong>937 160 912</strong> <ArrowIcon />
        </a>
      </div>
      <div className="clinic-orthodontics">
        <p className="eyebrow">{t("Ortodoncia DentalFort")}</p>
        <h2>{t("Más de 30 años de experiencia.")}</h2>
        <ul>
          <li>{t("Urgencias de ortodoncia, consulta condiciones.")}</li>
          <li>{t("Garantía de tiempo y férulas, según condiciones.")}</li>
          <li>{t("Tratamiento con brackets y pagos fraccionados.")}</li>
        </ul>
        <Link to="/contacto" className="text-link">
          {t("Consultar ortodoncia")} <ArrowIcon />
        </Link>
      </div>
    </section>
  )
}

function PageHero({
  index,
  eyebrow,
  title,
  italic,
  image,
  compact = false,
}: {
  index: string
  eyebrow: string
  title: string
  italic: string
  image: string
  compact?: boolean
}) {
  const { t } = useLanguage()
  return (
    <section className={`page-hero ${compact ? "page-hero--compact" : ""}`}>
      <div className="page-hero-copy">
        <p className="eyebrow">{t(eyebrow)}</p>
        <span className="page-number">{index} / 04</span>
        <h1>
          {t(title)}
          <br />
          <em>{t(italic)}</em>
        </h1>
      </div>
      <div className="page-hero-image">
        <img src={image} alt="" />
      </div>
    </section>
  )
}

function AboutPage() {
  const { t } = useLanguage()
  return (
    <>
      <PageHero
        index="01"
        eyebrow="La clínica"
        title="DentalFort,"
        italic="tu clínica familiar."
        image={dentalfortEntrance}
        compact
      />
      <ClinicStory />
      <TeamSection />
      <EmergencySection />
      <section className="values-section">
        <div className="section-shell">
          <div className="section-label">
            <span>DentalFort</span>
            <p>{t("Nuestros valores")}</p>
          </div>
          <div className="values-grid">
            {[
              [
                "01",
                "Diagnóstico",
                "Miramos más allá de lo evidente para entender el origen y tratar con precisión.",
                DENTAL_IMAGES.clinicPortrait,
              ],
              [
                "02",
                "Honestidad",
                "Te recomendamos únicamente lo que necesitas y te explicamos siempre el porqué.",
                DENTAL_IMAGES.dentalMirror,
              ],
              [
                "03",
                "Cercanía",
                "Queremos que entiendas el proceso y te sientas acompañado en cada visita.",
                DENTAL_IMAGES.patientConversation,
              ],
              [
                "04",
                "Excelencia",
                "Formación continua y tecnología avanzada al servicio de resultados duraderos.",
                DENTAL_IMAGES.smileReview,
              ],
            ].map(([number, title, copy, image]) => (
              <article key={number}>
                <img src={image} alt="" />
                <div className="value-content">
                  <span>{number}</span>
                  <h2>{t(title)}</h2>
                  <p>{t(copy)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <QuoteSection />
    </>
  )
}

function ServicesSection() {
  const [active, setActive] = useState(0)
  const current = services[active]
  const { t } = useLanguage()

  return (
    <section className="services-section">
      <div className="section-shell">
        <div className="section-heading">
          <div className="section-label section-label--light">
            <span>01—08</span>
            <p>{t("Especialidades")}</p>
          </div>
          <h2>
            {t("Todo lo que tu sonrisa")}
            <br />
            <em>{t("necesita.")}</em>
          </h2>
        </div>
        <div className="services-layout">
          <div className="service-list">
            {services.map((service, index) => {
              const isActive = active === index
              return (
                <article
                  key={service.id}
                  className={`service-row ${isActive ? "is-active" : ""}`}
                >
                  <button
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                  >
                    <span className="service-number">{service.number}</span>
                    <span className="service-name">{t(service.name)}</span>
                    <span className="service-toggle">
                      {isActive ? "−" : "+"}
                    </span>
                  </button>
                  {isActive && (
                    <div className="service-detail">
                      <p>{t(service.summary)}</p>
                      <ul>
                        {service.details.map((item) => (
                          <li key={item}>{t(item)}</li>
                        ))}
                      </ul>
                      <Link
                        to={`/contacto?servicio=${encodeURIComponent(service.name)}`}
                        className="text-link text-link--light"
                      >
                        {t("Reservar este servicio")} <ArrowIcon />
                      </Link>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
          <div className="service-visual">
            <img key={current.id} src={current.image} alt={current.name} />
            <span>{current.number} / 08</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesPage() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="Tratamientos"
        title="Precisión con"
        italic="propósito."
        image={treatmentSmile}
      />
      <ServicesSection />
      <PageCta
        label="¿No sabes qué necesitas?"
        copy="Una primera visita nos ayudará a darte respuestas claras."
      />
    </>
  )
}

function OrdersSection() {
  const { t } = useLanguage()
  return (
    <section className="section-shell orders-section">
      <div className="section-heading section-heading--ink">
        <div className="section-label">
          <span>01—03</span>
          <p>{t("Selección")}</p>
        </div>
        <h2>
          {t("Tu primera visita,")}
          <br />
          <em>{t("sin incertidumbre.")}</em>
        </h2>
        <p className="heading-aside">
          {t(
            "Queremos que cuidar tu salud dental sea sencillo desde el primer contacto. Te explicamos el proceso, las opciones y las facilidades disponibles.",
          )}
        </p>
        <div className="visit-treatments">
          <p>
            {t(
              "Atendemos odontología general, estética dental, ortodoncia con brackets, implantes, prótesis, endodoncia, odontopediatría y cirugía maxilofacial.",
            )}
          </p>
          <Link to="/servicios" className="text-link">
            {t("Ver todos los tratamientos")} <ArrowIcon />
          </Link>
        </div>
      </div>
      <div className="product-grid">
        {products.map((product, index) => (
          <article className="product-card" key={product.id}>
            <div className="product-image-wrap">
              <img src={product.image} alt={product.name} />
              <span>0{index + 1}</span>
            </div>
            <div className="product-meta">
              <p>{t(product.type)}</p>
              <h3>{t(product.name)}</h3>
              <span>{t(product.copy)}</span>
              <Link
                to={`/contacto?pedido=${encodeURIComponent(product.name)}`}
                className="text-link"
              >
                {t("Más información")} <ArrowIcon />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function EmergencyReviews() {
  const { t } = useLanguage()
  const topics = [
    ["precio", "28"],
    ["domingo", "14"],
    ["muela del juicio", "13"],
    ["sábado", "13"],
  ]
  return (
    <section className="emergency-reviews">
      <div className="section-shell emergency-reviews-grid">
        <div className="emergency-reviews-copy">
          <p className="eyebrow eyebrow--light">
            {t("Líderes en urgencias dentales")}
          </p>
          <h2>{t("Una atención rápida y cercana cuando más importa")}</h2>
          <p>
            {t(
              "Nuestro servicio de urgencias está disponible hasta las 23 h llamando al 937 160 912. La confianza de nuestros pacientes nos avala.",
            )}
          </p>
          <a href="tel:+34937160912" className="text-link text-link--light">
            {t("Llamar por una urgencia")} <ArrowIcon />
          </a>
        </div>
        <div className="google-reviews-panel">
          <div className="google-reviews-heading">
            <div>
              <span className="google-wordmark">Google</span>
              <p>{t("Resumen de reseñas de Google")}</p>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t("Ver reseñas")}: 4,9 de 5, 130 ${t("reseñas en Google")}`}
            >
              {t("Ver reseñas")} <ArrowIcon />
            </a>
          </div>
          <div className="google-rating-summary">
            <div className="google-rating-number">
              <strong>4,9</strong>
              <span aria-label="5 estrellas">★★★★★</span>
              <p>130 {t("reseñas en Google")}</p>
            </div>
            <div className="rating-scale" aria-label="Escala de valoraciones">
              {["5", "4", "3", "2", "1"].map((rating) => (
                <span key={rating}>{rating}</span>
              ))}
            </div>
          </div>
          <div className="review-topics">
            <p>{t("Temas más mencionados")}</p>
            <div>
              {topics.map(([topic, count]) => (
                <span key={topic}>
                  {t(topic)} <b>{count}</b>
                </span>
              ))}
              <span>+6</span>
            </div>
          </div>
          <blockquote className="featured-google-review">
            <div>
              <span>S</span>
              <p>
                <strong>Sara H</strong>
                <small>5/5 · {t("Hace 7 meses")}</small>
              </p>
            </div>
            <q>
              {t(
                "Muy buen profesional. La extracción fue rápida, el trato excelente y todo con mucha profesionalidad. Después de meses con dolor, ahora me siento muy bien. Totalmente recomendable.",
              )}
            </q>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

function OrdersPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Tu visita"
        title="Cuidarte,"
        italic="sin complicaciones."
        image={DENTAL_IMAGES.consultation}
      />
      <EmergencyReviews />
      <OrdersSection />
      <PageCta
        label="¿Tienes alguna duda?"
        copy="Cuéntanos tu caso y te orientaremos personalmente."
      />
    </>
  )
}

function PageCta({ label, copy }: { label: string copy: string }) {
  const { t } = useLanguage()
  return (
    <section className="page-cta">
      <p className="eyebrow eyebrow--light">{t(label)}</p>
      <h2>{t(copy)}</h2>
      <Link to="/contacto" className="text-link text-link--light">
        {t("Hablar con Dentalfort")} <ArrowIcon />
      </Link>
    </section>
  )
}

type RequestMode = "cita" | "pedido"

function ContactForm() {
  const { t } = useLanguage()
  const [searchParams] = useSearchParams()
  const requestedProduct = searchParams.get("pedido") ?? ""
  const requestedService = searchParams.get("servicio") ?? ""
  const [mode, setMode] = useState<RequestMode>(
    requestedProduct ? "pedido" : "cita",
  )
  const [sent, setSent] = useState(false)
  const selected = requestedProduct || requestedService
  const subjectOptions = useMemo(
    () =>
      mode === "cita"
        ? services.map((service) => service.name)
        : products.map((product) => product.name),
    [mode],
  )

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section className="contact-section contact-page-section">
      <div className="section-shell contact-layout">
        <div className="contact-intro">
          <div className="section-label">
            <span>04</span>
            <p>{t("Contacto")}</p>
          </div>
          <h2>
            {t("Tu sonrisa empieza en")}
            <br />
            <em>Dentalfort.</em>
          </h2>
          <p>
            {t(
              "Dinos qué necesitas y contactaremos contigo para resolver tus dudas o confirmar tu cita.",
            )}
          </p>
          <div className="contact-details">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Carrer+de+Roca+25+08208+Sabadell"
              target="_blank"
              rel="noreferrer"
            >
              <span>{t("Visítanos")}</span>
              Carrer de Roca, 25 · 08208 Sabadell
            </a>
            <div>
              <a href="tel:+34937160912">
                <span>{t("Teléfono")}</span>
                937 160 912
              </a>
              <p className="contact-hours">
                <span>{t("Horario")}</span>
                10:00—13:00 · 17:00—20:00
              </p>
            </div>
          </div>
        </div>
        <div className="form-panel">
          <div
            className="mode-switch"
            role="tablist"
            aria-label="Tipo de solicitud"
          >
            <button
              role="tab"
              aria-selected={mode === "cita"}
              className={mode === "cita" ? "is-active" : ""}
              onClick={() => {
                setMode("cita")
                setSent(false)
              }}
            >
              {t("Quiero una cita")}
            </button>
            <button
              role="tab"
              aria-selected={mode === "pedido"}
              className={mode === "pedido" ? "is-active" : ""}
              onClick={() => {
                setMode("pedido")
                setSent(false)
              }}
            >
              {t("Quiero información")}
            </button>
          </div>
          {sent ? (
            <div className="success-message">
              <span>{t("Solicitud recibida")}</span>
              <h3>{t("Gracias por escribirnos.")}</h3>
              <p>
                {t(
                  "Te responderemos personalmente para confirmar todos los detalles.",
                )}
              </p>
              <button onClick={() => setSent(false)} className="text-link">
                {t("Enviar otra solicitud")} <ArrowIcon />
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="request-form">
              <label>
                <span>{t("Nombre y apellidos")}</span>
                <input
                  name="name"
                  required
                  placeholder={t("Escribe tu nombre")}
                />
              </label>
              <label>
                <span>{t("Teléfono")}</span>
                <input
                  name="phone"
                  required
                  type="tel"
                  placeholder="Tu número de contacto"
                />
              </label>
              <label className="form-full">
                <span>
                  {t(
                    mode === "cita"
                      ? "Tratamiento"
                      : "¿Sobre qué necesitas información?",
                  )}
                </span>
                <select
                  key={`${mode}-${selected}`}
                  name="subject"
                  defaultValue={selected}
                >
                  <option value="">{t("Selecciona una opción")}</option>
                  {subjectOptions.map((option) => (
                    <option key={option} value={option}>
                      {t(option)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-full">
                <span>{t("Cuéntanos un poco más")}</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder={t(
                    mode === "cita"
                      ? "Disponibilidad, dudas o preferencias"
                      : "Tratamiento, financiación o consulta",
                  )}
                />
              </label>
              <label className="privacy-check form-full">
                <input type="checkbox" required />
                <span>
                  {t("Acepto que me contacten para gestionar mi solicitud.")}
                </span>
              </label>
              <button type="submit" className="submit-button form-full">
                {t("Enviar solicitud")} <ArrowIcon />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function LocationSection() {
  const { t } = useLanguage()
  return (
    <section className="location-section">
      <div className="location-map">
        <iframe
          title={t("Ubicación de DentalFort")}
          src="https://www.google.com/maps?q=Carrer%20de%20Roca%2025%2C%2008208%20Sabadell&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="location-copy">
        <p className="eyebrow">{t("En el corazón de Sabadell")}</p>
        <h2>
          {t("Estamos cerca.")}
          <br />
          <em>{t("Cuando nos necesites.")}</em>
        </h2>
        <p>
          {t(
            "A solo 20 km de Barcelona, nuestra clínica está preparada para recibir a toda la familia y atender también situaciones urgentes.",
          )}
        </p>
        <div className="location-facts">
          <div>
            <span>{t("Dirección")}</span>
            <strong>Carrer de Roca, 25</strong>
            <small>08208 Sabadell</small>
          </div>
          <div>
            <span>{t("Horario")}</span>
            <strong>10:00—13:00</strong>
            <small>17:00—20:00</small>
          </div>
        </div>
        <a className="location-call" href="tel:+34937160912">
          <span>{t("Llámanos")}</span>
          <strong>937 160 912</strong>
          <ArrowIcon />
        </a>
      </div>
    </section>
  )
}

function ContactPage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Contacto"
        title="Hablemos de tu"
        italic="sonrisa."
        image={dentalFamily}
      />
      <ContactForm />
      <LocationSection />
    </>
  )
}

function NotFoundPage() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>Esta página no está disponible.</h1>
      <Link to="/" className="text-link">
        Volver a Dentalfort <ArrowIcon />
      </Link>
    </section>
  )
}

function HomeRedirect() {
  return <Navigate to="/" replace />
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "*", Component: HomeRedirect },
    ],
  },
])
