import { ISearchFilterSchema } from "@/interfaces/search-filter-schema";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "./ui/button";
import { ChevronDownIcon } from "lucide-react";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Controller, useForm } from "react-hook-form";
import { Input } from "./ui/input";

interface ISearchFilterProps extends ISearchFilterSchema {
  onSearch: (searchParams: Record<string, string>) => void;
}

export default function SearchFilter({
  fields,
  initialValues = {},
  onSearch,
}: ISearchFilterProps) {
  const form = useForm({
    defaultValues: initialValues,
  });

  const handleSubmit = (data: Record<string, string>) => {
    console.log("Search submitted with data:", data);
    onSearch(data);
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
              <FieldGroup className="grid md:grid-cols-4">
                {fields.map((field) => (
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
                ))}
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
