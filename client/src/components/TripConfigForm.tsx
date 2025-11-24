import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Minus, Plus, Sparkles } from "lucide-react";

const DIETARY_OPTIONS = [
  { id: "vegetarian", label: "Vegetarian" },
  { id: "vegan", label: "Vegan" },
  { id: "gluten-free", label: "Gluten-Free" },
  { id: "dairy-free", label: "Dairy-Free" },
  { id: "keto", label: "Keto" },
  { id: "paleo", label: "Paleo" },
  { id: "nut-allergy", label: "Nut Allergy" },
];

const ACTIVITY_LEVELS = ["Light", "Moderate", "Strenuous"];

type TripConfigFormProps = {
  onGenerate?: (config: {
    days: number;
    people: number;
    activityLevel: string;
    dietary: string[];
  }) => void;
};

export function TripConfigForm({ onGenerate }: TripConfigFormProps) {
  const [days, setDays] = useState(3);
  const [people, setPeople] = useState(2);
  const [activityLevel, setActivityLevel] = useState(1);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);

  const toggleDietary = (id: string) => {
    setSelectedDietary((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    onGenerate?.({
      days,
      people,
      activityLevel: ACTIVITY_LEVELS[activityLevel],
      dietary: selectedDietary,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-2xl">Plan Your Adventure</CardTitle>
        <CardDescription>
          Configure your trip details and dietary preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="days">Number of Days</Label>
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                onClick={() => setDays(Math.max(1, days - 1))}
                aria-label="Decrease days"
                data-testid="button-decrease-days"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                id="days"
                type="number"
                value={days}
                onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
                className="text-center"
                min="1"
                max="30"
                aria-label="Number of days"
                data-testid="input-days"
              />
              <Button
                size="icon"
                variant="outline"
                onClick={() => setDays(days + 1)}
                aria-label="Increase days"
                data-testid="button-increase-days"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="people">Number of People</Label>
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                onClick={() => setPeople(Math.max(1, people - 1))}
                aria-label="Decrease people"
                data-testid="button-decrease-people"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                id="people"
                type="number"
                value={people}
                onChange={(e) => setPeople(Math.max(1, parseInt(e.target.value) || 1))}
                className="text-center"
                min="1"
                max="20"
                aria-label="Number of people"
                data-testid="input-people"
              >
              </Input>
              <Button
                size="icon"
                variant="outline"
                onClick={() => setPeople(people + 1)}
                aria-label="Increase people"
                data-testid="button-increase-people"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="activity-slider">
            Activity Level: <span className="font-semibold">{ACTIVITY_LEVELS[activityLevel]}</span>
          </Label>
          <Slider
            id="activity-slider"
            value={[activityLevel]}
            onValueChange={(value) => setActivityLevel(value[0])}
            min={0}
            max={2}
            step={1}
            aria-label="Activity level slider"
            data-testid="slider-activity"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Light</span>
            <span>Moderate</span>
            <span>Strenuous</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Dietary Preferences</Label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Dietary preferences">
            {DIETARY_OPTIONS.map((option) => (
              <Badge
                key={option.id}
                variant={selectedDietary.includes(option.id) ? "default" : "outline"}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => toggleDietary(option.id)}
                role="checkbox"
                aria-checked={selectedDietary.includes(option.id)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleDietary(option.id);
                  }
                }}
                data-testid={`badge-dietary-${option.id}`}
              >
                {option.label}
              </Badge>
            ))}
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          className="w-full"
          size="lg"
          data-testid="button-generate-plan"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Generate Meal Plan
        </Button>
      </CardContent>
    </Card>
  );
}
