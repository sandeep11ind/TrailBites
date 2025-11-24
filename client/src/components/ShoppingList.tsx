import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Printer, Share2 } from "lucide-react";

type ShoppingItem = {
  id: string;
  name: string;
  quantity: string;
  category: string;
};

type ShoppingListProps = {
  items: ShoppingItem[];
};

export function ShoppingList({ items }: ShoppingListProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const categories = Array.from(new Set(items.map((item) => item.category)));

  const handlePrint = () => {
    console.log("Print shopping list triggered");
    window.print();
  };

  const handleShare = () => {
    console.log("Share shopping list triggered");
    if (navigator.share) {
      navigator.share({
        title: "Trail Chef Shopping List",
        text: items.map((item) => `${item.quantity} ${item.name}`).join("\n"),
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="font-display text-2xl">Shopping List</CardTitle>
            <CardDescription>
              {checkedItems.size} of {items.length} items checked
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={handlePrint}
              aria-label="Print shopping list"
              data-testid="button-print"
            >
              <Printer className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={handleShare}
              aria-label="Share shopping list"
              data-testid="button-share"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {categories.map((category) => (
          <div key={category} className="space-y-3">
            <h3 className="font-semibold text-muted-foreground">{category}</h3>
            <div className="space-y-2">
              {items
                .filter((item) => item.category === category)
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-md p-2 hover-elevate"
                    data-testid={`item-${item.id}`}
                  >
                    <Checkbox
                      id={item.id}
                      checked={checkedItems.has(item.id)}
                      onCheckedChange={() => toggleItem(item.id)}
                      aria-label={`${item.quantity} ${item.name}`}
                      data-testid={`checkbox-${item.id}`}
                    />
                    <label
                      htmlFor={item.id}
                      className={`flex-1 cursor-pointer select-none ${
                        checkedItems.has(item.id) ? "line-through opacity-50" : ""
                      }`}
                    >
                      <span className="font-medium">{item.quantity}</span> {item.name}
                    </label>
                  </div>
                ))}
            </div>
            {category !== categories[categories.length - 1] && <Separator />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
