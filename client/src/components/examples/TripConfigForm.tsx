import { TripConfigForm } from "../TripConfigForm";

export default function TripConfigFormExample() {
  const handleGenerate = (config: any) => {
    console.log("Generate meal plan:", config);
  };

  return (
    <div className="p-6">
      <TripConfigForm onGenerate={handleGenerate} />
    </div>
  );
}
