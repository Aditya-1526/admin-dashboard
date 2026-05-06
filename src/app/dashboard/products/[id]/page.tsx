import ProductDetailClient from '@/components/products/ProductDetailClient';

interface ProductPageProps {
  params: { id: string };
}

export const metadata = { title: 'Product Detail – Help Study Abroad' };

export default function ProductPage({ params }: ProductPageProps) {
  return <ProductDetailClient productId={Number(params.id)} />;
}
