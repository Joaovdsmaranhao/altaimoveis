export type Region = 'São Paulo' | 'Rio de Janeiro' | 'Interior' | 'Litoral'

export interface Property {
  id: number
  title: string
  location: string
  region: Region
  price: string
  area: string
  bedrooms: number
  bathrooms: number
  tag: string
  img: string
  type: 'venda' | 'locacao'
}

export const properties: Property[] = [
  {
    id: 1,
    title: 'Cobertura Duplex Serenidade',
    location: 'Ipanema, Rio de Janeiro',
    region: 'Rio de Janeiro',
    price: 'R$ 6.800.000',
    area: '480 m²',
    bedrooms: 4,
    bathrooms: 5,
    tag: 'Exclusivo',
    type: 'venda',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  },
  {
    id: 2,
    title: 'Villa Beira-Mar Atlântico',
    location: 'Balneário Camboriú, SC',
    region: 'Litoral',
    price: 'R$ 12.500.000',
    area: '820 m²',
    bedrooms: 6,
    bathrooms: 7,
    tag: 'Novo',
    type: 'venda',
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  },
  {
    id: 3,
    title: 'Penthouse Jardins',
    location: 'Jardins, São Paulo',
    region: 'São Paulo',
    price: 'R$ 8.200.000',
    area: '620 m²',
    bedrooms: 4,
    bathrooms: 5,
    tag: 'Premium',
    type: 'venda',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
  },
  {
    id: 4,
    title: 'Mansão Serra Verde',
    location: 'Gramado, RS',
    region: 'Interior',
    price: 'R$ 9.900.000',
    area: '1.100 m²',
    bedrooms: 7,
    bathrooms: 8,
    tag: 'Raro',
    type: 'venda',
    img: 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800&q=80',
  },
  {
    id: 5,
    title: 'Apartamento Le Marais',
    location: 'Vila Nova Conceição, SP',
    region: 'São Paulo',
    price: 'R$ 4.500.000',
    area: '340 m²',
    bedrooms: 3,
    bathrooms: 4,
    tag: 'Destaque',
    type: 'venda',
    img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  },
  {
    id: 6,
    title: 'Casa de Campo Horizonte',
    location: 'Campos do Jordão, SP',
    region: 'Interior',
    price: 'R$ 3.200.000',
    area: '650 m²',
    bedrooms: 5,
    bathrooms: 4,
    tag: 'Novo',
    type: 'venda',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  },
]
