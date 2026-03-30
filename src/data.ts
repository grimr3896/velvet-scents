export type FragranceFamily = 'Floral' | 'Oriental' | 'Fresh' | 'Woody' | 'Fruity';

export interface ScentNotes {
  top: string[];
  middle: string[];
  base: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  family: FragranceFamily;
  price: number;
  rating: number;
  reviewCount: number;
  description: string;
  shortDescription: string;
  concentration: string;
  notes: ScentNotes;
  images: string[];
  sizes: { size: string; price: number }[];
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Rose Garden',
    brand: 'L\'Essence Privée',
    family: 'Floral',
    price: 2500,
    rating: 4.8,
    reviewCount: 124,
    shortDescription: 'A walk through a blooming morning garden.',
    description: 'Capturing the essence of a dew-kissed morning in a royal garden, Rose Garden opens with bright citrus notes before revealing a heart of pure Bulgarian rose.',
    concentration: 'Eau de Parfum',
    notes: {
      top: ['Bergamot', 'Pink Pepper'],
      middle: ['Damask Rose', 'Peony'],
      base: ['Sandalwood', 'White Musk']
    },
    images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '30ml', price: 1800 },
      { size: '50ml', price: 2500 },
      { size: '100ml', price: 4200 }
    ]
  },
  {
    id: '2',
    name: 'Jasmine Nights',
    brand: 'L\'Essence Privée',
    family: 'Floral',
    price: 3200,
    rating: 4.9,
    reviewCount: 89,
    shortDescription: 'The intoxicating mystery of midnight blooms.',
    description: 'A deeply sensual fragrance that celebrates the nocturnal beauty of Jasmine Sambac, balanced with fresh citrus and a lingering musk trail.',
    concentration: 'Extrait de Parfum',
    notes: {
      top: ['Lemon', 'Neroli'],
      middle: ['Jasmine Sambac', 'Tuberose'],
      base: ['Musk', 'Amber']
    },
    images: ['https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '30ml', price: 2200 },
      { size: '50ml', price: 3200 },
      { size: '100ml', price: 5400 }
    ]
  },
  {
    id: '3',
    name: 'Amber Dreams',
    brand: 'L\'Essence Privée',
    family: 'Oriental',
    price: 4500,
    rating: 4.7,
    reviewCount: 210,
    shortDescription: 'Golden warmth and exotic sweetness.',
    description: 'A rich, enveloping scent that combines precious saffron with the deep warmth of amber and the comforting sweetness of Madagascar vanilla.',
    concentration: 'Eau de Parfum',
    notes: {
      top: ['Saffron', 'Bergamot'],
      middle: ['Amber', 'Labdanum'],
      base: ['Vanilla', 'Benzoin']
    },
    images: ['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '50ml', price: 4500 },
      { size: '100ml', price: 6000 }
    ]
  },
  {
    id: '4',
    name: 'Spice Trail',
    brand: 'L\'Essence Privée',
    family: 'Oriental',
    price: 3800,
    rating: 4.6,
    reviewCount: 156,
    shortDescription: 'An adventurous journey through ancient markets.',
    description: 'A bold, spicy composition that leads with aromatic cardamom and settles into a complex base of dark oud and earthy patchouli.',
    concentration: 'Eau de Parfum',
    notes: {
      top: ['Cardamom', 'Cinnamon'],
      middle: ['Oud', 'Rose'],
      base: ['Patchouli', 'Leather']
    },
    images: ['https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '50ml', price: 3800 },
      { size: '100ml', price: 5200 }
    ]
  },
  {
    id: '5',
    name: 'Ocean Breeze',
    brand: 'L\'Essence Privée',
    family: 'Fresh',
    price: 1500,
    rating: 4.5,
    reviewCount: 342,
    shortDescription: 'The crisp clarity of the Mediterranean coast.',
    description: 'Refreshing and light, Ocean Breeze captures the salt-spray of the sea and the sun-drenched driftwood of a quiet coastal morning.',
    concentration: 'Eau de Toilette',
    notes: {
      top: ['Grapefruit', 'Mandarin'],
      middle: ['Sea Salt', 'Sage'],
      base: ['Driftwood', 'Ambrette']
    },
    images: ['https://images.unsplash.com/photo-1616948055600-8f940c45c6e2?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '50ml', price: 1500 },
      { size: '100ml', price: 2400 }
    ]
  },
  {
    id: '6',
    name: 'Citrus Spark',
    brand: 'L\'Essence Privée',
    family: 'Fresh',
    price: 1200,
    rating: 4.8,
    reviewCount: 178,
    shortDescription: 'A burst of radiant sunshine and energy.',
    description: 'An uplifting blend of premium citrus oils, featuring Italian lemon and Tunisian neroli over a clean, sophisticated woody base.',
    concentration: 'Eau de Cologne',
    notes: {
      top: ['Lemon', 'Bergamot'],
      middle: ['Neroli', 'Orange Blossom'],
      base: ['Cedarwood', 'White Musk']
    },
    images: ['https://images.unsplash.com/photo-1563170351-be82bc888bb4?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '50ml', price: 1200 },
      { size: '100ml', price: 1900 }
    ]
  },
  {
    id: '7',
    name: 'Forest Walk',
    brand: 'L\'Essence Privée',
    family: 'Woody',
    price: 2800,
    rating: 4.7,
    reviewCount: 95,
    shortDescription: 'The grounding peace of an ancient forest.',
    description: 'A sophisticated woody fragrance that evokes the scent of pine needles underfoot and the majestic presence of cedarwood and vetiver.',
    concentration: 'Eau de Parfum',
    notes: {
      top: ['Pine', 'Juniper'],
      middle: ['Cedarwood', 'Cypress'],
      base: ['Vetiver', 'Oakmoss']
    },
    images: ['https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '50ml', price: 2800 },
      { size: '100ml', price: 4500 }
    ]
  },
  {
    id: '8',
    name: 'Midnight Woods',
    brand: 'L\'Essence Privée',
    family: 'Woody',
    price: 4200,
    rating: 4.9,
    reviewCount: 67,
    shortDescription: 'Dark, smoky, and irresistibly elegant.',
    description: 'A mysterious and powerful scent that combines the sharp heat of black pepper with the deep, smoky resonance of oud and sandalwood.',
    concentration: 'Extrait de Parfum',
    notes: {
      top: ['Black Pepper', 'Saffron'],
      middle: ['Oud', 'Incense'],
      base: ['Sandalwood', 'Guaiac Wood']
    },
    images: ['https://images.unsplash.com/photo-1585232351009-aa87416fca90?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '30ml', price: 2800 },
      { size: '50ml', price: 4200 },
      { size: '100ml', price: 5800 }
    ]
  },
  {
    id: '9',
    name: 'Berry Bliss',
    brand: 'L\'Essence Privée',
    family: 'Fruity',
    price: 1800,
    rating: 4.6,
    reviewCount: 112,
    shortDescription: 'A playful dance of sweet summer fruits.',
    description: 'A vibrant and joyful fragrance that leads with succulent raspberry and peach, settling into a creamy vanilla and musk base.',
    concentration: 'Eau de Parfum',
    notes: {
      top: ['Raspberry', 'Blackcurrant'],
      middle: ['Peach', 'Violet'],
      base: ['Vanilla', 'Musk']
    },
    images: ['https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '50ml', price: 1800 },
      { size: '100ml', price: 2900 }
    ]
  },
  {
    id: '10',
    name: 'Tropical Paradise',
    brand: 'L\'Essence Privée',
    family: 'Fruity',
    price: 700,
    rating: 4.7,
    reviewCount: 84,
    shortDescription: 'An exotic escape to sun-drenched islands.',
    description: 'Escape to a tropical haven with this lush blend of ripe mango and creamy coconut, grounded by a warm amber base.',
    concentration: 'Eau de Parfum',
    notes: {
      top: ['Mango', 'Pineapple'],
      middle: ['Coconut', 'Frangipani'],
      base: ['Amber', 'Sandalwood']
    },
    images: ['https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=800'],
    sizes: [
      { size: '50ml', price: 700 },
      { size: '100ml', price: 1200 }
    ]
  }
];
