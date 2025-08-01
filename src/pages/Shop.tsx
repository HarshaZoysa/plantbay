import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import ProductQuantitySelector from "@/components/shop/ProductQuantitySelector";
import { formatCurrency } from "@/utils/currency";
import { supabase } from "@/lib/supabase";
import { useQuery } from '@tanstack/react-query';

// Filter and sort options
const categories = ['All', 'Indoor Plants', 'Succulents', 'Flowering Plants'];
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name' },
];

const Shop = () => {
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>({});
  const { addItem } = useCart();
  const { toast } = useToast();

  // Use React Query to fetch and cache products
  const {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase.from('products').select('id, name, price, images, stock, category');
      if (error) throw new Error(error.message);
      // Parse the images field for each product
      return data?.map(product => ({
        ...product,
        images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images
      })) || [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  // Log products data when it changes
  useEffect(() => {
    if (products.length > 0) {
      console.log('Products loaded:', products);
      products.forEach(product => {
        if (product.images && product.images.length > 0) {
          console.log(`Product ${product.name} image URL:`, product.images[0]);
        } else {
          console.log(`Product ${product.name} has no images`);
        }
      });
    }
  }, [products]);

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setSelectedQuantities(prev => ({
      ...prev,
      [productId]: quantity
    }));
  };

  const handleAddToCart = (product: any) => {
    const quantity = selectedQuantities[product.id] || 1;
    if (quantity > product.stock) {
      toast({
        title: "Not enough stock",
        description: `Only ${product.stock} items available.`,
        variant: "destructive",
      });
      return;
    }
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.images && product.images.length > 0 ? product.images[0] : undefined,
    });
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your cart.`,
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (isError) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-red-600">Error loading products</h3>
            <p className="text-gray-500 mt-2">{error?.message || 'Please try again later.'}</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Shop Plants</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product: any) => {
            // Log each product's image data before rendering
            console.log('Rendering product:', {
              name: product.name,
              images: product.images,
              firstImage: product.images?.[0]
            });

            return (
              <div key={product.id} className="product-card overflow-hidden border border-gray-200 rounded-lg">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={product.images && product.images.length > 0 
                      ? product.images[0]
                      : 'https://placehold.co/150x150'} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={(e) => {
                      const imgElement = e.currentTarget;
                      console.error('Image failed to load:', {
                        url: imgElement.src,
                        productName: product.name,
                        productId: product.id,
                        originalImages: product.images
                      });
                      imgElement.src = 'https://placehold.co/150x150';
                    }}
                    onLoad={(e) => {
                      console.log('Image loaded successfully:', {
                        url: e.currentTarget.src,
                        productName: product.name
                      });
                    }}
                  />
                </div>
                <div className="p-4">
                  <span className="text-sm text-gray-500">{product.category}</span>
                  <h3 className="font-medium text-lg mt-1">{product.name}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-semibold">{formatCurrency(product.price)}</span>
                    <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </div>
                  <div className="mt-3">
                    <ProductQuantitySelector
                      quantity={selectedQuantities[product.id] || 1}
                      maxQuantity={product.stock}
                      onUpdate={(quantity) => handleUpdateQuantity(product.id, quantity)}
                    />
                    <Button 
                      className="w-full mt-2" 
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {products.length === 0 && (
          <div className="text-center py-12">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 mx-auto text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900">No plants found</h3>
            <p className="text-gray-500 mt-2">No products available at the moment.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Shop;
