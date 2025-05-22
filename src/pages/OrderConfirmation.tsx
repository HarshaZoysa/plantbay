
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { Check, PackageCheck, ShoppingBag } from "lucide-react";

const OrderConfirmation = () => {
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get("orderNumber");
  const navigate = useNavigate();
  
  // Redirect if no order number is present
  useEffect(() => {
    if (!orderNumber) {
      navigate("/", { replace: true });
    }
  }, [orderNumber, navigate]);
  
  // Mock delivery date - 5 days from now
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);
  
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(deliveryDate);
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="border-green-100">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <PackageCheck className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-green-700">
                Order Confirmed!
              </CardTitle>
              <CardDescription className="text-lg">
                Thank you for your purchase
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6 text-center">
              <div>
                <p className="text-muted-foreground mb-1">Order Number</p>
                <p className="text-xl font-medium">{orderNumber}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-muted-foreground">Estimated Delivery Date</p>
                <p className="text-lg font-medium">{formattedDate}</p>
              </div>
              
              <div className="pt-4 space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Confirmation email has been sent to your inbox</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Your order has been received and is being processed</span>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-2 pt-2">
              <Button 
                className="w-full" 
                onClick={() => navigate("/dashboard")}
              >
                Track Your Order
              </Button>
              <Button 
                variant="outline" 
                className="w-full" 
                onClick={() => navigate("/shop")}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Continue Shopping
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default OrderConfirmation;
