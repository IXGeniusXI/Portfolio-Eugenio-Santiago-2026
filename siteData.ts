
import { Project, Product, Language, Experiment } from './types';

export const TRANSLATIONS = {
  EN: {
    bio: "Eugenio Santiago is a designer and visual artist who works with interdisciplinarity as the pivot of his work. With works in advertising, fashion and design, he flirts with the world of arts as a contemporary artist. Based in Berlin, Germany, he has a background in product design, journalism, social communication, visual arts, new technologies and art. In his spare time, he designs furniture and creates dysfunctional objects for everyday use.",
    available: "AVAILABLE FOR PROJECTS • LET'S TALK.",
    nav: { info: "INFO", work: "WORK", trials: "TRIALS", shop: "SHOP", contact: "CONTACT" },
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
    footer: "ALL RIGHTS RESERVED"
  },
  PT: {
    bio: "Eugenio Santiago é um designer e artista visual que utiliza a interdisciplinaridade como o pivô de seu trabalho. Com trabalhos em publicidade, moda e design, ele flerta com o mundo das artes como um artista contemporâneo. Baseado em Berlim, Alemanha, possui formação em design de produto, jornalismo, comunicação social, artes visuais, novas tecnologias e arte. Em seu tempo livre, desenha móveis e cria objetos disfuncionais para o uso cotidiano.",
    available: "DISPONÍVEL PARA PROJETOS • VAMOS CONVERSAR.",
    nav: { info: "INFO", work: "TRABALHOS", trials: "EXPERIMENTOS", shop: "LOJA", contact: "CONTATO" },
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
    footer: "TODOS OS DIREITOS RESERVADOS"
  },
  DE: {
    bio: "Eugenio Santiago ist ein Designer und bildender Künstler, der Interdisziplinarität als Dreh- und Angelpunkt seiner Arbeit nutzt. Mit Arbeiten in Werbung, Mode und Design liebäugelt er als zeitgenössischer Künstler mit der Welt der Kunst. Er lebt in Berlin, Deutschland, und hat einen Hintergrund in Produktdesign, Journalismus, sozialer Kommunikation, bildender Kunst, neuen Technologien und Kunst. In seiner Freizeit entwirft er Möbel und schafft dysfunktionale Objekte für den täglichen Gebrauch.",
    available: "VERFÜGBAR FÜR PROJEKTE • LASS UNS REDEN.",
    nav: { info: "INFO", work: "WERKE", trials: "VERSUCHE", shop: "SHOP", contact: "KONTAKT" },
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
    footer: "ALLE RECHTE VORBEHALTEN"
  },
  ES: {
    bio: "Eugenio Santiago es un diseñador y artista visual que trabaja con la interdisciplinariedad como eje de su obra. Con trabajos en publicidad, moda y diseño, coquetea con el mundo de las artes como artista contemporáneo. Radicado en Berlín, Alemania, tiene formación en diseño de productos, periodismo, comunicación social, artes visuales, nuevas tecnologías y arte. En su tiempo libre diseña muebles y crea objetos disfuncionales para el uso diario.",
    available: "DISPONIBLE PARA PROYECTOS • HABLEMOS.",
    nav: { info: "INFO", work: "TRABAJOS", trials: "ENSAYOS", shop: "TIENDA", contact: "CONTACTO" },
    shop: { 
      title: "COLECCIÓN", 
      cart: "CARRITO", 
      buy: "AÑADIR", 
      total: "TOTAL", 
      pay: "PAGAR CON STRIPE", 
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
    footer: "TODOS LOS DERECHOS RESERVADOS"
  },
  IT: {
    bio: "Eugenio Santiago è un designer e artista visivo che utilizza l'interdisciplinarietà come perno del suo lavoro. Con lavori in pubblicità, moda e design, flirta con il mondo delle arti come artista contemporaneo. Residente a Berlino, in Germania, ha una formazione in design del prodotto, giornalismo, comunicazione sociale, arti visive, nuove tecnologie e arte. Nel tempo libero progetta mobili e crea oggetti disfunzionali per l'uso quotidiano.",
    available: "DISPONIBILE PER PROGETTI • PARLIAMO.",
    nav: { info: "INFO", work: "LAVORI", trials: "PROVE", shop: "NEGOZIO", contact: "CONTATTO" },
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
      ES: 'Un estudio del silencio arquitectónico en el Berlín moderno durante las primeras horas de la mañana.',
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
      ES: 'Una serie de objetos cotidianos reimaginados con geometrías imposibles o poco prácticas.',
      IT: 'Una serie di oggetti quotidiani reimmaginati con geometrie impossibili o poco pratiche.'
    },
    date: '20.02.2025',
    tags: ['furniture', 'product', 'design', '3d'],
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 'p4',
    title: 'MONOCHROME SERIES',
    category: 'PHOTOGRAPHY',
    description: {
      EN: 'Black and white explorations of light, shadow, and texture in urban environments.',
      PT: 'Explorações em preto e branco de luz, sombra e textura em ambientes urbanos.',
      DE: 'Schwarz-Weiß-Erkundungen von Licht, Schatten und Textur in urbanen Umgebungen.',
      ES: 'Exploraciones en blanco y negro de luz, sombra y textura en entornos urbanos.',
      IT: 'Esplorazioni in bianco e nero di luce, ombra e texture in ambienti urbani.'
    },
    date: '03.11.2024',
    tags: ['art', 'photography', 'online'],
    images: [
      'https://images.unsplash.com/photo-1546726747-cd21b3a99e3a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 'p5',
    title: 'VITRA IDENTITY',
    category: 'BRAND IDENTITY',
    description: {
      EN: 'Visual identity system developed for Vitra\'s 2024 exhibition program.',
      PT: 'Sistema de identidade visual desenvolvido para o programa de exposições 2024 da Vitra.',
      DE: 'Visuelles Identitätssystem für das Ausstellungsprogramm 2024 von Vitra.',
      ES: 'Sistema de identidad visual desarrollado para el programa de exposiciones 2024 de Vitra.',
      IT: 'Sistema di identità visiva sviluppato per il programma espositivo 2024 di Vitra.'
    },
    date: '18.06.2024',
    tags: ['branding', 'design', 'concept'],
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 'p6',
    title: 'SPATIAL TENSION',
    category: 'INSTALLATION',
    description: {
      EN: 'Site-specific installation exploring the tension between architectural space and human scale.',
      PT: 'Instalação site-specific explorando a tensão entre espaço arquitetônico e escala humana.',
      DE: 'Ortsspezifische Installation, die die Spannung zwischen architektonischem Raum und menschlichem Maßstab erforscht.',
      ES: 'Instalación site-specific que explora la tensión entre el espacio arquitectónico y la escala humana.',
      IT: 'Installazione site-specific che esplora la tensione tra spazio architettonico e scala umana.'
    },
    date: '22.09.2024',
    tags: ['art', 'concept', '3d'],
    images: [
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 'p7',
    title: 'EDITORIAL SYSTEMS',
    category: 'EDITORIAL DESIGN',
    description: {
      EN: 'Typographic and layout systems for independent publishing projects.',
      PT: 'Sistemas tipográficos e de layout para projetos de publicação independente.',
      DE: 'Typografische und Layout-Systeme für unabhängige Verlagsprojekte.',
      ES: 'Sistemas tipográficos y de maquetación para proyectos de publicación independiente.',
      IT: 'Sistemi tipografici e di layout per progetti editoriali indipendenti.'
    },
    date: '05.03.2024',
    tags: ['design', 'concept', 'website'],
    images: [
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=1200'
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
  },
  {
    id: 'exp4',
    title: { EN: "NOISE FIELD #02", PT: "CAMPO DE RUÍDO #02", DE: "RAUSCHFELD #02", ES: "CAMPO DE RUIDO #02", IT: "CAMPO DI RUMORE #02" },
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    description: { EN: "Perlin noise visualizations at varying scales.", PT: "Visualizações de ruído Perlin em escalas variadas.", DE: "Perlin-Rausch-Visualisierungen in verschiedenen Maßstäben.", ES: "Visualizaciones de ruido Perlin a escalas variables.", IT: "Visualizzazioni di rumore Perlin a scale variabili." }
  },
  {
    id: 'exp5',
    title: { EN: "MATERIAL STUDY", PT: "ESTUDO DE MATERIAL", DE: "MATERIALSTUDIE", ES: "ESTUDIO DE MATERIAL", IT: "STUDIO MATERIALE" },
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=800",
    description: { EN: "Digital textures mimicking organic surfaces.", PT: "Texturas digitais imitando superfícies orgânicas.", DE: "Digitale Texturen, die organische Oberflächen nachahmen.", ES: "Texturas digitales que imitan superficies orgánicas.", IT: "Texture digitali che imitano superfici organiche." }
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
      IT: 'Stampa di alta qualità in edizione limitata su carta museale.'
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
    description: { EN: 'Long exposure photography of Potsdamer Platz.', PT: 'Fotografia de longa exposição da Potsdamer Platz.', DE: 'Langzeitfotografie vom Potsdamer Platz.', ES: 'Fotografía de larga exposición de Potsdamer Platz.', IT: 'Fotografia a lunga esposizione di Potsdamer Platz.' },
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
