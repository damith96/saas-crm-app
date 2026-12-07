import { cn } from "@/lib/utils";
import { ComponentProps, useEffect, useState } from "react";
import { Input } from "./input";

interface NumberRangeProps extends ComponentProps<"div"> {
  value: string;
  onValueChange: (value: string) => void;
}

const SEPARATOR = ":";

function parseRange(value: string): [string, string] {
  const [min = "", max = ""] = value ? value.split(SEPARATOR) : [];
  return [min, max];
}

export default function NumberRange({
  className,
  value,
  onValueChange,
  ...props
}: NumberRangeProps) {
  const [min, setMin] = useState(() => parseRange(value)[0]);
  const [max, setMax] = useState(() => parseRange(value)[1]);

  useEffect(() => {
    const [nextMin, nextMax] = parseRange(value);
    setMin(nextMin);
    setMax(nextMax);
  }, [value]);

  const isInvalid = min !== "" && max !== "" && Number(min) > Number(max);

  const update = (nextMin: string, nextMax: string) => {
    setMin(nextMin);
    setMax(nextMax);

    const bothEmpty = nextMin === "" && nextMax === "";
    const valid =
      nextMin !== "" && nextMax !== "" && Number(nextMin) <= Number(nextMax);

    if (bothEmpty) onValueChange("");
    else if (valid) onValueChange(`${nextMin}${SEPARATOR}${nextMax}`);
  };

  return (
    <div
      className={cn("flex w-full flex-col items-center gap-2", className)}
      {...props}
    >
      <div className="flex w-full items-center justify-start gap-2">
        <Input
          type="number"
          aria-label="Minimum"
          aria-invalid={isInvalid}
          value={min}
          onChange={(e) => update(e.target.value, max)}
          placeholder="Min"
          className="max-w-20"
        />
        <div className="h-px w-2 shrink-0 bg-gray-600" />
        <Input
          type="number"
          aria-label="Maximum"
          aria-invalid={isInvalid}
          value={max}
          onChange={(e) => update(min, e.target.value)}
          placeholder="Max"
          className="max-w-20"
        />
      </div>

      {isInvalid && (
        <span className="text-sm text-red-500">
          Min value cannot be greater than max value
        </span>
      )}
    </div>
  );
}
