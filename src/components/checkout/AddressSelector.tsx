
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Check, MapPin, Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import AddressForm from "@/components/checkout/AddressForm";

type Address = {
  id: string;
  type: "shipping" | "billing";
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
};

// Mock addresses - in a real app this would come from a backend
const mockAddresses: Address[] = [
  {
    id: "addr1",
    type: "shipping",
    name: "Home",
    street: "123 Main St",
    city: "San Francisco",
    state: "California",
    zipCode: "94105",
    isDefault: true,
  },
  {
    id: "addr2",
    type: "shipping",
    name: "Work",
    street: "456 Market St",
    city: "San Francisco",
    state: "California",
    zipCode: "94103",
    isDefault: false,
  }
];

interface AddressSelectorProps {
  type: "shipping" | "billing";
  selectedAddressId: string | null;
  onSelectAddress: (id: string) => void;
}

const AddressSelector = ({ 
  type = "shipping", 
  selectedAddressId, 
  onSelectAddress 
}: AddressSelectorProps) => {
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [isAddingNew, setIsAddingNew] = useState(false);
  
  const filteredAddresses = addresses.filter(addr => addr.type === type);
  
  const handleAddNewAddress = (newAddress: Omit<Address, "id" | "isDefault">) => {
    const newId = `addr${Date.now()}`;
    const isFirstOfType = !addresses.some(addr => addr.type === newAddress.type);
    
    const addressToAdd = {
      ...newAddress,
      id: newId,
      isDefault: isFirstOfType,
    };
    
    setAddresses(prev => [...prev, addressToAdd]);
    onSelectAddress(newId);
    setIsAddingNew(false);
  };
  
  return (
    <div>
      {filteredAddresses.length > 0 ? (
        <RadioGroup 
          value={selectedAddressId || ""} 
          onValueChange={onSelectAddress}
          className="space-y-3"
        >
          {filteredAddresses.map((address) => (
            <div 
              key={address.id} 
              className={`border rounded-md p-4 ${selectedAddressId === address.id ? "border-primary" : ""}`}
            >
              <div className="flex items-start">
                <RadioGroupItem value={address.id} id={address.id} className="mt-1" />
                <Label htmlFor={address.id} className="flex-1 ml-3 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{address.name}</div>
                    {address.isDefault && (
                      <Badge className="bg-primary text-primary-foreground">Default</Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {address.street}<br />
                    {address.city}, {address.state} {address.zipCode}
                  </div>
                </Label>
              </div>
            </div>
          ))}
        </RadioGroup>
      ) : (
        <div className="text-center py-8 border rounded-md">
          <MapPin className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-muted-foreground">No {type} addresses found</p>
        </div>
      )}
      
      <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
        <DialogTrigger asChild>
          <Button variant="outline" className="mt-4 w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add New Address
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Address</DialogTitle>
          </DialogHeader>
          <AddressForm onAddAddress={handleAddNewAddress} addressType={type} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddressSelector;
