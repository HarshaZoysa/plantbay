
import { useState } from "react";
import { 
  Table, TableBody, TableCaption, TableCell, 
  TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock data for orders
const mockOrders = [
  {
    id: "ORD-1234",
    date: "2023-11-15",
    total: 89.99,
    status: "completed",
    items: "Swiss Cheese Plant, Terracotta Pot",
  },
  {
    id: "ORD-1235",
    date: "2023-12-10",
    total: 42.50,
    status: "completed",
    items: "Snake Plant, Plant Food",
  },
  {
    id: "ORD-1236",
    date: "2024-01-05",
    total: 75.25,
    status: "canceled",
    items: "Fiddle Leaf Fig, Premium Soil",
  },
  {
    id: "ORD-1237",
    date: "2024-02-20",
    total: 129.99,
    status: "pending",
    items: "Monstera Deliciosa, Large Planter, Watering Can",
  },
];

const OrderHistory = () => {
  const [filter, setFilter] = useState("all");
  
  const filteredOrders = filter === "all" 
    ? mockOrders 
    : mockOrders.filter(order => order.status === filter);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "completed":
        return <Badge variant="outline" className="bg-green-100 text-green-700">Completed</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-700">Pending</Badge>;
      case "canceled":
        return <Badge variant="outline" className="bg-red-100 text-red-700">Canceled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold">Order History</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Filter by:</span>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Orders" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="canceled">Canceled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Table>
        <TableCaption>A list of your previous orders</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Items</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>{order.items}</TableCell>
                <TableCell>${order.total.toFixed(2)}</TableCell>
                <TableCell>{getStatusBadge(order.status)}</TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">View Details</Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8">
                No orders found matching your filter
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default OrderHistory;
