import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CreditCard, MapPin, Plus, ShoppingBag, Truck } from "lucide-react";
import AddressSelector from "@/components/checkout/AddressSelector";
import { formatCurrency } from "@/utils/currency";

// Form schema
const paymentSchema = z.object({
  cardNumber: z.string().refine(val => /^\d{16}$/.test(val), {
    message: "Card number must be 16 digits",
  }),
  cardName: z.string().min(3, "Cardholder name is required"),
  expiryDate: z.string().refine(val => /^(0[1-9]|1[0-2])\/\d{2}$/.test(val), {
    message: "Expiry date must be in MM/YY format",
  }),
  cvv: z.string().refine(val => /^\d{3,4}$/.test(val), {
    message: "CVV must be 3 or 4 digits",
  }),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>("credit");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: "",
      cardName: "",
      expiryDate: "",
      cvv: "",
    },
  });
  
  const handleSubmit = async (values: PaymentFormValues) => {
    if (!selectedAddress) {
      toast({
        title: "Address Required",
        description: "Please select a delivery address",
        variant: "destructive",
      });
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock successful order
    const orderNumber = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    
    clearCart();
    setIsProcessing(false);
    
    // Navigate to confirmation page
    navigate(`/order-confirmation?orderNumber=${orderNumber}`);
  };
  
  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^\d]/g, "");
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
    }
    form.setValue("expiryDate", value);
  };
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-8">
          <ShoppingBag className="mr-2 h-6 w-6" />
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Address Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address Section */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5 text-muted-foreground" />
                  <CardTitle className="text-xl">Shipping Address</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <AddressSelector
                  type="shipping"
                  selectedAddressId={selectedAddress}
                  onSelectAddress={setSelectedAddress}
                />
              </CardContent>
            </Card>
            
            {/* Payment Method Section */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center">
                  <CreditCard className="mr-2 h-5 w-5 text-muted-foreground" />
                  <CardTitle className="text-xl">Payment Method</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                  <div className="flex items-center space-x-2 border rounded-md p-4">
                    <RadioGroupItem value="credit" id="payment-credit" />
                    <Label htmlFor="payment-credit" className="flex-1 cursor-pointer">
                      <div className="font-medium">Credit / Debit Card</div>
                      <div className="text-sm text-muted-foreground">Pay with Visa, Mastercard, or other cards</div>
                    </Label>
                    <div className="flex space-x-1">
                      <div className="h-8 w-12 bg-gray-200 rounded flex items-center justify-center text-xs font-bold">VISA</div>
                      <div className="h-8 w-12 bg-gray-200 rounded flex items-center justify-center text-xs font-bold">MC</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 border rounded-md p-4 opacity-50">
                    <RadioGroupItem value="paypal" id="payment-paypal" disabled />
                    <Label htmlFor="payment-paypal" className="flex-1 cursor-not-allowed">
                      <div className="font-medium">PayPal</div>
                      <div className="text-sm text-muted-foreground">Coming soon</div>
                    </Label>
                  </div>
                </RadioGroup>
                
                {paymentMethod === "credit" && (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 mt-4">
                      <FormField
                        control={form.control}
                        name="cardNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Card Number</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="1234 5678 9012 3456"
                                {...field}
                                onChange={(e) => {
                                  const value = e.target.value.replace(/\D/g, "").substring(0, 16);
                                  field.onChange(value);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="cardName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cardholder Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="expiryDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Expiry Date</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="MM/YY"
                                  maxLength={5}
                                  {...field}
                                  onChange={handleExpiryDateChange}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="cvv"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>CVV</FormLabel>
                              <FormControl>
                                <Input
                                  type="password"
                                  placeholder="123"
                                  maxLength={4}
                                  {...field}
                                  onChange={(e) => {
                                    const value = e.target.value.replace(/\D/g, "").substring(0, 4);
                                    field.onChange(value);
                                  }}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </div>
          
          {/* Order Summary Section */}
          <div>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>
                        {item.name}
                        <span className="text-muted-foreground ml-1">x{item.quantity}</span>
                      </span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                
                <Separator />
                
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                
                <Separator />
                
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                
                <div className="pt-4">
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={form.handleSubmit(handleSubmit)}
                    disabled={isProcessing || items.length === 0}
                  >
                    {isProcessing ? "Processing..." : `Pay ${formatCurrency(subtotal)}`}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full mt-2" 
                    onClick={() => navigate('/cart')}
                    disabled={isProcessing}
                  >
                    Back to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
