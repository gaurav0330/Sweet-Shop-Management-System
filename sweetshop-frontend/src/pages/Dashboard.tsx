import { useEffect, useState } from "react";
import api from "../lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import { useAuth } from "../context/AuthContext";
import { getUserRole } from "../lib/auth";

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
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sweets.map((sweet) => (
          <Card key={sweet.id}>
            <CardContent className="p-4 space-y-2">
              <h2 className="font-semibold text-lg">{sweet.name}</h2>
              <p className="text-sm text-muted-foreground">
                {sweet.category}
              </p>
              <p className="text-lg font-medium">₹ {sweet.price}</p>
              <p className="text-sm">
                Stock: <span className={sweet.quantity === 0 ? "text-destructive" : "text-green-600"}>{sweet.quantity}</span>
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
                  <Button size="sm" variant="outline" className="flex-1">
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" className="flex-1">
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