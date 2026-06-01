import { Boxes, Container, PackageCheck, Route, Shield, Truck } from 'lucide-react';

export const phone = '+91 94144 02647';
export const email = 'info@chetanroadlines.com';
export const address = 'Sansar Chandra Road, Jaipur, Rajasthan';

export const services = [
  {
    slug: 'full-truck-load',
    icon: Truck,
    title: 'Full Truck Load',
    eyebrow: 'FTL transport',
    description: 'Dedicated trucks for bulk material, industrial cargo, and high-volume consignments.',
    details:
      'A dedicated truck is placed for your load, route, and timeline with dispatch support from pickup to delivery.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'part-load-cargo',
    icon: PackageCheck,
    title: 'Part Load Services',
    eyebrow: 'LTL cargo',
    description: 'Flexible movement for smaller consignments across important commercial routes.',
    details:
      'Move smaller consignments without booking a full vehicle, while keeping routing, documentation, and delivery status coordinated.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'heavy-transport',
    icon: Container,
    title: 'Container Transport',
    eyebrow: 'Project cargo',
    description: 'Closed-container cargo movement with route-wise vehicle coordination.',
    details:
      'Suitable vehicles and practical route planning for machinery, plant equipment, and other heavy cargo movement.',
    image: 'https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'route-planning',
    icon: Route,
    title: 'Trailer Transport',
    eyebrow: 'Dispatch support',
    description: 'Trailer placement for machinery, project cargo, and heavy industrial loads.',
    details:
      'Operations support for vehicle placement, highway route selection, transit updates, and arrival coordination.',
    image: 'https://images.unsplash.com/photo-1485575301924-6891ef935dcd?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'warehouse-support',
    icon: Boxes,
    title: 'Open Body Trucks',
    eyebrow: 'Cargo handling',
    description: 'Open truck options for regular goods, market cargo, and construction material.',
    details:
      'Shipment preparation support for trade cargo, industrial material, and dispatch-ready goods at loading points.',
    image: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1000&q=85',
  },
  {
    slug: 'insured-movement',
    icon: Shield,
    title: 'ODC Consignments',
    eyebrow: 'Safe delivery',
    description: 'Special movement support for over-dimensional and project cargo requirements.',
    details:
      'Cargo movement with careful vehicle checks, paper trail discipline, and attention to safe handover at destination.',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85',
  },
];

export const fleet = [
  {
    title: 'Open Body Trucks',
    image: 'https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&w=900&q=85',
    meta: '9 MT - 21 MT',
    text: 'Reliable vehicles for industrial cargo, construction materials, and general goods.',
  },
  {
    title: 'Container Trucks',
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=900&q=85',
    meta: '20 ft - 40 ft',
    text: 'Closed cargo movement for shipments needing weather protection and tighter handling.',
  },
  {
    title: 'Trailer & ODC',
    image: 'https://images.unsplash.com/photo-1610642372651-fe6e7bc209bb?auto=format&fit=crop&w=900&q=85',
    meta: 'Project cargo',
    text: 'Transport options for machinery, heavy equipment, and oversized loads.',
  },
];
