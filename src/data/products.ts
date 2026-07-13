export type IconKey =
  | 'cement'
  | 'pipe'
  | 'sheet'
  | 'tap'
  | 'fastener'
  | 'tool'
  | 'lock'
  | 'paint'
  | 'wire'

export interface Product {
  id: string
  name: string
  description: string
  icon: IconKey
  tags: string[]
}

// Representative catalog based on the shop's listed categories
// (plumbing, steel sheets, pipes, general hardware). Swap in the real
// product list and photos when available.
export const PRODUCTS: Product[] = [
  {
    id: 'cement',
    name: 'Cement',
    description: 'OPC and PPC cement bags for every mix.',
    icon: 'cement',
    tags: ['cement', 'construction', 'opc', 'ppc', 'concrete'],
  },
  {
    id: 'pvc-pipes',
    name: 'PVC Pipes',
    description: 'Pipes and fittings for water supply lines.',
    icon: 'pipe',
    tags: ['pipe', 'pvc', 'plumbing', 'water', 'fittings'],
  },
  {
    id: 'gi-pipes',
    name: 'GI Pipes',
    description: 'Galvanized iron pipes built to last.',
    icon: 'pipe',
    tags: ['pipe', 'gi', 'iron', 'plumbing', 'galvanized'],
  },
  {
    id: 'steel-sheets',
    name: 'Steel Sheets',
    description: 'Roofing and cladding sheets, cut to size.',
    icon: 'sheet',
    tags: ['steel', 'sheet', 'roofing', 'metal', 'cladding'],
  },
  {
    id: 'taps-valves',
    name: 'Taps & Valves',
    description: 'Fittings for kitchens, bathrooms, and tanks.',
    icon: 'tap',
    tags: ['tap', 'valve', 'plumbing', 'bathroom', 'kitchen'],
  },
  {
    id: 'fasteners',
    name: 'Fasteners & Screws',
    description: 'Nuts, bolts, and screws for every fix.',
    icon: 'fastener',
    tags: ['fastener', 'screw', 'bolt', 'nut', 'nails'],
  },
  {
    id: 'hand-tools',
    name: 'Hand Tools',
    description: 'Hammers, wrenches, and everyday tools.',
    icon: 'tool',
    tags: ['tool', 'hammer', 'wrench', 'toolkit'],
  },
  {
    id: 'locks',
    name: 'Locks & Hardware',
    description: 'Door locks, hinges, and fittings.',
    icon: 'lock',
    tags: ['lock', 'hinge', 'door', 'security'],
  },
  {
    id: 'paints',
    name: 'Paints & Finishes',
    description: 'Primers and paints for the final coat.',
    icon: 'paint',
    tags: ['paint', 'primer', 'finish', 'colour', 'color'],
  },
  {
    id: 'wires',
    name: 'Electrical Wires',
    description: 'Wiring and switches for the job.',
    icon: 'wire',
    tags: ['wire', 'electrical', 'switch', 'cable'],
  },
]
