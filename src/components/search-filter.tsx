import {
  ISearchFilterParams,
  ISearchFilterSchema,
} from "@/interfaces/search-filter-schema";
import { Card, CardContent } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "./ui/button";
import { ChevronDownIcon } from "lucide-react";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Controller, useForm, UseFormReturn } from "react-hook-form";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import NumberRange from "./ui/number-range";
import DateRange from "./ui/date-range";

interface ISearchFilterProps extends ISearchFilterSchema {
  onSearch: (searchFilters: Record<string, string>) => void;
}

export default function SearchFilter({
  fields,
  initialValues = {},
  onSearch,
}: ISearchFilterProps) {
  const form = useForm<typeof initialValues>({
    defaultValues: initialValues,
  });

  const handleSubmit = (data: Record<string, string>) => {
    const updatedData = Object.fromEntries(
      Object.entries(data).filter(([_, value]) => Boolean(value)),
    );

    onSearch(updatedData);
  };

  return (
    <Card className="w-full pt-2 min-h-20">
      <CardContent>
        <Collapsible>
          <CollapsibleTrigger
            render={
              <Button
                variant="ghost"
                className="w-full text-base aria-expanded:bg-transparent hover:bg-transparent"
              >
                Search
                <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
              </Button>
            }
          />
          <CollapsibleContent className="p-2.5 text-sm">
            <form
              className="w-full space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(form.getValues());
              }}
            >
              <FieldGroup className="grid md:grid-cols-3 lg:grid-cols-4">
                {getFields(fields, form)}
              </FieldGroup>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant={"outline"}
                  onClick={() => {
                    const emptyValues = Object.fromEntries(
                      fields.map((f) => [f.id, ""]),
                    );
                    form.reset(emptyValues);
                  }}
                >
                  Clear
                </Button>
                <Button type="submit">Search</Button>
              </div>
            </form>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}

function getFields(fields: ISearchFilterParams[], form: UseFormReturn) {
  return fields.map((field) => {
    switch (field.type) {
      case "text":
      case "email":
        return (
          <Controller
            key={field.id}
            control={form.control}
            name={field.id}
            render={({ field: controllerField }) => (
              <Field>
                <FieldLabel htmlFor={field.id}>{field.name}</FieldLabel>
                <Input
                  {...controllerField}
                  placeholder={field.placeholder}
                  value={controllerField.value ?? ""}
                />
              </Field>
            )}
          />
        );
      case "select":
        return (
          <Controller
            key={field.id}
            control={form.control}
            name={field.id}
            render={({ field: controllerField }) => (
              <Field>
                <FieldLabel htmlFor={field.id}>{field.name}</FieldLabel>

                <Select
                  value={controllerField.value ?? ""}
                  onValueChange={controllerField.onChange}
                  onOpenChange={(open) => {
                    if (!open) controllerField.onBlur();
                  }}
                >
                  <SelectTrigger className="w-full" id={field.id}>
                    <SelectValue placeholder={`Select ${field.name}`} />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      {field.values?.map((item) => (
                        <SelectItem key={item.key} value={item.value}>
                          {item.value}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            )}
          />
        );

      case "daterange":
        return (
          <Controller
            key={field.id}
            control={form.control}
            name={field.id}
            render={({ field: controllerField }) => (
              <Field>
                <FieldLabel htmlFor={field.id}>{field.name}</FieldLabel>
                <DateRange
                  value={controllerField.value}
                  onValueChange={controllerField.onChange}
                />
              </Field>
            )}
          />
        );

      case "numberrange":
        return (
          <Controller
            key={field.id}
            control={form.control}
            name={field.id}
            render={({ field: controllerField }) => (
              <Field>
                <FieldLabel htmlFor={field.id}>{field.name}</FieldLabel>
                <NumberRange
                  value={controllerField.value}
                  onValueChange={controllerField.onChange}
                />
              </Field>
            )}
          />
        );

      case "dateseparate":
        return (
          <Controller
            key={field.id}
            control={form.control}
            name={field.id}
            render={({ field: controllerField }) => (
              <Field>
                <FieldLabel htmlFor={field.id}>{field.name}</FieldLabel>
                <Input
                  {...controllerField}
                  placeholder={field.placeholder}
                  value={controllerField.value ?? ""}
                />
              </Field>
            )}
          />
        );

      default:
        return null;
    }
  });
}
