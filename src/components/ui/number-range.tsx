import { cn } from "@/lib/utils";
import { ComponentProps, useEffect, useState } from "react";
import { Input } from "./input";
import { Separator } from "./separator";

interface NumberRangeProps extends ComponentProps<"div"> {
  // minValue: number;
  // maxValue: number;
  onValueChange: (value: string) => void;
}

export default function NumberRange({
  className,
  // minValue,
  // maxValue,
  onValueChange,
  ...props
}: NumberRangeProps) {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const handleChange = (value: string) => {
    onValueChange(value);
  };

  useEffect(() => {
    if (min < max) {
      handleChange(`${min}-${max}`);
    }
  }, [min, max]);

  return (
    <div
      className={cn("flex flex-col items-center gap-2 w-full", className)}
      {...props}
    >
      <div className="flex items-center gap-2 justify-between w-full">
        <Input
          type="number"
          min={min}
          onChange={(e) => setMin(e.target.value)}
          className="w-full"
          placeholder="Min"
        />
        <div className="h-px w-2 shrink-0 bg-gray-600" />
        <Input
          type="number"
          max={max}
          onChange={(e) => setMax(e.target.value)}
          className="w-full"
          placeholder="Max"
        />
      </div>

      {min > max && (
        <span className="text-red-500 text-sm">
          Min value cannot be greater than max value
        </span>
      )}
    </div>
  );
}
