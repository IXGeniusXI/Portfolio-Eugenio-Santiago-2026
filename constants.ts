
import { Project, Product } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'STILLNESS IN BERLIN',
    category: 'PHOTOGRAPHY',
    // Fix: provide localized description object for p1 as required by the Project type
    description: {
      EN: 'A study of architectural silence in modern Berlin during the early morning hours.',
      PT: 'Um estudo do silêncio arquitetônico na Berlim moderna durante as primeiras horas da manhã.',
      DE: 'Eine Studie über architektonische Stille im modernen Berlin in den frühen Morgenstunden.',
      ES: 'Un estudio del silencio arquitetônico en el Berlín moderno durante las primeras horas de la mañana.',
      IT: 'Uno studio sul silenzio architettonico nella Berlino moderna durante le prime ore del mattino.'
    },
    date: '09.01.2025',
    tags: ['MINIMALISM', 'URBAN', 'ARCHITECTURE'],
    images: [
      'https://picsum.photos/seed/berlin1/1200/800',
      'https://picsum.photos/seed/berlin2/1200/800',
      'https://picsum.photos/seed/berlin3/1200/800'
    ]
  },
  {
    id: 'p2',
    title: 'ABSTRACT GEOMETRY',
    category: 'DIGITAL ART',
    // Fix: provide localized description object for p2 as required by the Project type
    description: {
      EN: 'Exploration of geometric patterns through algorithmic generation.',
      PT: 'Exploração de padrões geométricos através de geração algorítmica.',
      DE: 'Erkundung geometrischer Muster durch algorithmische Generierung.',
      ES: 'Exploración de patrones geométricos mediante generación algorítmica.',
      IT: 'Esplorazione di pattern geometrici attraverso la generazione algoritmica.'
    },
    date: '15.12.2024',
    tags: ['GEOMETRIC', 'GENERATIVE', 'BLACK & WHITE'],
    images: ['https://picsum.photos/seed/geo1/1200/800']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'pr1',
    // Fix: provide localized name object for pr1 as required by the Product type
    name: { 
      EN: 'Untitled #01 Print', 
      PT: 'Impressão Sem Título #01', 
      DE: 'Ohne Titel #01 Druck', 
      ES: 'Lámina Sin Título #01', 
      IT: 'Stampa Senza Titolo #01' 
    },
    price: 150.00,
    // Fix: provide localized description object for pr1 as required by the Product type
    description: { 
      EN: 'Limited edition high-quality print on museum-grade paper.',
      PT: 'Impressão de alta qualidade em edição limitada em papel de museu.',
      DE: 'Limitierte Auflage hochwertiger Druck auf Museumsqualitätspapier.',
      ES: 'Lámina de alta calidad en edición limitada sobre papel de museo.',
      IT: 'Stampa di alta qualità in edição limitata su carta museale.'
    },
    // Fix: Added missing technique property (localized)
    technique: { 
      EN: 'Giclée Print', 
      PT: 'Impressão Giclée', 
      DE: 'Giclée-Druck', 
      ES: 'Impresión Giclée', 
      IT: 'Stampa Giclée' 
    },
    // Fix: Added missing year property
    year: '2024',
    // Fix: Added missing edition property
    edition: '1/50',
    image: 'https://picsum.photos/seed/print1/600/600'
  },
  {
    id: 'pr2',
    // Fix: provide localized name object for pr2 as required by the Product type
    name: { 
      EN: 'Berlin Silence #04', 
      PT: 'Berlin Silêncio #04', 
      DE: 'Berliner Stille #04', 
      ES: 'Berlín Silencio #04', 
      IT: 'Berlino Silenzio #04' 
    },
    price: 320.00,
    // Fix: provide localized description object for pr2 as required by the Product type
    description: { 
      EN: 'Signed original photograph from the Berlin series.',
      PT: 'Fotografia original assinada da série Berlim.',
      DE: 'Signierte Originalfotografie aus der Berlin-Serie.',
      ES: 'Fotografía original firmada de la serie Berlín.',
      IT: 'Fotografia originale firmata della serie Berlino.'
    },
    // Fix: Added missing technique property (localized)
    technique: { 
      EN: 'Fine Art Photography', 
      PT: 'Fotografia Fine Art', 
      DE: 'Fine-Art-Fotografie', 
      ES: 'Fotografía Fine Art', 
      IT: 'Fotografia Fine Art' 
    },
    // Fix: Added missing year property
    year: '2023',
    // Fix: Added missing edition property
    edition: 'Original',
    image: 'https://picsum.photos/seed/print2/600/600'
  }
];
