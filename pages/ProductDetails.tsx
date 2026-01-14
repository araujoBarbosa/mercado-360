import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Truck, ShieldCheck, ArrowRight, Home, ChevronRight, Share2, Heart } from 'lucide-react';
import { useProductStore, useCartStore } from '../lib/store';
import { Product } from '../types';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import { Rating } from '../components/product/Rating';
import { Price } from '../components/product/Price';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductGrid } from '../components/product/ProductGrid';
import { QuantitySelector } from '../components/ui/QuantitySelector';
import { delay, formatCurrency } from '../lib/utils';
import { useSeo } from '../lib/hooks';

export const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();
  const { products } = useProductStore();

  useSeo(product?.name || 'Detalhes do Produto', product?.description);

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      await delay(500); // Simulate network
      const found = products.find((p) => p.id === id);
      setProduct(found || null);
      setQuantity(1);
      setIsLoading(false);
      window.scrollTo(0, 0);
    };
    fetchProduct();
  }, [id, products]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
           <Skeleton className="aspect-square w-full rounded-2xl" />
           <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-32 w-full" />
              <div className="flex gap-4">
                 <Skeleton className="h-12 w-1/3" />
                 <Skeleton className="h-12 w-1/3" />
              </div>
           </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Produto não encontrado</h2>
        <p className="text-gray-500 mb-6">O produto que você está procurando pode ter sido removido.</p>
        <Link to="/">
          <Button>Voltar para a Loja</Button>
        </Link>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discountPercentage = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem({ ...product, quantity });
    // Optional: Add toast notification here
  };

  return (
    <div className="container mx-auto px-4 py-6 md:py-10">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-primary-600"><Home size={14} /></Link>
        <ChevronRight size={14} />
        <Link to={`/search?category=${product.category}`} className="capitalize hover:text-primary-600">
          {product.category}
        </Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16">
        {/* Left: Gallery */}
        <div className="lg:sticky lg:top-24 h-fit">
           <ProductGallery images={product.images} productName={product.name} />
        </div>

        {/* Right: Info */}
        <div className="flex flex-col h-full">
          <div className="border-b border-gray-100 pb-6 mb-6">
            <div className="flex justify-between items-start gap-4 mb-2">
               <h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 leading-tight">
                 {product.name}
               </h1>
               <div className="flex gap-2">
                 <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
                   <Heart size={20} />
                 </button>
                 <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors">
                   <Share2 size={20} />
                 </button>
               </div>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <Rating value={product.rating} count={product.reviewsCount} size={18} />
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500">Vendido por <span className="text-primary-600 font-medium cursor-pointer">MercadoStore Official</span></span>
            </div>

            <div className="flex items-center gap-3 mb-6">
               <Price price={product.price} discountPrice={product.discountPrice} size="lg" />
               {discountPercentage > 0 && (
                 <Badge variant="sale" className="text-sm px-3 py-1">-{discountPercentage}% OFF</Badge>
               )}
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-6">
            {/* Variations Mock */}
            <div>
               <span className="block text-sm font-medium text-gray-900 mb-3">Cor</span>
               <div className="flex gap-3">
                  <button className="w-8 h-8 rounded-full bg-black ring-2 ring-offset-2 ring-primary-600"></button>
                  <button className="w-8 h-8 rounded-full bg-gray-300 hover:ring-2 hover:ring-offset-2 hover:ring-gray-300 transition-all"></button>
                  <button className="w-8 h-8 rounded-full bg-blue-600 hover:ring-2 hover:ring-offset-2 hover:ring-blue-600 transition-all"></button>
               </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
               <div className="w-32">
                 <QuantitySelector 
                    quantity={quantity} 
                    onIncrease={() => setQuantity(q => Math.min(q + 1, product.stock))} 
                    onDecrease={() => setQuantity(q => Math.max(q - 1, 1))}
                  />
               </div>
               <div className="flex-1 flex gap-3">
                 <Button className="flex-1 h-10 shadow-lg shadow-primary-500/20" onClick={handleAddToCart}>
                   Adicionar ao Carrinho
                 </Button>
                 {/* Secondary Action - Buy Now (Mock) */}
                 <Button variant="outline" className="flex-1 h-10">
                   Comprar Agora
                 </Button>
               </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 pt-6 text-sm text-gray-500">
               <div className="flex items-start gap-3">
                  <Truck className="text-primary-600 shrink-0" size={20} />
                  <div>
                    <span className="block font-medium text-gray-900">Entrega Grátis</span>
                    <span className="text-xs">Para todo o Brasil</span>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <ShieldCheck className="text-primary-600 shrink-0" size={20} />
                  <div>
                    <span className="block font-medium text-gray-900">Garantia de 12 meses</span>
                    <span className="text-xs">Direto com o fabricante</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-12">
        <ProductGrid title="Produtos Relacionados" products={relatedProducts} />
      </div>

    </div>
  );
};