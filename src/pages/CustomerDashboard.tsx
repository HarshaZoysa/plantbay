
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OrderHistory from "@/components/customer/OrderHistory";
import ProfileSettings from "@/components/customer/ProfileSettings";
import AddressManagement from "@/components/customer/AddressManagement";
import CurrentOrders from "@/components/customer/CurrentOrders";
import Invoices from "@/components/customer/Invoices";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";

const CustomerDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("orders");
  
  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Dashboard</h1>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="mb-4">
            <h2 className="text-xl">Welcome back, {user?.name}!</h2>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-5 mb-8">
              <TabsTrigger value="orders">Current Orders</TabsTrigger>
              <TabsTrigger value="history">Order History</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="addresses">Addresses</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
            </TabsList>
            
            <TabsContent value="orders" className="pt-4">
              <CurrentOrders />
            </TabsContent>
            
            <TabsContent value="history" className="pt-4">
              <OrderHistory />
            </TabsContent>
            
            <TabsContent value="profile" className="pt-4">
              <ProfileSettings />
            </TabsContent>
            
            <TabsContent value="addresses" className="pt-4">
              <AddressManagement />
            </TabsContent>
            
            <TabsContent value="invoices" className="pt-4">
              <Invoices />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default CustomerDashboard;
