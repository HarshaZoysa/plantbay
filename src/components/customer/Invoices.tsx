
import { useState } from "react";
import { 
  Table, TableBody, TableCaption, TableCell, 
  TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock invoice data
const mockInvoices = [
  {
    id: "INV-1234",
    orderId: "ORD-1234",
    date: "2023-11-15",
    total: 89.99,
    status: "paid",
    downloadUrl: "#",
  },
  {
    id: "INV-1235",
    orderId: "ORD-1235",
    date: "2023-12-10",
    total: 42.50,
    status: "paid",
    downloadUrl: "#",
  },
  {
    id: "INV-1236",
    orderId: "ORD-1236",
    date: "2024-01-05",
    total: 75.25,
    status: "refunded",
    downloadUrl: "#",
  },
  {
    id: "INV-1237",
    orderId: "ORD-1237",
    date: "2024-02-20",
    total: 129.99,
    status: "paid",
    downloadUrl: "#",
  },
];

const Invoices = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [email, setEmail] = useState("");
  const [sendingEmail, setSendingEmail] = useState<string | null>(null);
  
  const filteredInvoices = mockInvoices.filter(invoice => 
    invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.orderId.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleDownload = (invoiceId: string) => {
    toast({
      title: "Download Started",
      description: `Invoice ${invoiceId} is being downloaded.`,
    });
  };
  
  const handleEmailInvoice = (invoiceId: string) => {
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter an email address.",
        variant: "destructive",
      });
      return;
    }
    
    setSendingEmail(invoiceId);
    
    // Simulate sending email
    setTimeout(() => {
      setSendingEmail(null);
      setEmail("");
      toast({
        title: "Invoice Sent",
        description: `Invoice ${invoiceId} has been sent to ${email}.`,
      });
    }, 1500);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold">Invoices & Receipts</h3>
        <div className="w-1/3">
          <Input
            placeholder="Search by invoice or order ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Table>
        <TableCaption>A list of your invoices and receipts</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice ID</TableHead>
            <TableHead>Order ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredInvoices.length > 0 ? (
            filteredInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{invoice.orderId}</TableCell>
                <TableCell>{invoice.date}</TableCell>
                <TableCell>${invoice.total.toFixed(2)}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded text-xs capitalize ${
                    invoice.status === 'paid' ? 'bg-green-100 text-green-700' : 
                    invoice.status === 'refunded' ? 'bg-orange-100 text-orange-700' : 
                    'bg-gray-100'
                  }`}>
                    {invoice.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex items-center"
                      onClick={() => handleDownload(invoice.id)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    
                    {sendingEmail === invoice.id ? (
                      <div className="flex items-center space-x-1 border rounded px-2 py-1">
                        <Input 
                          className="h-7 w-32 text-xs"
                          type="email"
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 w-6"
                          onClick={() => handleEmailInvoice(invoice.id)}
                        >
                          <Mail className="h-3 w-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="flex items-center"
                        onClick={() => setSendingEmail(invoice.id)}
                      >
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8">
                No invoices found matching your search
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default Invoices;
