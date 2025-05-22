
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Clock } from "lucide-react";

type OrderStatus = "processing" | "shipped" | "out_for_delivery" | "delivered";

type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  estimatedDelivery: string;
  trackingNumber?: string;
  items: OrderItem[];
  total: number;
};

// Mock current orders data
const mockOrders: Order[] = [
  {
    id: "ORD-1238",
    date: "2023-05-10",
    status: "processing",
    estimatedDelivery: "May 15, 2023",
    items: [
      { name: "Monstera Deliciosa", quantity: 1, price: 59.99 },
      { name: "Ceramic Planter", quantity: 1, price: 29.99 },
    ],
    total: 89.98,
  },
  {
    id: "ORD-1239",
    date: "2023-05-08",
    status: "shipped",
    estimatedDelivery: "May 12, 2023",
    trackingNumber: "TRK123456789",
    items: [
      { name: "Snake Plant", quantity: 2, price: 24.99 },
      { name: "Premium Potting Soil", quantity: 1, price: 14.99 },
    ],
    total: 64.97,
  },
  {
    id: "ORD-1240",
    date: "2023-05-07",
    status: "out_for_delivery",
    estimatedDelivery: "May 11, 2023",
    trackingNumber: "TRK987654321",
    items: [
      { name: "Fiddle Leaf Fig", quantity: 1, price: 49.99 },
      { name: "Plant Food", quantity: 1, price: 9.99 },
      { name: "Watering Can", quantity: 1, price: 19.99 },
    ],
    total: 79.97,
  },
];

const CurrentOrders = () => {
  const [orders] = useState<Order[]>(mockOrders);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  
  const getStatusBadge = (status: OrderStatus) => {
    switch(status) {
      case "processing":
        return <Badge className="bg-blue-100 text-blue-700">Processing</Badge>;
      case "shipped":
        return <Badge className="bg-yellow-100 text-yellow-700">Shipped</Badge>;
      case "out_for_delivery":
        return <Badge className="bg-orange-100 text-orange-700">Out for Delivery</Badge>;
      case "delivered":
        return <Badge className="bg-green-100 text-green-700">Delivered</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };
  
  const getStatusProgress = (status: OrderStatus) => {
    switch(status) {
      case "processing":
        return 25;
      case "shipped":
        return 50;
      case "out_for_delivery":
        return 75;
      case "delivered":
        return 100;
      default:
        return 0;
    }
  };
  
  const toggleOrderDetails = (orderId: string) => {
    if (expandedOrder === orderId) {
      setExpandedOrder(null);
    } else {
      setExpandedOrder(orderId);
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-semibold mb-6">Current Orders</h3>
      {orders.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Order #{order.id}</CardTitle>
                    <CardDescription>
                      Placed on {new Date(order.date).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  {getStatusBadge(order.status)}
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Estimated Delivery</p>
                      <p className="text-sm text-muted-foreground">{order.estimatedDelivery}</p>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Processing</span>
                      <span>Shipped</span>
                      <span>Out for Delivery</span>
                      <span>Delivered</span>
                    </div>
                    <Progress value={getStatusProgress(order.status)} />
                  </div>
                  
                  {order.trackingNumber && (
                    <p className="text-sm">
                      <span className="font-medium">Tracking:</span> {order.trackingNumber}
                    </p>
                  )}
                  
                  {expandedOrder === order.id && (
                    <>
                      <Separator className="my-4" />
                      <div className="space-y-4">
                        <p className="font-medium">Order Items:</p>
                        <ul className="space-y-2">
                          {order.items.map((item, index) => (
                            <li key={index} className="flex justify-between">
                              <div>
                                <span className="font-medium">{item.name}</span>
                                <span className="text-sm text-muted-foreground"> × {item.quantity}</span>
                              </div>
                              <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </li>
                          ))}
                        </ul>
                        <Separator />
                        <div className="flex justify-between font-medium">
                          <span>Total</span>
                          <span>${order.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-between">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => toggleOrderDetails(order.id)}
                >
                  {expandedOrder === order.id ? "Hide Details" : "View Details"}
                </Button>
                <Button variant="default" size="sm">
                  Track Order
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-10">
            <p className="text-center text-muted-foreground mb-4">
              You don't have any current orders.
            </p>
            <Button asChild>
              <a href="/shop">Continue Shopping</a>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CurrentOrders;
