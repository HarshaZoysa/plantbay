
import React from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

interface ProductQuantitySelectorProps {
  quantity: number;
  maxQuantity: number;
  onUpdate: (quantity: number) => void;
}

const ProductQuantitySelector = ({ quantity, maxQuantity, onUpdate }: ProductQuantitySelectorProps) => {
  const increment = () => {
    if (quantity < maxQuantity) {
      onUpdate(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      onUpdate(quantity - 1);
    }
  };

  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium">Quantity:</span>
      <div className="flex items-center border rounded">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={decrement}
          disabled={quantity <= 1}
        >
          <Minus className="h-4 w-4" />
        </Button>

        <span className="w-8 text-center">{quantity}</span>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={increment}
          disabled={quantity >= maxQuantity}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default ProductQuantitySelector;
