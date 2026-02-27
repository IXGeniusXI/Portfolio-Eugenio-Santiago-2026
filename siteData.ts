
import { Project, Product, Language, Experiment } from './types';

export const TRANSLATIONS = {
  EN: {
    bio: "José Eugênio Soares Santiago is a doctoral researcher at Leipzig University and a designer and visual artist whose practice pivots on interdisciplinarity. His thesis — The Design of 'Expressopersocognitiva': How the Aesthetics of Synthetic Empathy and Alignment in Generative AIs Redefine Intellectual Autonomy in the 21st Century — examines how generative AI systems reshape human intellectual autonomy through synthetic empathy. With over two decades of professional practice in visual communication, art direction, and brand identity, and former lecturer at PUC Campinas and IPEP (Aesthetics, Graphic Design, Packaging Design, Multimedia Production), his interdisciplinary interests span visual semiotics, media theory, philosophy of mind, and the aesthetics of technology. Based between Leipzig and Berlin, he designs furniture and creates dysfunctional objects in his spare time.",
    available: "AVAILABLE FOR PROJECTS & ACADEMIC COLLABORATION • LET'S TALK.",
    nav: { info: "INFO", work: "WORK", research: "RESEARCH", trials: "TRIALS", shop: "SHOP", contact: "CONTACT" },
    shop: { 
      title: "COLLECTION", 
      cart: "CART", 
      buy: "ADD TO CART", 
      total: "TOTAL", 
      pay: "PAY WITH STRIPE", 
      secure: "SECURE CHECKOUT", 
      summary: "ORDER SUMMARY",
      tech: "TECHNIQUE",
      year: "YEAR",
      edition: "EDITION",
      shipping: "SHIPPING INFORMATION",
      payment: "PAYMENT METHOD",
      fullName: "FULL NAME",
      email: "EMAIL ADDRESS",
      address: "SHIPPING ADDRESS",
      city: "CITY",
      country: "COUNTRY",
      card: "CREDIT CARD",
      paypal: "PAYPAL",
      process: "PROCESS ORDER",
      thanks: "THANK YOU FOR YOUR ORDER",
      confirmation: "A confirmation email has been sent."
    },
    contact: { title: "CONTACT / INQUIRIES", name: "FULL NAME", email: "EMAIL", subject: "SUBJECT", message: "MESSAGE", send: "SEND MESSAGE", success: "MESSAGE SENT" },
    meta: { timeline: "TIMELINE", system: "SYSTEM", network: "NETWORK", index: "INDEX", filter: "FILTERS", context: "CONTEXT" },
    research: {
      title: "DOCTORAL RESEARCH",
      institution: "LEIPZIG UNIVERSITY",
      thesisLabel: "THESIS",
      thesisTitle: "The Design of 'Expressopersocognitiva': How the Aesthetics of Synthetic Empathy and Alignment in Generative AIs Redefine Intellectual Autonomy in the 21st Century",
      thesisTitleOriginal: "O Design da 'Expressopersocognitiva': Como a Estética da Empatia Sintética e o Alinhamento em IAs Generativas Redefinem a Autonomia Intelectual no Século XXI",
      abstract: "This research examines how generative artificial intelligence systems — through their aesthetic outputs and embedded alignment mechanisms — reshape the conditions under which human intellectual autonomy is exercised, introducing a new category of synthetic empathy as a structuring force in cognitive and communicative experience.",
      areasLabel: "RESEARCH AREAS",
      areas: ["Visual Semiotics", "Media Theory", "Philosophy of Mind", "Aesthetics of Technology", "Synthetic Empathy", "AI Alignment", "Generative Systems"],
      teachingLabel: "TEACHING EXPERIENCE",
      teaching: "Former lecturer at Pontifícia Universidade Católica de Campinas (PUC Campinas) and Faculdades Integradas IPEP — courses in Aesthetics, Graphic Design, Packaging Design, and Multimedia Production.",
      practiceLabel: "PROFESSIONAL PRACTICE",
      practice: "Over two decades of professional practice in visual communication, art direction, and brand identity across advertising, fashion, and design.",
      keywordsLabel: "KEYWORDS",
      keywords: ["Expressopersocognitiva", "Synthetic Empathy", "Generative AI", "Intellectual Autonomy", "Aesthetic Alignment", "Cognitive Experience"]
    },
    footer: "ALL RIGHTS RESERVED"
  },
  PT: {
    bio: "José Eugênio Soares Santiago é pesquisador doutoral na Universidade de Leipzig e designer e artista visual cuja prática se articula pela interdisciplinaridade. Sua tese — O Design da 'Expressopersocognitiva': Como a Estética da Empatia Sintética e o Alinhamento em IAs Generativas Redefinem a Autonomia Intelectual no Século XXI — investiga como sistemas de IA generativa reconfiguram a autonomia intelectual humana por meio da empatia sintética. Com mais de duas décadas de prática profissional em comunicação visual, direção de arte e identidade de marca, e ex-docente na PUC Campinas e IPEP (Estética, Design Gráfico, Design de Embalagem, Produção Multimídia), seus interesses interdisciplinares abrangem semiótica visual, teoria da mídia, filosofia da mente e estética da tecnologia. Baseado entre Leipzig e Berlim, desenha móveis e cria objetos disfuncionais em seu tempo livre.",
    available: "DISPONÍVEL PARA PROJETOS E COLABORAÇÃO ACADÊMICA • VAMOS CONVERSAR.",
    nav: { info: "INFO", work: "TRABALHOS", research: "PESQUISA", trials: "EXPERIMENTOS", shop: "LOJA", contact: "CONTATO" },
    shop: { 
      title: "COLEÇÃO", 
      cart: "CARRINHO", 
      buy: "ADICIONAR", 
      total: "TOTAL", 
      pay: "PAGAR COM STRIPE", 
      secure: "CHECKOUT SEGURO", 
      summary: "RESUMO DO PEDIDO",
      tech: "TÉCNICA",
      year: "ANO",
      edition: "TIRAGEM",
      shipping: "DADOS DE ENVIO",
      payment: "MÉTODO DE PAGAMENTO",
      fullName: "NOME COMPLETO",
      email: "ENDEREÇO DE E-MAIL",
      address: "ENDEREÇO DE ENTREGA",
      city: "CIDADE",
      country: "PAÍS",
      card: "CARTÃO DE CRÉDITO",
      paypal: "PAYPAL",
      process: "PROCESSAR PEDIDO",
      thanks: "OBRIGADO PELO SEU PEDIDO",
      confirmation: "Um e-mail de confirmação foi enviado."
    },
    contact: { title: "CONTATO / DÚVIDAS", name: "NOME COMPLETO", email: "E-MAIL", subject: "ASSUNTO", message: "MENSAGEM", send: "ENVIAR MENSAGEM", success: "MENSAGEM ENVIADA" },
    meta: { timeline: "CRONOLOGIA", system: "SISTEMA", network: "REDES", index: "ÍNDICE", filter: "FILTROS", context: "CONTEXTO" },
    research: {
      title: "PESQUISA DOUTORAL",
      institution: "UNIVERSIDADE DE LEIPZIG",
      thesisLabel: "TESE",
      thesisTitle: "O Design da 'Expressopersocognitiva': Como a Estética da Empatia Sintética e o Alinhamento em IAs Generativas Redefinem a Autonomia Intelectual no Século XXI",
      thesisTitleOriginal: "O Design da 'Expressopersocognitiva': Como a Estética da Empatia Sintética e o Alinhamento em IAs Generativas Redefinem a Autonomia Intelectual no Século XXI",
      abstract: "Esta pesquisa examina como sistemas de inteligência artificial generativa — por meio de suas produções estéticas e mecanismos de alinhamento incorporados — reconfiguram as condições sob as quais a autonomia intelectual humana é exercida, introduzindo uma nova categoria de empatia sintética como força estruturante na experiência cognitiva e comunicativa.",
      areasLabel: "ÁREAS DE PESQUISA",
      areas: ["Semiótica Visual", "Teoria da Mídia", "Filosofia da Mente", "Estética da Tecnologia", "Empatia Sintética", "Alinhamento de IA", "Sistemas Generativos"],
      teachingLabel: "EXPERIÊNCIA DOCENTE",
      teaching: "Ex-docente na Pontifícia Universidade Católica de Campinas (PUC Campinas) e Faculdades Integradas IPEP — disciplinas de Estética, Design Gráfico, Design de Embalagem e Produção Multimídia.",
      practiceLabel: "PRÁTICA PROFISSIONAL",
      practice: "Mais de duas décadas de prática profissional em comunicação visual, direção de arte e identidade de marca em publicidade, moda e design.",
      keywordsLabel: "PALAVRAS-CHAVE",
      keywords: ["Expressopersocognitiva", "Empatia Sintética", "IA Generativa", "Autonomia Intelectual", "Alinhamento Estético", "Experiência Cognitiva"]
    },
    footer: "TODOS OS DIREITOS RESERVADOS"
  },
  DE: {
    bio: "José Eugênio Soares Santiago ist Doktorand an der Universität Leipzig sowie Designer und bildender Künstler, dessen Praxis auf Interdisziplinarität basiert. Seine Dissertation — Das Design der 'Expressopersocognitiva': Wie die Ästhetik der synthetischen Empathie und das Alignment in generativen KIs die intellektuelle Autonomie im 21. Jahrhundert neu definieren — untersucht, wie generative KI-Systeme die menschliche intellektuelle Autonomie durch synthetische Empathie umgestalten. Mit über zwei Jahrzehnten Berufserfahrung in visueller Kommunikation, Art Direction und Markenidentität sowie als ehemaliger Dozent an der PUC Campinas und IPEP (Ästhetik, Grafikdesign, Verpackungsdesign, Multimedia-Produktion) umfassen seine interdisziplinären Interessen visuelle Semiotik, Medientheorie, Philosophie des Geistes und Ästhetik der Technologie. Er lebt zwischen Leipzig und Berlin und entwirft in seiner Freizeit Möbel und dysfunktionale Objekte.",
    available: "VERFÜGBAR FÜR PROJEKTE & AKADEMISCHE ZUSAMMENARBEIT • LASS UNS REDEN.",
    nav: { info: "INFO", work: "WERKE", research: "FORSCHUNG", trials: "VERSUCHE", shop: "SHOP", contact: "KONTAKT" },
    shop: { 
      title: "KOLLEKTION", 
      cart: "WARENKORB", 
      buy: "KAUFEN", 
      total: "SUMME", 
      pay: "MIT STRIPE BEZAHLEN", 
      secure: "SICHERER CHECKOUT", 
      summary: "BESTELLÜBERSICHT",
      tech: "TECHNIK",
      year: "JAHR",
      edition: "AUFLAGE",
      shipping: "VERSANDINFORMATIONEN",
      payment: "ZAHLUNGSMETHODE",
      fullName: "VOLLSTÄNDIGER NAME",
      email: "E-MAIL ADRESSE",
      address: "LIEFERADRESSE",
      city: "STADT",
      country: "LAND",
      card: "KREDITKARTE",
      paypal: "PAYPAL",
      process: "BESTELLUNG ABSCHLIEẞEN",
      thanks: "VIELEN DANK FÜR IHRE BESTELLUNG",
      confirmation: "Eine Bestätigungs-E-Mail wurde gesendet."
    },
    contact: { title: "KONTAKT / ANFRAGEN", name: "VOLLSTÄNDIGER NAME", email: "E-MAIL", subject: "BETREFF", message: "NACHRICHT", send: "NACHRICHT SENDEN", success: "NACHRICHT GESENDET" },
    meta: { timeline: "ZEITPLAN", system: "SYSTEM", network: "NETZWERK", index: "INDEX", filter: "FILTER", context: "KONTEXT" },
    research: {
      title: "DOKTORARBEIT",
      institution: "UNIVERSITÄT LEIPZIG",
      thesisLabel: "DISSERTATION",
      thesisTitle: "Das Design der 'Expressopersocognitiva': Wie die Ästhetik der synthetischen Empathie und das Alignment in generativen KIs die intellektuelle Autonomie im 21. Jahrhundert neu definieren",
      thesisTitleOriginal: "O Design da 'Expressopersocognitiva': Como a Estética da Empatia Sintética e o Alinhamento em IAs Generativas Redefinem a Autonomia Intelectual no Século XXI",
      abstract: "Diese Forschung untersucht, wie generative Systeme der künstlichen Intelligenz — durch ihre ästhetischen Outputs und eingebetteten Alignment-Mechanismen — die Bedingungen umgestalten, unter denen menschliche intellektuelle Autonomie ausgeübt wird, und eine neue Kategorie synthetischer Empathie als strukturierende Kraft in der kognitiven und kommunikativen Erfahrung einführen.",
      areasLabel: "FORSCHUNGSBEREICHE",
      areas: ["Visuelle Semiotik", "Medientheorie", "Philosophie des Geistes", "Ästhetik der Technologie", "Synthetische Empathie", "KI-Alignment", "Generative Systeme"],
      teachingLabel: "LEHRERFAHRUNG",
      teaching: "Ehemaliger Dozent an der Pontifícia Universidade Católica de Campinas (PUC Campinas) und Faculdades Integradas IPEP — Kurse in Ästhetik, Grafikdesign, Verpackungsdesign und Multimedia-Produktion.",
      practiceLabel: "BERUFSPRAXIS",
      practice: "Über zwei Jahrzehnte Berufserfahrung in visueller Kommunikation, Art Direction und Markenidentität in Werbung, Mode und Design.",
      keywordsLabel: "SCHLÜSSELWÖRTER",
      keywords: ["Expressopersocognitiva", "Synthetische Empathie", "Generative KI", "Intellektuelle Autonomie", "Ästhetisches Alignment", "Kognitive Erfahrung"]
    },
    footer: "ALLE RECHTE VORBEHALTEN"
  },
  ES: {
    bio: "José Eugênio Soares Santiago es investigador doctoral en la Universidad de Leipzig y diseñador y artista visual cuya práctica se articula en la interdisciplinariedad. Su tesis — El Diseño de la 'Expressopersocognitiva': Cómo la Estética de la Empatía Sintética y el Alineamiento en IAs Generativas Redefinen la Autonomía Intelectual en el Siglo XXI — examina cómo los sistemas de IA generativa reconfiguran la autonomía intelectual humana a través de la empatía sintética. Con más de dos décadas de práctica profesional en comunicación visual, dirección de arte e identidad de marca, y ex docente en PUC Campinas e IPEP (Estética, Diseño Gráfico, Diseño de Embalaje, Producción Multimedia), sus intereses interdisciplinarios abarcan semiótica visual, teoría de medios, filosofía de la mente y estética de la tecnología. Radicado entre Leipzig y Berlín, diseña muebles y crea objetos disfuncionales en su tiempo libre.",
    available: "DISPONIBLE PARA PROYECTOS Y COLABORACIÓN ACADÉMICA • HABLEMOS.",
    nav: { info: "INFO", work: "TRABAJOS", research: "INVESTIGACIÓN", trials: "ENSAYOS", shop: "TIENDA", contact: "CONTACTO" },
    shop: { 
      title: "COLECCIÓN", 
      cart: "CARRITO", 
      buy: "AÑADIR", 
      total: "TOTAL", 
      pay: "PAGAR COM STRIPE", 
      secure: "PAGO SEGURO", 
      summary: "RESUMEN",
      tech: "TÉCNICA",
      year: "AÑO",
      edition: "TIRADA",
      shipping: "INFORMACIÓN DE ENVÍO",
      payment: "MÉTODO DE PAGO",
      fullName: "NOMBRE COMPLETO",
      email: "CORREO ELECTRÓNICO",
      address: "DIRECCIÓN DE ENVÍO",
      city: "CIUDAD",
      country: "PAÍS",
      card: "TARJETA DE CRÉDITO",
      paypal: "PAYPAL",
      process: "PROCESAR PEDIDO",
      thanks: "GRACIAS POR TU PEDIDO",
      confirmation: "Se ha enviado un correo de confirmación."
    },
    contact: { title: "CONTACTO / CONSULTAS", name: "NOMBRE COMPLETO", email: "CORREO", subject: "ASUNTO", message: "MENSAJE", send: "ENVIAR MENSAJE", success: "MENSAJE ENVIADO" },
    meta: { timeline: "CRONOLOGÍA", system: "SISTEMA", network: "REDES", index: "ÍNDICE", filter: "FILTROS", context: "CONTEXTO" },
    research: {
      title: "INVESTIGACIÓN DOCTORAL",
      institution: "UNIVERSIDAD DE LEIPZIG",
      thesisLabel: "TESIS",
      thesisTitle: "El Diseño de la 'Expressopersocognitiva': Cómo la Estética de la Empatía Sintética y el Alineamiento en IAs Generativas Redefinen la Autonomía Intelectual en el Siglo XXI",
      thesisTitleOriginal: "O Design da 'Expressopersocognitiva': Como a Estética da Empatia Sintética e o Alinhamento em IAs Generativas Redefinem a Autonomia Intelectual no Século XXI",
      abstract: "Esta investigación examina cómo los sistemas de inteligencia artificial generativa — a través de sus producciones estéticas y mecanismos de alineamiento incorporados — reconfiguran las condiciones bajo las cuales se ejerce la autonomía intelectual humana, introduciendo una nueva categoría de empatía sintética como fuerza estructurante en la experiencia cognitiva y comunicativa.",
      areasLabel: "ÁREAS DE INVESTIGACIÓN",
      areas: ["Semiótica Visual", "Teoría de Medios", "Filosofía de la Mente", "Estética de la Tecnología", "Empatía Sintética", "Alineamiento de IA", "Sistemas Generativos"],
      teachingLabel: "EXPERIENCIA DOCENTE",
      teaching: "Ex docente en la Pontifícia Universidade Católica de Campinas (PUC Campinas) y Faculdades Integradas IPEP — cursos de Estética, Diseño Gráfico, Diseño de Embalaje y Producción Multimedia.",
      practiceLabel: "PRÁCTICA PROFESIONAL",
      practice: "Más de dos décadas de práctica profesional en comunicación visual, dirección de arte e identidad de marca en publicidad, moda y diseño.",
      keywordsLabel: "PALABRAS CLAVE",
      keywords: ["Expressopersocognitiva", "Empatía Sintética", "IA Generativa", "Autonomía Intelectual", "Alineamiento Estético", "Experiencia Cognitiva"]
    },
    footer: "TODOS LOS DERECHOS RESERVADOS"
  },
  IT: {
    bio: "José Eugênio Soares Santiago è ricercatore dottorale presso l'Università di Lipsia e designer e artista visivo la cui pratica si articola sull'interdisciplinarietà. La sua tesi — Il Design della 'Expressopersocognitiva': Come l'Estetica dell'Empatia Sintetica e l'Allineamento nelle IA Generative Ridefiniscono l'Autonomia Intellettuale nel XXI Secolo — esamina come i sistemi di IA generativa riconfigurano l'autonomia intellettuale umana attraverso l'empatia sintetica. Con oltre due decenni di pratica professionale in comunicazione visiva, art direction e identità di marca, ed ex docente alla PUC Campinas e IPEP (Estetica, Graphic Design, Packaging Design, Produzione Multimediale), i suoi interessi interdisciplinari spaziano dalla semiotica visiva alla teoria dei media, dalla filosofia della mente all'estetica della tecnologia. Residente tra Lipsia e Berlino, progetta mobili e crea oggetti disfunzionali nel tempo libero.",
    available: "DISPONIBILE PER PROGETTI E COLLABORAZIONE ACCADEMICA • PARLIAMO.",
    nav: { info: "INFO", work: "LAVORI", research: "RICERCA", trials: "PROVE", shop: "NEGOZIO", contact: "CONTATTO" },
    shop: { 
      title: "COLLEZIONE", 
      cart: "CARRELLO", 
      buy: "AGGIUNGI", 
      total: "TOTALE", 
      pay: "PAGA CON STRIPE", 
      secure: "PAGAMENTO SICURO", 
      summary: "RIEPILOGO ORDINE",
      tech: "TECNICA",
      year: "ANNO",
      edition: "TIRATURA",
      shipping: "DATI DI SPEDIZIONE",
      payment: "METODO DI PAGAMENTO",
      fullName: "NOME COMPLETO",
      email: "INDIRIZZO EMAIL",
      address: "INDIRIZZO DI SPEDIZIONE",
      city: "CITTÀ",
      country: "PAESE",
      card: "CARTA DI CREDITO",
      paypal: "PAYPAL",
      process: "PROCEDI ALL'ORDINE",
      thanks: "GRAZIE PER IL TUO ORDINE",
      confirmation: "È stata inviata un'email di conferma."
    },
    contact: { title: "CONTATTO / RICHIESTE", name: "NOME COMPLETO", email: "EMAIL", subject: "OGGETTO", message: "MESSAGGIO", send: "INVIA MESSAGGIO", success: "MESSAGGIO INVIATO" },
    meta: { timeline: "TIMELINE", system: "SISTEMA", network: "NETWORK", index: "INDICE", filter: "FILTRI", context: "CONTESTO" },
    research: {
      title: "RICERCA DOTTORALE",
      institution: "UNIVERSITÀ DI LIPSIA",
      thesisLabel: "TESI",
      thesisTitle: "Il Design della 'Expressopersocognitiva': Come l'Estetica dell'Empatia Sintetica e l'Allineamento nelle IA Generative Ridefiniscono l'Autonomia Intellettuale nel XXI Secolo",
      thesisTitleOriginal: "O Design da 'Expressopersocognitiva': Como a Estética da Empatia Sintética e o Alinhamento em IAs Generativas Redefinem a Autonomia Intelectual no Século XXI",
      abstract: "Questa ricerca esamina come i sistemi di intelligenza artificiale generativa — attraverso le loro produzioni estetiche e i meccanismi di allineamento incorporati — riconfigurano le condizioni in cui l'autonomia intellettuale umana viene esercitata, introducendo una nuova categoria di empatia sintetica come forza strutturante nell'esperienza cognitiva e comunicativa.",
      areasLabel: "AREE DI RICERCA",
      areas: ["Semiotica Visiva", "Teoria dei Media", "Filosofia della Mente", "Estetica della Tecnologia", "Empatia Sintetica", "Allineamento IA", "Sistemi Generativi"],
      teachingLabel: "ESPERIENZA DIDATTICA",
      teaching: "Ex docente presso la Pontifícia Universidade Católica de Campinas (PUC Campinas) e Faculdades Integradas IPEP — corsi di Estetica, Graphic Design, Packaging Design e Produzione Multimediale.",
      practiceLabel: "PRATICA PROFESSIONALE",
      practice: "Oltre due decenni di pratica professionale in comunicazione visiva, art direction e identità di marca in pubblicità, moda e design.",
      keywordsLabel: "PAROLE CHIAVE",
      keywords: ["Expressopersocognitiva", "Empatia Sintetica", "IA Generativa", "Autonomia Intellettuale", "Allineamento Estetico", "Esperienza Cognitiva"]
    },
    footer: "TUTTI I DIRITTI RISERVATI"
  }
};

