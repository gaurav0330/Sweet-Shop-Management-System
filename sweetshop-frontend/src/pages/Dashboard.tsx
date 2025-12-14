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
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState<number | null>(null);
  const { logout } = useAuth();

  const isAdmin = getUserRole() === "admin";

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const res = await api.get("/sweets");
      setSweets(res.data);
    } catch {
      toast({ title: "Failed to load sweets", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const purchaseSweet = async (id: number) => {
    try {
      await api.post(`/sweets/${id}/purchase`, { quantity: 1 });
      toast({ title: "Sweet purchased 🍩" });
      fetchSweets();
    } catch {
      toast({ title: "Purchase failed", variant: "destructive" });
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-lg text-muted-foreground">Loading sweets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-primary">
          Sweet Shop Dashboard 🍭
        </h1>
        <div className="flex gap-3">
          {isAdmin && (
            <Dialog open={openAddDialog} onOpenChange={setOpenAddDialog}>
              <DialogTrigger asChild>
                <Button>Add Sweet</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Sweet</DialogTitle>
                </DialogHeader>
                <SweetForm
                  submitText="Add Sweet"
                  onSubmit={handleAddSweet}
                  onClose={() => setOpenAddDialog(false)}
                />
              </DialogContent>
            </Dialog>
          )}
          <Button variant="secondary" onClick={logout}>
            Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sweets.map((sweet) => (
          <Card key={sweet.id}>
            <CardContent className="p-4 space-y-2">
              <h2 className="font-semibold text-lg">{sweet.name}</h2>
              <p className="text-sm text-muted-foreground">{sweet.category}</p>
              <p className="text-lg font-medium">₹ {sweet.price}</p>
              <p className="text-sm">
                Stock:{" "}
                <span
                  className={
                    sweet.quantity === 0 ? "text-destructive" : "text-green-600"
                  }
                >
                  {sweet.quantity}
                </span>
              </p>

              <Button
                className="w-full"
                disabled={sweet.quantity === 0}
                onClick={() => purchaseSweet(sweet.id)}
              >
                {sweet.quantity === 0 ? "Out of Stock" : "Purchase"}
              </Button>

              {isAdmin && (
                <div className="flex gap-2 pt-2">
                  <Dialog
                    open={openEditDialog === sweet.id}
                    onOpenChange={(open) =>
                      setOpenEditDialog(open ? sweet.id : null)
                    }
                  >
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="flex-1">
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Sweet</DialogTitle>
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
                    className="flex-1"
                    onClick={() => handleDeleteSweet(sweet.id)}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;