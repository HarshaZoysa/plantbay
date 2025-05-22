
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Check, MapPin, Plus, X } from "lucide-react";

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
    type: "billing",
    name: "Work",
    street: "456 Market St",
    city: "San Francisco",
    state: "California",
    zipCode: "94103",
    isDefault: true,
  },
];

const AddressManagement = () => {
  const { toast } = useToast();
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [isEditingId, setIsEditingId] = useState<string | null>(null);
  
  const [newAddress, setNewAddress] = useState<Omit<Address, "id" | "isDefault">>({
    type: "shipping",
    name: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
  });
  
  const handleAddressChange = (field: string, value: string) => {
    setNewAddress(prev => ({ ...prev, [field]: value }));
  };
  
  const handleAddAddress = () => {
    // Validate form
    if (!newAddress.name || !newAddress.street || !newAddress.city || 
        !newAddress.state || !newAddress.zipCode) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all address fields.",
        variant: "destructive",
      });
      return;
    }
    
    const newId = `addr${Date.now()}`;
    
    // Check if this is the first address of its type
    const isFirstOfType = !addresses.some(addr => addr.type === newAddress.type);
    
    const addressToAdd = {
      ...newAddress,
      id: newId,
      isDefault: isFirstOfType,
    };
    
    setAddresses(prev => [...prev, addressToAdd]);
    setIsAddingAddress(false);
    setNewAddress({
      type: "shipping",
      name: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
    });
    
    toast({
      title: "Address Added",
      description: "Your new address has been saved.",
    });
  };
  
  const handleEditAddress = (id: string) => {
    const addressToEdit = addresses.find(addr => addr.id === id);
    if (addressToEdit) {
      setIsEditingId(id);
      setNewAddress({
        type: addressToEdit.type,
        name: addressToEdit.name,
        street: addressToEdit.street,
        city: addressToEdit.city,
        state: addressToEdit.state,
        zipCode: addressToEdit.zipCode,
      });
      setIsAddingAddress(true);
    }
  };
  
  const handleUpdateAddress = () => {
    if (!isEditingId) return;
    
    // Validate form
    if (!newAddress.name || !newAddress.street || !newAddress.city || 
        !newAddress.state || !newAddress.zipCode) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all address fields.",
        variant: "destructive",
      });
      return;
    }
    
    setAddresses(prev => 
      prev.map(addr => 
        addr.id === isEditingId 
          ? { ...addr, ...newAddress }
          : addr
      )
    );
    
    setIsAddingAddress(false);
    setIsEditingId(null);
    setNewAddress({
      type: "shipping",
      name: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
    });
    
    toast({
      title: "Address Updated",
      description: "Your address has been updated successfully.",
    });
  };
  
  const handleRemoveAddress = (id: string) => {
    const addressToRemove = addresses.find(addr => addr.id === id);
    if (!addressToRemove) return;
    
    // Check if this is a default address
    if (addressToRemove.isDefault) {
      toast({
        title: "Cannot Remove Default Address",
        description: `Please set another ${addressToRemove.type} address as default first.`,
        variant: "destructive",
      });
      return;
    }
    
    setAddresses(prev => prev.filter(addr => addr.id !== id));
    toast({
      title: "Address Removed",
      description: "The address has been removed from your account.",
    });
  };
  
  const handleSetDefault = (id: string, type: "shipping" | "billing") => {
    setAddresses(prev => 
      prev.map(addr => ({
        ...addr,
        isDefault: addr.id === id && addr.type === type ? true : 
                  addr.type === type ? false : addr.isDefault
      }))
    );
    
    toast({
      title: "Default Address Updated",
      description: `Your default ${type} address has been updated.`,
    });
  };
  
  const shippingAddresses = addresses.filter(addr => addr.type === "shipping");
  const billingAddresses = addresses.filter(addr => addr.type === "billing");
  
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-semibold">Manage Your Addresses</h3>
        {!isAddingAddress && (
          <Button onClick={() => setIsAddingAddress(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Address
          </Button>
        )}
      </div>
      
      {isAddingAddress ? (
        <Card>
          <CardHeader>
            <CardTitle>{isEditingId ? "Edit Address" : "Add New Address"}</CardTitle>
            <CardDescription>
              {isEditingId ? "Update your address information" : "Fill in the details for your new address"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="addressType">Address Type</Label>
              <Select 
                value={newAddress.type} 
                onValueChange={(value) => handleAddressChange("type", value as "shipping" | "billing")}
                disabled={!!isEditingId}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select address type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="shipping">Shipping Address</SelectItem>
                  <SelectItem value="billing">Billing Address</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="addressName">Address Name</Label>
              <Input
                id="addressName"
                placeholder="Home, Work, etc."
                value={newAddress.name}
                onChange={(e) => handleAddressChange("name", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="street">Street Address</Label>
              <Input
                id="street"
                placeholder="123 Main St"
                value={newAddress.street}
                onChange={(e) => handleAddressChange("street", e.target.value)}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="City"
                  value={newAddress.city}
                  onChange={(e) => handleAddressChange("city", e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  placeholder="State"
                  value={newAddress.state}
                  onChange={(e) => handleAddressChange("state", e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="zipCode">ZIP Code</Label>
              <Input
                id="zipCode"
                placeholder="ZIP Code"
                value={newAddress.zipCode}
                onChange={(e) => handleAddressChange("zipCode", e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => {
              setIsAddingAddress(false);
              setIsEditingId(null);
              setNewAddress({
                type: "shipping",
                name: "",
                street: "",
                city: "",
                state: "",
                zipCode: "",
              });
            }}>
              Cancel
            </Button>
            <Button onClick={isEditingId ? handleUpdateAddress : handleAddAddress}>
              {isEditingId ? "Update Address" : "Save Address"}
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium mb-4">Shipping Addresses</h4>
              {shippingAddresses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {shippingAddresses.map((address) => (
                    <Card key={address.id} className={`${address.isDefault ? "border-primary" : ""}`}>
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                            <CardTitle className="text-lg">{address.name}</CardTitle>
                          </div>
                          {address.isDefault && (
                            <Badge className="bg-primary text-white">Default</Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="py-2">
                        <p className="text-sm">{address.street}</p>
                        <p className="text-sm">{address.city}, {address.state} {address.zipCode}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between pt-2">
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditAddress(address.id)}
                          >
                            Edit
                          </Button>
                          {!address.isDefault && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRemoveAddress(address.id)}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Remove
                            </Button>
                          )}
                        </div>
                        {!address.isDefault && (
                          <Button 
                            variant="outline"
                            size="sm"
                            onClick={() => handleSetDefault(address.id, "shipping")}
                          >
                            <Check className="h-4 w-4 mr-1" />
                            Set as Default
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-6 text-center">
                    <p className="text-muted-foreground">No shipping addresses added yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
            
            <div>
              <h4 className="text-lg font-medium mb-4">Billing Addresses</h4>
              {billingAddresses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {billingAddresses.map((address) => (
                    <Card key={address.id} className={`${address.isDefault ? "border-primary" : ""}`}>
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                            <CardTitle className="text-lg">{address.name}</CardTitle>
                          </div>
                          {address.isDefault && (
                            <Badge variant="outline" className="bg-primary text-white">Default</Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="py-2">
                        <p className="text-sm">{address.street}</p>
                        <p className="text-sm">{address.city}, {address.state} {address.zipCode}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between pt-2">
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditAddress(address.id)}
                          >
                            Edit
                          </Button>
                          {!address.isDefault && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRemoveAddress(address.id)}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Remove
                            </Button>
                          )}
                        </div>
                        {!address.isDefault && (
                          <Button 
                            variant="outline"
                            size="sm"
                            onClick={() => handleSetDefault(address.id, "billing")}
                          >
                            <Check className="h-4 w-4 mr-1" />
                            Set as Default
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-6 text-center">
                    <p className="text-muted-foreground">No billing addresses added yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AddressManagement;
