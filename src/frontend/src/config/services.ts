export interface Service {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  icon: string;
}

export const services: Service[] = [
  {
    id: 'bed-installation',
    name: 'Bed Installation',
    description: 'Professional assembly and installation of all types of beds including storage beds, platform beds, and bunk beds.',
    startingPrice: 800,
    icon: '🛏️',
  },
  {
    id: 'wardrobe-installation',
    name: 'Wardrobe Installation',
    description: 'Expert installation of wardrobes, closets, and storage units with precise alignment and secure mounting.',
    startingPrice: 1500,
    icon: '🚪',
  },
  {
    id: 'modular-kitchen',
    name: 'Modular Kitchen Installation',
    description: 'Complete modular kitchen setup including cabinets, countertops, and hardware installation with professional finishing.',
    startingPrice: 3000,
    icon: '🍳',
  },
  {
    id: 'tv-unit',
    name: 'TV Unit Installation',
    description: 'Safe and secure TV unit assembly and wall mounting services with cable management solutions.',
    startingPrice: 600,
    icon: '📺',
  },
  {
    id: 'office-furniture',
    name: 'Office Furniture Setup',
    description: 'Professional setup of office desks, chairs, cabinets, and workstations for homes and commercial spaces.',
    startingPrice: 1200,
    icon: '💼',
  },
  {
    id: 'dismantling',
    name: 'Dismantling & Reinstallation',
    description: 'Careful dismantling and reinstallation services for furniture relocation with proper packaging and handling.',
    startingPrice: 1000,
    icon: '🔧',
  },
];
