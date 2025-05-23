
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';
import ProductQuantitySelector from '@/components/shop/ProductQuantitySelector';
import { formatCurrency } from '@/utils/currency';

// Mock products data - in real app this would come from API
const featuredProducts = [
  {
    id: "1",
    name: 'Monstera Deliciosa',
    category: 'Indoor Plants',
    price: 39.99,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1626929252164-27c26d107b00',
    slug: 'monstera-deliciosa',
  },
  {
    id: "2",
    name: 'Peace Lily',
    category: 'Indoor Plants',
    price: 29.99,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1620311497344-bce841c9c060',
    slug: 'peace-lily',
  },
  {
    id: "3",
    name: 'Snake Plant',
    category: 'Succulents',
    price: 24.99,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1687552212914-03a30c82053c',
    slug: 'snake-plant',
  },
  {
    id: "4",
    name: 'Fiddle Leaf Fig',
    category: 'Indoor Plants',
    price: 49.99,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901',
    slug: 'fiddle-leaf-fig',
  },
];

const FeaturedProducts = () => {
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>({});
  const { addItem } = useCart();
  const { toast } = useToast();
  
  // Initialize quantities
  useState(() => {
    const quantities: Record<string, number> = {};
    featuredProducts.forEach(product => {
      quantities[product.id] = 1;
    });
    setSelectedQuantities(quantities);
  });
  
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setSelectedQuantities(prev => ({
      ...prev,
      [productId]: quantity
    }));
  };

  const handleAddToCart = (product: typeof featuredProducts[0]) => {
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
      image: product.image,
    });

    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your cart.`,
    });
  };
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-3">Featured Plants</h2>
            <p className="text-gray-600 max-w-xl">
              Our most popular plants that will brighten up your home or office space.
            </p>
          </div>
          <Link to="/shop">
            <Button variant="outline">View All Products</Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card overflow-hidden border border-gray-200 rounded-lg">
              <div className="h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
