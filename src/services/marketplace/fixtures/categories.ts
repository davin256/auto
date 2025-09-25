import type { Category } from '@/src/types/models';

export const categories: Readonly<Category[]> = [
  {
    id: 'cat_auto_parts',
    name: 'Auto Parts',
    icon: 'car-parts',
    description: 'OEM and aftermarket parts for all makes.',
    sample_items: ['Brake Pads', 'Air Filters', 'Spark Plugs'],
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat_garage_services',
    name: 'Garage Services',
    icon: 'garage',
    description: 'In-garage maintenance and repair services.',
    sample_items: ['Oil Change', 'Diagnostics', 'Suspension Repair'],
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat_mobile_services',
    name: 'Mobile Services',
    icon: 'van',
    description: 'On-site repairs and maintenance at your location.',
    sample_items: ['Battery Jump', 'Tire Change', 'Lockout'],
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat_body_work',
    name: 'Body Work',
    icon: 'spray',
    description: 'Paint, dent removal, and collision repair.',
    sample_items: ['Dent Repair', 'Bumper Replacement', 'Paint Matching'],
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat_car_accessories',
    name: 'Car Accessories',
    icon: 'gift',
    description: 'Interior and exterior accessories.',
    sample_items: ['Floor Mats', 'Phone Mounts', 'LED Lights'],
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat_insurance',
    name: 'Insurance',
    icon: 'shield',
    description: 'Auto insurance products and services.',
    sample_items: ['Liability', 'Collision', 'Comprehensive'],
    created_at: new Date().toISOString(),
  },
];
