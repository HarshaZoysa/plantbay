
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
import { Input } from "@/components/ui/input";
import { UserMinus, UserX, Search } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { Badge } from "@/components/ui/badge";

// Mock customers data
const initialCustomers = [
  { 
    id: "USR-001", 
    name: "John Doe", 
    email: "john.doe@example.com", 
    joinDate: "2025-03-15", 
    orders: 3,
    status: "active" 
  },
  { 
    id: "USR-002", 
    name: "Jane Smith", 
    email: "jane.smith@example.com", 
    joinDate: "2025-04-02", 
    orders: 1,
    status: "active" 
  },
  { 
    id: "USR-003", 
    name: "Mike Johnson", 
    email: "mike.johnson@example.com", 
    joinDate: "2025-02-28", 
    orders: 5,
    status: "active" 
  },
  { 
    id: "USR-004", 
    name: "Sarah Williams", 
    email: "sarah.williams@example.com", 
    joinDate: "2025-05-01", 
    orders: 2,
    status: "suspended" 
  },
];

const CustomersPanel = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCustomers, setFilteredCustomers] = useState(initialCustomers);
  
  const handleSuspendCustomer = (id: string) => {
    if (window.confirm("Are you sure you want to suspend this customer?")) {
      const updatedCustomers = customers.map(customer => 
        customer.id === id 
          ? { ...customer, status: customer.status === "active" ? "suspended" : "active" } 
          : customer
      );
      
      setCustomers(updatedCustomers);
      setFilteredCustomers(
        searchQuery 
          ? updatedCustomers.filter(customer => customer.id.toLowerCase().includes(searchQuery.toLowerCase()))
          : updatedCustomers
      );
      
      toast({
        title: "Customer status updated",
        description: "The customer status has been updated successfully.",
      });
    }
  };
  
  const handleDeleteCustomer = (id: string) => {
    if (window.confirm("Are you sure you want to delete this customer? This action cannot be undone.")) {
      const updatedCustomers = customers.filter(customer => customer.id !== id);
      setCustomers(updatedCustomers);
      setFilteredCustomers(
        searchQuery 
          ? updatedCustomers.filter(customer => customer.id.toLowerCase().includes(searchQuery.toLowerCase()))
          : updatedCustomers
      );
      
      toast({
        title: "Customer deleted",
        description: "The customer has been successfully deleted.",
        variant: "destructive",
      });
    }
  };
  
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredCustomers(customers);
      return;
    }
    
    const filtered = customers.filter(customer => 
      customer.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setFilteredCustomers(filtered);
    
    if (filtered.length === 0) {
      toast({
        title: "No customers found",
        description: `No customers matching ID "${searchQuery}" were found.`,
        variant: "destructive",
      });
    }
  };
  
  const handleClearSearch = () => {
    setSearchQuery("");
    setFilteredCustomers(customers);
  };
  
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Customers Management</h2>
      
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder="Search by Customer ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pr-10"
          />
          {searchQuery && (
            <button 
              onClick={handleClearSearch}
              className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          )}
        </div>
        <Button 
          onClick={handleSearch}
          variant="outline" 
          className="flex items-center gap-2"
        >
          <Search size={16} />
          Search
        </Button>
      </div>
      
      <Table>
        <TableCaption>List of all registered customers</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Join Date</TableHead>
            <TableHead>Orders</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.id}</TableCell>
                <TableCell>{customer.name}</TableCell>
                <TableCell>{customer.email}</TableCell>
                <TableCell>{customer.joinDate}</TableCell>
                <TableCell>{customer.orders}</TableCell>
                <TableCell>
                  <Badge variant={customer.status === "active" ? "default" : "destructive"}>
                    {customer.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleSuspendCustomer(customer.id)}
                      title={customer.status === "active" ? "Suspend Customer" : "Activate Customer"}
                    >
                      <UserMinus size={16} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDeleteCustomer(customer.id)}
                      title="Delete Customer"
                    >
                      <UserX size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-4">
                No customers found matching your search criteria.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default CustomersPanel;
