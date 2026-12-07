import { cn } from "@/lib/utils";
import { ComponentProps, useEffect, useState } from "react";
import { Input } from "./input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { date } from "zod/v3";
import { format } from "date-fns/format";

interface DateRangeProps extends ComponentProps<"div"> {
  value: string;
  onValueChange: (value: string) => void;
}

const SEPARATOR = "|";

function parseRange(value: string): [string, string] {
  const [from = "", to = ""] = value ? value.split(SEPARATOR) : [];
  return [from, to];
}

export default function DateRange({
  className,
  value,
  onValueChange,
  ...props
}: DateRangeProps) {
  const [fromDate, setFromDate] = useState(() => parseRange(value)[0]);
  const [toDate, setToDate] = useState(() => parseRange(value)[1]);

  useEffect(() => {
    const [nextMin, nextMax] = parseRange(value);
    setFromDate(nextMin);
    setToDate(nextMax);
  }, [value]);

  const isInvalid =
    fromDate !== "" &&
    toDate !== "" &&
    Date.parse(fromDate) > Date.parse(toDate);

  const update = (nextFrom: string, nextTo: string) => {
    setFromDate(nextFrom);
    setToDate(nextTo);

    const bothEmpty = nextFrom === "" && nextTo === "";
    const valid =
      nextFrom !== "" &&
      nextTo !== "" &&
      Date.parse(nextFrom) <= Date.parse(nextTo);

    if (bothEmpty) onValueChange("");
    else if (valid) onValueChange(`${nextFrom}${SEPARATOR}${nextTo}`);
  };

  return (
    <div
      className={cn("flex w-full flex-col items-center gap-2", className)}
      {...props}
    >
      <div className="flex w-full items-center justify-start gap-2">
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id="date-picker-from"
                aria-invalid={isInvalid}
                className="justify-start font-normal min-w-25"
              >
                {fromDate ? (
                  format(fromDate, "P")
                ) : (
                  <span className="text-muted-foreground">From Date</span>
                )}
              </Button>
            }
          />
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={new Date(fromDate)}
              onSelect={(date) => update(date?.toISOString() ?? "", toDate)}
            />
          </PopoverContent>
        </Popover>
        <div className="h-px w-2 shrink-0 bg-gray-600" />
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id="date-picker-to"
                aria-invalid={isInvalid}
                className="justify-start font-normal min-w-25"
              >
                {toDate ? (
                  format(toDate, "P")
                ) : (
                  <span className="text-muted-foreground">To Date</span>
                )}
              </Button>
            }
          />
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={new Date(toDate)}
              onSelect={(date) => update(fromDate, date?.toISOString() ?? "")}
            />
          </PopoverContent>
        </Popover>
      </div>

      {isInvalid && (
        <span className="text-sm text-red-500">
          From Date cannot be greater than To Date
        </span>
      )}
    </div>
  );
}
