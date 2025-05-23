import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { X, Upload, Image } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { CURRENCY } from "@/utils/currency";
import { supabase } from "@/lib/supabase";

interface ProductFormProps {
  product?: {
    id?: string;
    name: string;
    price: number;
    stock: number;
    category: string;
    description?: string;
    images?: string[];
  } | null;
  onSave: (product: any) => void;
  onCancel: () => void;
}

const ProductForm = ({ product, onSave, onCancel }: ProductFormProps) => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    price: 0,
    stock: 0,
    category: "",
    description: "",
    images: [] as string[],
  });
  
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [imagePreview, setImagePreview] = useState<string[]>([]);
  const MAX_IMAGES = 5;

  useEffect(() => {
    if (product) {
      setFormData({
        id: product.id || "",
        name: product.name || "",
        price: product.price || 0,
        stock: product.stock || 0,
        category: product.category || "",
        description: product.description || "",
        images: product.images || [],
      });
      
      // Set image previews from existing product images
      if (product.images && product.images.length > 0) {
        setImagePreview(product.images);
      }
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "price" || name === "stock" ? parseFloat(value) : value,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Check if adding these files would exceed the maximum
    if (selectedFiles.length + files.length > MAX_IMAGES) {
      toast({
        title: "Image limit exceeded",
        description: `You can upload a maximum of ${MAX_IMAGES} images.`,
        variant: "destructive",
      });
      return;
    }

    const newFiles = Array.from(files);
    setSelectedFiles(prev => [...prev, ...newFiles]);

    // Create preview URLs
    const newPreviews = newFiles.map(file => URL.createObjectURL(file));
    setImagePreview(prev => [...prev, ...newPreviews]);
  };

  const removeImage = (index: number) => {
    // Remove from selectedFiles
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    
    // Remove from preview and revoke object URL to avoid memory leaks
    const urlToRevoke = imagePreview[index];
    if (urlToRevoke.startsWith('blob:')) {
      URL.revokeObjectURL(urlToRevoke);
    }
    
    setImagePreview(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Upload images to Supabase Storage and get public URLs
    const processImages = async () => {
      let uploadedImageUrls: string[] = [];
      if (selectedFiles.length > 0) {
        for (const file of selectedFiles) {
          try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
            
            // Log the upload attempt
            console.log('Attempting to upload file:', fileName);
            
            // Upload file to Supabase Storage
            const { data, error } = await supabase.storage
              .from('product-images')
              .upload(fileName, file, {
                cacheControl: '3600',
                upsert: false
              });

            if (error) {
              console.error('Upload error:', error);
              toast({ 
                title: 'Upload Error', 
                description: `Failed to upload ${file.name}: ${error.message}`, 
                variant: 'destructive' 
              });
              continue;
            }

            // Get public URL using the correct method
            const { data: { publicUrl } } = supabase.storage
              .from('product-images')
              .getPublicUrl(fileName);

            if (publicUrl) {
              console.log('Successfully uploaded:', publicUrl);
              // Ensure the URL is properly formatted
              const formattedUrl = publicUrl.replace(/\s/g, '%20');
              uploadedImageUrls.push(formattedUrl);
            } else {
              console.error('Failed to get public URL for:', fileName);
              toast({ 
                title: 'Error', 
                description: `Failed to get public URL for ${file.name}`, 
                variant: 'destructive' 
              });
            }
          } catch (err) {
            console.error('Unexpected error during upload:', err);
            toast({ 
              title: 'Error', 
              description: `An unexpected error occurred while uploading ${file.name}`, 
              variant: 'destructive' 
            });
          }
        }
      }
      
      // Combine existing image URLs (not blob:) with new uploaded URLs
      const allImages = [
        ...formData.images.filter(img => !img.startsWith('blob:')),
        ...uploadedImageUrls
      ];
      
      // Log the final image URLs before saving
      console.log('Final image URLs to be saved:', allImages);
      
      // Save the product with the image URLs
      onSave({
        ...formData,
        images: allImages,
      });
    };
    processImages();
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{product ? "Edit Product" : "Add New Product"}</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price ({CURRENCY.code})</Label>
              <Input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                min="0"
                value={formData.stock}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="images">Product Images (Max {MAX_IMAGES})</Label>
            <div className="flex items-center gap-2">
              <Input
                id="images"
                name="images"
                type="file"
                accept="image/*"
                className="hidden"
                multiple
                onChange={handleImageUpload}
              />
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => document.getElementById('images')?.click()}
                className="w-full"
                disabled={imagePreview.length >= MAX_IMAGES}
              >
                <Upload className="mr-2 h-4 w-4" />
                Upload Images ({imagePreview.length}/{MAX_IMAGES})
              </Button>
            </div>
            
            {imagePreview.length > 0 && (
              <div className="grid grid-cols-5 gap-2 mt-2">
                {imagePreview.map((img, index) => (
                  <div key={index} className="relative group">
                    <AspectRatio ratio={1} className="bg-muted rounded-md overflow-hidden">
                      <img 
                        src={img} 
                        alt={`Product image ${index + 1}`} 
                        className="object-cover w-full h-full"
                      />
                      <button 
                        type="button" 
                        onClick={() => removeImage(index)}
                        className="absolute top-0 right-0 bg-destructive text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Remove image"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </AspectRatio>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
        
        <CardFooter className="justify-between">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {product ? "Update Product" : "Add Product"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default ProductForm;
