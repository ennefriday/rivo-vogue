import type { PackageItem } from '@/components/services/PackageList';

const BASE = ['Veil', 'Petticoat', 'Bridal robe', 'Bouquet', 'Hair accessories', 'Earring'];

/** Bridal rental promo packages. */
export const PROMO_PACKAGES: PackageItem[] = [
  { name: 'Paddy Package', price: '₦30,000', features: ['Regular wedding gown', ...BASE] },
  { name: 'Yanga Package', price: '₦50,000', features: ['Luxury wedding gown', ...BASE, 'Bridal sash'] },
  { name: 'Confam Package', price: '₦70,000', highlight: 'Most popular', features: ['Luxury wedding gown', ...BASE, 'Bridal sash'] },
  {
    name: 'Golden Package',
    price: '₦100,000',
    features: ['Luxury wedding gown', 'Cathedral veil', ...BASE.slice(1), 'Bridal sash', 'Bridal flip flop', '6 bridesmaid robes'],
  },
  {
    name: 'Premium Golden',
    price: '₦150,000',
    features: ['Exquisite luxury wedding gown', 'Cathedral veil', 'Petticoat', 'Corset bridal robe', ...BASE.slice(3), 'Bridal sash', 'Bridal flip flop', '8 bridesmaid robes'],
  },
];
