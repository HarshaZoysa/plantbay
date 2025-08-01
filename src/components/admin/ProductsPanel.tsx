import { useState, useEffect } from "react";
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Image } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import ProductForm from "./ProductForm";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { formatCurrency } from "@/utils/currency";
import { supabase } from "@/lib/supabase";

const ProductsPanel = () => {
  const [products, setProducts] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<any>(null);
  const [selectedProductImages, setSelectedProductImages] = useState<string[]>([]);
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('products').select('*');
      console.log('Fetched products:', data, error);
      if (error) {
        toast({ title: 'Error', description: 'Failed to fetch products', variant: 'destructive' });
        setProducts([]);
      } else {
        // Parse the images field for each product
        const parsedProducts = data?.map(product => ({
          ...product,
          images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images
        })) || [];
        setProducts(parsedProducts);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const handleAddProduct = () => {
    setCurrentProduct(null);
    setIsFormOpen(true);
  };
  
  const handleEditProduct = (product: any) => {
    // Parse images if they're stored as a string
    const productToEdit = {
      ...product,
      images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images
    };
    setCurrentProduct(productToEdit);
    setIsFormOpen(true);
  };
  
  const handleDeleteProduct = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        toast({ title: 'Error', description: 'Failed to delete product', variant: 'destructive' });
      } else {
        setProducts(products.filter(product => product.id !== id));
        toast({ title: 'Product deleted', description: 'The product has been successfully deleted.' });
      }
    }
  };
  
  const handleSaveProduct = async (product: any) => {
    try {
      if (currentProduct) {
        // Edit existing product
        const { error, data } = await supabase.from('products').update(product).eq('id', product.id).select();
        if (error) {
          toast({ title: 'Error', description: 'Failed to update product', variant: 'destructive' });
          return;
        }
        setProducts(products.map(p => p.id === product.id ? { ...data[0] } : p));
        toast({ title: 'Product updated', description: 'The product has been successfully updated.' });
      } else {
        // Add new product (omit id)
        const { id, images, ...rest } = product;
        const productToInsert = {
          ...rest,
          images: JSON.stringify(images)
        };
        console.log("Saving product to DB:", productToInsert);
        const { error, data } = await supabase.from('products').insert([productToInsert]).select();
        if (error) {
          console.error('Supabase insert error:', error);
          toast({ title: 'Error', description: `Failed to add product: ${error.message}`, variant: 'destructive' });
          return;
        }
        setProducts([data[0], ...products]);
        toast({ title: 'Product added', description: 'The product has been successfully added.' });
      }
      setIsFormOpen(false);
      setCurrentProduct(null);
    } catch (error) {
      console.error('Error saving product:', error);
      toast({ title: 'Error', description: 'An unexpected error occurred', variant: 'destructive' });
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setCurrentProduct(null);
  };

  const handleViewImages = (product: any) => {
    setSelectedProductImages(product.images || []);
    setIsImageDialogOpen(true);
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Products Management</h2>
        <Button onClick={handleAddProduct}>
          <Plus size={16} />
          <span>Add Product</span>
        </Button>
      </div>
      {loading && <div className="text-center py-4">Loading products...</div>}
      {!loading && products.length === 0 && <div className="text-center py-4 text-muted-foreground">No products found.</div>}
      
      {isFormOpen ? (
        <ProductForm 
          product={currentProduct} 
          onSave={handleSaveProduct} 
          onCancel={handleCancel} 
        />
      ) : (
        <>
          <Table>
            <TableCaption>List of all available products</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Images</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{formatCurrency(product.price)}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded border"
                        onError={(e) => {
                          console.error('Image failed to load:', {
                            url: e.currentTarget.src,
                            productName: product.name,
                            productId: product.id,
                            originalImages: product.images
                          });
                          e.currentTarget.src = 'https://placehold.co/150x150';
                        }}
                      />
                    ) : (
                      <div className="w-12 h-12 flex items-center justify-center bg-muted text-xs text-muted-foreground rounded border">
                        No Image
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEditProduct(product)}>
                        <Edit size={16} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(product.id)}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}
    </div>
  );
};

export default ProductsPanel;
