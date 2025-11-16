import { notFound } from 'next/navigation';
import ProductDetail from '@/components/pages/ProductDetail';
import { products } from '@/data/products';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
