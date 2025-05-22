
import { useState } from "react";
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
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Package, PackageCheck, Check } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

// Mock orders data
const initialOrders = [
  { 
    id: "ORD-001", 
    customer: "John Doe", 
    date: "2025-05-12", 
    total: 79.97, 
    status: "pending",
    items: ["Snake Plant", "Peace Lily", "Monstera"]
  },
  { 
    id: "ORD-002", 
    customer: "Jane Smith", 
    date: "2025-05-11", 
    total: 45.98, 
    status: "processing",
    items: ["Rose Bush", "Lavender"]
  },
  { 
    id: "ORD-003", 
    customer: "Mike Johnson", 
    date: "2025-05-10", 
    total: 24.99, 
    status: "shipped",
    items: ["Snake Plant"]
  },
  { 
    id: "ORD-004", 
    customer: "Sarah Williams", 
    date: "2025-05-09", 
    total: 55.98, 
    status: "delivered",
    items: ["Peace Lily", "Lavender"]
  },
];

const OrdersPanel = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  
  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    
    toast({
      title: "Order status updated",
      description: `Order ${orderId} has been marked as ${newStatus}.`,
    });
  };
  
  const toggleOrderDetails = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Package size={16} className="text-yellow-500" />;
      case "shipped":
        return <PackageCheck size={16} className="text-blue-500" />;
      case "delivered":
        return <Check size={16} className="text-green-500" />;
      default:
        return null;
    }
  };
  
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Orders Management</h2>
      
      <Table>
        <TableCaption>List of all orders</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <>
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>${order.total.toFixed(2)}</TableCell>
                <TableCell className="flex items-center gap-2">
                  {getStatusIcon(order.status)}
                  <span className="capitalize">{order.status}</span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Select 
                      defaultValue={order.status}
                      onValueChange={(value) => handleStatusChange(order.id, value)}
                    >
                      <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Update Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="shipped">Shipped</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm" onClick={() => toggleOrderDetails(order.id)}>
                      {expandedOrder === order.id ? "Hide" : "View"}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
              {expandedOrder === order.id && (
                <TableRow>
                  <TableCell colSpan={6} className="bg-muted/20">
                    <div className="p-4">
                      <h4 className="font-medium mb-2">Order Items:</h4>
                      <ul className="list-disc pl-5">
                        {order.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default OrdersPanel;
