import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SweetFormProps = {
  initialData?: {
    name: string;
    category: string;
    price: number;
    quantity: number;
  };
  onSubmit: (data: any) => Promise<void>;
  submitText: string;
  onClose?: () => void;
};

const SweetForm = ({ initialData, onSubmit, submitText, onClose }: SweetFormProps) => {
  const [form, setForm] = useState(
    initialData || { name: "", category: "", price: 0, quantity: 0 }
  );
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await onSubmit({
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
      if (onClose) onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Name</Label>
        <Input name="name" value={form.name} onChange={handleChange} />
      </div>

      <div>
        <Label>Category</Label>
        <Input name="category" value={form.category} onChange={handleChange} />
      </div>

      <div>
        <Label>Price (₹)</Label>
        <Input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
        />
      </div>

      <div>
        <Label>Quantity</Label>
        <Input
          name="quantity"
          type="number"
          value={form.quantity}
          onChange={handleChange}
        />
      </div>

      <Button className="w-full" disabled={loading} onClick={handleSubmit}>
        {loading ? "Saving..." : submitText}
      </Button>
    </div>
  );
};

export default SweetForm;