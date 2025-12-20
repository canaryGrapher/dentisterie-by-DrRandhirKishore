export interface GalleryItem {
  id: number;
  category: string;
  image: string;
  title: string;
}

export const GALLERY_DATA: GalleryItem[] = [
  { id: 1, category: 'Smile Makeovers', image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&auto=format&fit=crop', title: 'Full Esthetic Reconstruction' },
  { id: 2, category: 'Implants', image: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=800&auto=format&fit=crop', title: 'Precision Titanium Implant' },
  { id: 3, category: 'Veneers', image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop', title: 'Porcelain Veneer Application' },
  { id: 4, category: 'Aligners', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop', title: 'Clear Aligner Treatment' },
  { id: 5, category: 'Full Mouth Rehab', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop', title: 'Complex Rehabilitation Case' },
  { id: 6, category: 'Smile Makeovers', image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?q=80&w=800&auto=format&fit=crop', title: 'Digital Smile Design' },
  { id: 7, category: 'Veneers', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop', title: 'Esthetic Restoration' },
  { id: 8, category: 'Implants', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop', title: 'Single Tooth Replacement' },
];

export const GALLERY_CATEGORIES = ['All', 'Smile Makeovers', 'Implants', 'Veneers', 'Aligners', 'Full Mouth Rehab'];