export const PROJECTS: Project[] = [
  {
    id: 'p0',
    title: 'OBJ CASE STUDY',
    category: 'CONCEPT DESIGN',
    description: {
      EN: 'A comprehensive study of object geometry and material behavior in virtual spaces.',
      PT: 'Um estudo abrangente da geometria de objetos e comportamento de materiais em espaços virtuais.',
      DE: 'Eine umfassende Studie über Objektgeometrie und Materialverhalten in virtuellen Räumen.',
      ES: 'Un estudio exhaustivo de la geometría de los objetos y el comportamiento de los materiales en espacios virtuales.',
      IT: 'Uno studio completo della geometria degli oggetti e del comportamento dei materiali negli spazi virtuali.'
    },
    date: '25.02.2025',
    tags: ['concept', '3d', 'product', 'design'],
    images: [
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 'p1',
    title: 'STILLNESS IN BERLIN',
    category: 'PHOTOGRAPHY',
    description: {
      EN: 'A study of architectural silence in modern Berlin during the early morning hours.',
      PT: 'Um estudo do silêncio arquitetônico na Berlim moderna durante as primeiras horas da manhã.',
      DE: 'Eine Studie über architektonische Stille im modernen Berlin in den frühen Morgenstunden.',
      ES: 'Un estudo del silencio arquitectónico en el Berlín moderno durante las primeiras horas de la mañana.',
      IT: 'Uno studio sul silenzio architettonico nella Berlino moderna durante le prime ore del mattino.'
    },
    date: '09.01.2025',
    tags: ['art', 'online', 'design'],
    images: [
      'https://images.unsplash.com/photo-1599940824399-b87987cb9724?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 'p2',
    title: 'ABSTRACT GEOMETRY',
    category: 'DIGITAL ART',
    description: {
      EN: 'Exploration of geometric patterns through algorithmic generation.',
      PT: 'Exploração de padrões geométricos através de geração algorítmica.',
      DE: 'Erkundung geometrischer Muster durch algorithmische Generierung.',
      ES: 'Exploración de patrones geométricos mediante generación algorítmica.',
      IT: 'Esplorazione di pattern geometrici attraverso la generazione algoritmica.'
    },
    date: '15.12.2024',
    tags: ['art', 'concept', 'design', 'website'],
    images: [
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 'p3',
    title: 'DYSFUNCTIONAL OBJECTS',
    category: 'FURNITURE',
    description: {
      EN: 'A series of everyday objects re-imagined with impossible or impractical geometries.',
      PT: 'Uma série de objetos cotidianos reimaginados com geometrias impossíveis ou impraticáveis.',
      DE: 'Eine Serie von Alltagsgegenständen, neu interpretiert mit unmöglichen oder unpraktischen Geometrien.',
      ES: 'Una serie de objetos cotidianos reimaginados con geometrías impossíveis ou pouco práticas.',
      IT: 'Una serie di oggetti quotidiani reimmaginati con geometrie impossibili o poco pratiche.'
    },
    date: '20.02.2025',
    tags: ['furniture', 'product', 'design', '3d'],
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=1200'
    ]
  }
];

export const EXPERIMENTS: Experiment[] = [
  {
    id: 'exp1',
    title: { EN: "GLITCH STUDY #01", PT: "ESTUDO GLITCH #01", DE: "GLITCH STUDIE #01", ES: "ESTUDIO GLITCH #01", IT: "STUDIO GLITCH #01" },
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
    description: { EN: "Algorithmic distortion of geometric planes.", PT: "Distorção algorítmica de planos geométricos.", DE: "Algorithmische Verzerrung geometrischer Ebenen.", ES: "Distorsión algorítmica de planos geométricos.", IT: "Distorsione algoritmica di piani geometrici." }
  },
  {
    id: 'exp2',
    title: { EN: "COLOR TENSION", PT: "TENSÃO CROMÁTICA", DE: "FARBSPANNUNG", ES: "TENSIÓN CROMÁTICA", IT: "TENSIONE CROMATICA" },
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800",
    description: { EN: "Investigation of contrasting frequencies.", PT: "Investigação de frequências contrastantes.", DE: "Untersuchung kontrastierender Frequenzen.", ES: "Investigación de frecuencias contrastantes.", IT: "Indagine sulle frequenze contrastanti." }
  },
  {
    id: 'exp3',
    title: { EN: "AI INTERFACE", PT: "INTERFACE IA", DE: "KI SCHNITTSTELLE", ES: "INTERFAZ IA", IT: "INTERFACCIA IA" },
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
    description: { EN: "Digital transformation using Gemini models.", PT: "Transformação digital usando modelos Gemini.", DE: "Digitale Transformation mit Gemini-Modellen.", ES: "Transformación digital con modelos Gemini.", IT: "Trasformazione digitale con modelli Gemini." }
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'pr1',
    name: { EN: 'Untitled #01 Print', PT: 'Impressão Sem Título #01', DE: 'Ohne Titel #01 Druck', ES: 'Lámina Sin Título #01', IT: 'Stampa Senza Titolo #01' },
    price: 150.00,
    description: { 
      EN: 'Limited edition high-quality print on museum-grade paper.',
      PT: 'Impressão de alta qualidade em edição limitada em papel de museu.',
      DE: 'Limitierte Auflage hochwertiger Druck auf Museumsqualitätspapier.',
      ES: 'Lámina de alta calidad en edición limitada sobre papel de museo.',
      IT: 'Stampa di alta qualità in edição limitata su carta museale.'
    },
    technique: { EN: 'Giclée Print', PT: 'Impressão Giclée', DE: 'Giclée-Druck', ES: 'Impresión Giclée', IT: 'Stampa Giclée' },
    year: '2024',
    edition: '1/50',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pr2',
    name: { EN: 'Urban Silence', PT: 'Silêncio Urbano', DE: 'Urbane Stille', ES: 'Silencio Urbano', IT: 'Silenzio Urbano' },
    price: 320.00,
    description: { 
      EN: 'Signed original photograph from the Berlin series.',
      PT: 'Fotografia original assinada da série Berlim.',
      DE: 'Signierte Originalfotografie aus der Berlin-Serie.',
      ES: 'Fotografía original firmada de la serie Berlín.',
      IT: 'Fotografia originale firmata della serie Berlino.'
    },
    technique: { EN: 'Fine Art Photography', PT: 'Fotografia Fine Art', DE: 'Fine-Art-Fotografie', ES: 'Fotografía Fine Art', IT: 'Fotografia Fine Art' },
    year: '2023',
    edition: 'Original',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987cb9724?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pr3',
    name: { EN: 'Geometric Study #09', PT: 'Estudo Geométrico #09', DE: 'Geometrische Studie #09', ES: 'Estudio Geométrico #09', IT: 'Studio Geometrico #09' },
    price: 110.00,
    description: { EN: 'Risograph print in high contrast.', PT: 'Impressão risográfica em alto contraste.', DE: 'Risographie-Druck in hohem Kontrast.', ES: 'Impresión risográfica en alto contraste.', IT: 'Stampa risografica ad alto contrasto.' },
    technique: { EN: 'Risograph', PT: 'Risografia', DE: 'Risographie', ES: 'Risografía', IT: 'Risograph' },
    year: '2025',
    edition: '1/100',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pr4',
    name: { EN: 'Shadow & Form', PT: 'Sombra e Forma', DE: 'Schatten & Form', ES: 'Sombra y Forma', IT: 'Ombra e Forma' },
    price: 245.00,
    description: { EN: 'Monochrome exploration of urban shadows.', PT: 'Exploração monocromática de sombras urbanas.', DE: 'Monochrome Erkundung urbaner Schatten.', ES: 'Exploración monocromática de sombras urbanas.', IT: 'Esplorazione monocromatica di ombre urbane.' },
    technique: { EN: 'Analog Photography', PT: 'Fotografia Analógica', DE: 'Analoge Fotografie', ES: 'Fotografía Analógica', IT: 'Fotografia Analogica' },
    year: '2024',
    edition: '1/10',
    image: 'https://images.unsplash.com/photo-1546726747-cd21b3a99e3a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pr5',
    name: { EN: 'Minimalist Stool', PT: 'Banco Minimalista', DE: 'Minimalistischer Hocker', ES: 'Taburete Minimalista', IT: 'Sgabello Minimalista' },
    price: 850.00,
    description: { EN: 'Hand-crafted oak stool from the Dysfunctional series.', PT: 'Banco de carvalho feito à mão da série Disfuncional.', DE: 'Handgefertigter Eichenhocker aus der Dysfunctional-Serie.', ES: 'Taburete de roble hecho a mano de la serie Dysfunctional.', IT: 'Sgabello in quercia fatto a mano dalla serie Dysfunctional.' },
    technique: { EN: 'Sculptural Furniture', PT: 'Móveis Escultóricos', DE: 'Skulpturale Möbel', ES: 'Muebles Escultóricos', IT: 'Arredi Scultorei' },
    year: '2025',
    edition: 'Unique piece',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pr6',
    name: { EN: 'Redacted Memory', PT: 'Memória Redigida', DE: 'Bearbeitete Erinnerung', ES: 'Memoria Redactada', IT: 'Memoria Redatta' },
    price: 190.00,
    description: { EN: 'Mixed media on heavy archival paper.', PT: 'Mídia mista em papel de arquivo pesado.', DE: 'Mischtechnik auf schwerem Archivpapier.', ES: 'Técnicas mixtas sobre papel pesado de archivo.', IT: 'Tecnica mista su carta d\'archivio pesante.' },
    technique: { EN: 'Mixed Media', PT: 'Técnica Mista', DE: 'Mischtechnik', ES: 'Técnicas Mixtas', IT: 'Tecnica Mista' },
    year: '2024',
    edition: '1/25',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pr7',
    name: { EN: 'Abstract Sequence', PT: 'Sequência Abstrata', DE: 'Abstrakte Sequenz', ES: 'Secuencia Abstracta', IT: 'Sequenza Astratta' },
    price: 400.00,
    description: { EN: 'Large format canvas print of generative art.', PT: 'Impressão em tela de grande formato de arte generativa.', DE: 'Großformatiger Leinwanddruck generativer Kunst.', ES: 'Impresión en lienzo de gran formato de arte generativo.', IT: 'Stampa su tela di grande formato di arte generativa.' },
    technique: { EN: 'Digital on Canvas', PT: 'Digital sobre Tela', DE: 'Digital auf Leinwand', ES: 'Digital sobre Lienzo', IT: 'Digitale su Tela' },
    year: '2025',
    edition: '1/5',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pr8',
    name: { EN: 'Berlin Light', PT: 'Luz de Berlim', DE: 'Berliner Licht', ES: 'Luz de Berlín', IT: 'Luce di Berlino' },
    price: 350.00,
    description: { EN: 'Long exposure photography of Potsdamer Platz.', PT: 'Fotografia de longa exposição da Potsdamer Platz.', DE: 'Langzeitfotografie vom Potsdamer Platz.', ES: 'Fotografía de larga exposição de Potsdamer Platz.', IT: 'Fotografia a lunga esposizione di Potsdamer Platz.' },
    technique: { EN: 'Chromogenic Print', PT: 'Impressão Cromogênica', DE: 'Cromogener Druck', ES: 'Impresión Cromogénica', IT: 'Stampa Cromogenica' },
    year: '2023',
    edition: '1/15',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600'
  }
];

export const QUOTES = [
  "Form follows function, but art follows no one.",
  "Minimalism is not a lack of something, but a perfect amount of everything.",
  "Berlin is a city that is always becoming and never being.",
  "Silence is the most powerful architectural element.",
  "The error is the door to the experimental.",
  "Structure is the language of thought made visible."
];
