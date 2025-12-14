import { useEffect, useState } from "react";
import api from "../lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import { useAuth } from "../context/AuthContext";
import { getUserRole } from "../lib/auth";
import SweetForm from "../components/SweetForm";
import { 
  ShoppingCart, 
  Plus, 
  Edit, 
  Trash2, 
  LogOut,
  Loader2,
  CheckCircle2,
  Candy,
  Minus
} from "lucide-react";
import { Label } from "@/components/ui/label";

type Sweet = {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
};

const Dashboard = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchasingId, setPurchasingId] = useState<number | null>(null);
  const [purchasedId, setPurchasedId] = useState<number | null>(null);
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState<number | null>(null);
  const { logout } = useAuth();

  const isAdmin = getUserRole() === "admin";

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const res = await api.get("/sweets");
      setSweets(res.data);
      // Initialize quantities to 1 for each sweet
      const initialQuantities: Record<number, number> = {};
      res.data.forEach((sweet: Sweet) => {
        initialQuantities[sweet.id] = 1;
      });
      setQuantities(initialQuantities);
    } catch {
      toast({ title: "Failed to load sweets", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = (sweetId: number, change: number) => {
    setQuantities(prev => {
      const sweet = sweets.find(s => s.id === sweetId);
      if (!sweet) return prev;
      
      const currentQty = prev[sweetId] || 1;
      const newQty = Math.max(1, Math.min(sweet.quantity, currentQty + change));
      
      return { ...prev, [sweetId]: newQty };
    });
  };

  const setQuantityDirect = (sweetId: number, value: string) => {
    const sweet = sweets.find(s => s.id === sweetId);
    if (!sweet) return;
    
    const numValue = parseInt(value) || 1;
    const validQty = Math.max(1, Math.min(sweet.quantity, numValue));
    
    setQuantities(prev => ({ ...prev, [sweetId]: validQty }));
  };

  const purchaseSweet = async (id: number) => {
    const quantity = quantities[id] || 1;
    
    try {
      setPurchasingId(id);
      await api.post(`/sweets/${id}/purchase`, { quantity });
      
      // Show success state
      setPurchasedId(id);
      const sweet = sweets.find(s => s.id === id);
      toast({ 
        title: `${quantity} ${sweet?.name} purchased! 🍩`,
        description: `Total: ₹${(sweet?.price || 0) * quantity}`
      });
      
      // Reset after animation
      setTimeout(() => {
        setPurchasedId(null);
        setQuantities(prev => ({ ...prev, [id]: 1 }));
        fetchSweets();
      }, 1500);
    } catch (error: any) {
      const errorMsg = error?.response?.data?.error || "Purchase failed";
      toast({ title: errorMsg, variant: "destructive" });
    } finally {
      setPurchasingId(null);
    }
  };

  const handleAddSweet = async (data: any) => {
    try {
      await api.post("/sweets", data);
      toast({ title: "Sweet added 🍬" });
      setOpenAddDialog(false);
      fetchSweets();
    } catch {
      toast({ title: "Failed to add sweet", variant: "destructive" });
    }
  };

  const handleEditSweet = async (id: number, data: any) => {
    try {
      await api.put(`/sweets/${id}`, data);
      toast({ title: "Sweet updated 🍭" });
      setOpenEditDialog(null);
      fetchSweets();
    } catch {
      toast({ title: "Failed to update sweet", variant: "destructive" });
    }
  };

  const handleDeleteSweet = async (id: number) => {
    if (!confirm("Are you sure you want to delete this sweet?")) return;

    try {
      await api.delete(`/sweets/${id}`);
      toast({ title: "Sweet deleted 🗑️" });
      fetchSweets();
    } catch {
      toast({ title: "Failed to delete sweet", variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted">
        <div className="text-center space-y-4">
          <Candy className="w-16 h-16 text-primary animate-bounce mx-auto" />
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-lg text-muted-foreground font-medium">Loading sweets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 animate-in fade-in slide-in-from-top duration-500">
        <div>
          <h1 className="text-3xl font-bold text-primary flex items-center gap-2">
            <Candy className="w-8 h-8" />
            Sweet Shop Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isAdmin ? "Admin Panel" : "Browse and purchase your favorite sweets"}
          </p>
        </div>
        <div className="flex gap-3">
          {isAdmin && (
            <Dialog open={openAddDialog} onOpenChange={setOpenAddDialog}>
              <DialogTrigger asChild>
                <Button className="gap-2 shadow-lg hover:shadow-xl transition-all">
                  <Plus className="w-4 h-4" />
                  Add Sweet
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Sweet
                  </DialogTitle>
                </DialogHeader>
                <SweetForm
                  submitText="Add Sweet"
                  onSubmit={handleAddSweet}
                  onClose={() => setOpenAddDialog(false)}
                />
              </DialogContent>
            </Dialog>
          )}
          <Button 
            variant="secondary" 
            onClick={logout}
            className="gap-2 shadow-md hover:shadow-lg transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Sweets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sweets.map((sweet, index) => {
          const selectedQty = quantities[sweet.id] || 1;
          const totalPrice = sweet.price * selectedQty;

          return (
            <Card 
              key={sweet.id}
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 space-y-3">
                {/* Sweet Icon */}
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Candy className="w-6 h-6 text-primary" />
                </div>

                {/* Sweet Details */}
                <div>
                  <h2 className="font-bold text-xl">{sweet.name}</h2>
                  <p className="text-sm text-muted-foreground capitalize">
                    {sweet.category}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Price per unit</p>
                    <p className="text-xl font-bold text-primary">₹{sweet.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Available</p>
                    <p className={`text-xl font-bold ${
                      sweet.quantity === 0 
                        ? "text-destructive" 
                        : sweet.quantity < 5 
                        ? "text-orange-600" 
                        : "text-green-600"
                    }`}>
                      {sweet.quantity}
                    </p>
                  </div>
                </div>

                {/* USER ONLY: Quantity Selector + Purchase Button */}
                {!isAdmin && (
                  <>
                    {/* Quantity Selector */}
                    {sweet.quantity > 0 && (
                      <div className="space-y-2 border-t pt-3">
                        <Label className="text-xs text-muted-foreground">Quantity</Label>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(sweet.id, -1)}
                            disabled={selectedQty <= 1 || purchasingId === sweet.id}
                            className="h-9 w-9 p-0"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          
                          <input
                            type="number"
                            min="1"
                            max={sweet.quantity}
                            value={selectedQty}
                            onChange={(e) => setQuantityDirect(sweet.id, e.target.value)}
                            disabled={purchasingId === sweet.id}
                            className="w-16 h-9 text-center border rounded-md text-sm font-semibold focus:ring-2 focus:ring-primary focus:outline-none"
                          />
                          
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(sweet.id, 1)}
                            disabled={selectedQty >= sweet.quantity || purchasingId === sweet.id}
                            className="h-9 w-9 p-0"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>

                          <div className="ml-auto text-right">
                            <p className="text-xs text-muted-foreground">Total</p>
                            <p className="text-lg font-bold text-primary">₹{totalPrice}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Purchase Button */}
                    <Button
                      className={`w-full gap-2 transition-all duration-300 ${
                        purchasedId === sweet.id 
                          ? "bg-green-600 hover:bg-green-600" 
                          : ""
                      }`}
                      disabled={sweet.quantity === 0 || purchasingId === sweet.id}
                      onClick={() => purchaseSweet(sweet.id)}
                    >
                      {purchasingId === sweet.id ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Processing...
                        </>
                      ) : purchasedId === sweet.id ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Purchased!
                        </>
                      ) : sweet.quantity === 0 ? (
                        "Out of Stock"
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          Add {selectedQty > 1 ? `${selectedQty} ` : ''}to Cart
                        </>
                      )}
                    </Button>
                  </>
                )}

                {/* ADMIN ONLY: Edit/Delete Controls */}
                {isAdmin && (
                  <div className="flex gap-2 pt-2 border-t mt-2">
                    <Dialog
                      open={openEditDialog === sweet.id}
                      onOpenChange={(open) =>
                        setOpenEditDialog(open ? sweet.id : null)
                      }
                    >
                      <DialogTrigger asChild>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1 gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Edit className="w-3 h-3" />
                          Edit
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <Edit className="w-5 h-5" />
                            Edit Sweet
                          </DialogTitle>
                        </DialogHeader>
                        <SweetForm
                          initialData={sweet}
                          submitText="Update Sweet"
                          onSubmit={(data) => handleEditSweet(sweet.id, data)}
                          onClose={() => setOpenEditDialog(null)}
                        />
                      </DialogContent>
                    </Dialog>

                    <Button
                      size="sm"
                      variant="destructive"
                      className="flex-1 gap-2 hover:bg-red-700 transition-colors"
                      onClick={() => handleDeleteSweet(sweet.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                      Delete
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {sweets.length === 0 && (
        <div className="text-center py-16 animate-in fade-in">
          <Candy className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold text-muted-foreground">No sweets available</h3>
          <p className="text-sm text-muted-foreground mt-2">
            {isAdmin ? "Add your first sweet to get started!" : "Check back later for new sweets!"}
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;