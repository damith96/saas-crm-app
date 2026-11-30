"use client";

import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ComponentProps } from "react";
import { Button } from "./ui/button";
import { MoreVerticalIcon } from "lucide-react";

interface DataTableProps<T> extends ComponentProps<"div"> {
  data: T[];
  dataColumns: DynamicColumnConfig<T>[];
  actions?: ActionConfig<T>[];
}

export interface DynamicColumnConfig<T> {
  accessorKey: keyof T;
  header: string;
  cellType: "text" | "button";
  align: "center" | "left" | "right";
}

export interface ActionConfig<T> {
  label: string;
  onClick: (row: T) => void;
}

export function DataTable<T>({
  className,
  data,
  dataColumns,
  actions,
  ...props
}: DataTableProps<T>) {
  const totalCols = dataColumns.length + (actions ? 1 : 0);

  return (
    <div
      className={cn("w-full min-w-0 rounded-lg border", className)}
      {...props}
    >
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-muted">
          <TableRow>
            {actions && <TableHead className="w-10 text-left">Action</TableHead>}
            {dataColumns.map((col) => (
              <TableHead key={String(col.accessorKey)} className="text-center">
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data && data.length > 0 ? (
            data.map((row, index) => (
              <TableRow key={index}>
                {actions && (
                  <TableCell className="w-10">
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button size="icon" variant="ghost">
                          <MoreVerticalIcon />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent side="left">
                        {actions.map((action, i) => (
                          <DropdownMenuItem
                            key={i}
                            onClick={() => action.onClick(row)}
                          >
                            {action.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                )}
                {dataColumns.map((col) => {
                  const value = String(row[col.accessorKey] ?? "");
                  return col.cellType === "button" ? (
                    <TableCell key={String(col.accessorKey)} align={col.align}>
                      <Button>{value}</Button>
                    </TableCell>
                  ) : (
                    <TableCell key={String(col.accessorKey)} align={col.align}>
                      {value}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                className="h-24 text-center text-xl text-muted-foreground"
                colSpan={totalCols}
              >
                No results found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
