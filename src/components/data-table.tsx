"use client";

import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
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
import { ComponentProps, useState } from "react";
import { Button } from "./ui/button";
import {
  MoreVerticalIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";
import {
  SelectTrigger,
  Select,
  SelectContent,
  SelectValue,
  SelectItem,
} from "./ui/select";

export interface IPagination {
  page: number;
  pageSize: number;
}

interface DataTableProps<T> extends ComponentProps<"div"> {
  data: T[];
  dataColumns: DynamicColumnConfig<T>[];
  actions?: ActionConfig<T>[];
  totalRecords: number;
  //  statusColors={statusColors}
  onPaginationChange: (pagination: IPagination) => void;
  //         ref={tableRef}
  //         isLoading={loading}
}

export interface DynamicColumnConfig<T> {
  accessorKey: keyof T;
  header: string;
  cellType?: "text" | "button";
  filterType?: string;
  align?: "center" | "left" | "right";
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
  totalRecords,
  onPaginationChange,
  ...props
}: DataTableProps<T>) {
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
  });

  const totalPages = Math.ceil(totalRecords / pagination.pageSize);
  const currentPage = Math.min(pagination.page, Math.max(totalPages, 1));

  const totalCols = Math.max(1, dataColumns.length + (actions ? 1 : 0));

  // Centralized pagination update
  const updatePagination = (next: typeof pagination) => {
    setPagination(next);
    onPaginationChange(next);
  };

  // Navigate to a specific page
  const goToPage = (page: number) => {
    const nextPage = Math.max(1, Math.min(page, Math.max(totalPages, 1)));

    updatePagination({
      ...pagination,
      page: nextPage,
    });
  };

  // Change page size and reset to first page
  const changePageSize = (pageSize: number) => {
    updatePagination({
      page: 1,
      pageSize,
    });
  };

  return (
    <div
      className={cn("w-full min-w-0 rounded-lg border", className)}
      {...props}
    >
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-muted">
          <TableRow>
            {actions && (
              <TableHead className="w-10 text-left">Action</TableHead>
            )}
            {dataColumns.map((col) => (
              <TableHead key={String(col.accessorKey)} className="text-center">
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data?.length ? (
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

        <TableFooter className="bg-transparent hover:bg-transparent">
          <TableRow className="bg-transparent hover:bg-transparent">
            <TableCell colSpan={totalCols}>
              <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center">
                <div className="justify-self-start whitespace-nowrap">
                  {totalRecords} Results
                </div>
                <div className="justify-self-center flex gap-2 items-center">
                  <span className="whitespace-nowrap text-sm">
                    Rows per page
                  </span>
                  <Select
                    value={String(pagination.pageSize)}
                    onValueChange={(value) => {
                      if (value) {
                        changePageSize(Number(value));
                      }
                    }}
                  >
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[10, 50, 100, 500].map((size) => (
                        <SelectItem key={size} value={String(size)}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="justify-self-end flex items-center gap-1">
                  <span className="mr-2 whitespace-nowrap text-sm">
                    Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                  </span>
                  <Button
                    size="icon"
                    variant="outline"
                    disabled={currentPage <= 1 || totalPages === 0}
                    onClick={() => goToPage(1)}
                  >
                    <ChevronsLeftIcon />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    disabled={currentPage <= 1 || totalPages === 0}
                    onClick={() => goToPage(currentPage - 1)}
                  >
                    <ChevronLeftIcon />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    disabled={currentPage >= totalPages || totalPages === 0}
                    onClick={() => goToPage(currentPage + 1)}
                  >
                    <ChevronRightIcon />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    disabled={currentPage >= totalPages || totalPages === 0}
                    onClick={() => goToPage(totalPages)}
                  >
                    <ChevronsRightIcon />
                  </Button>
                </div>
                <div></div>
              </div>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}

{
  /* <DataTable
          data={formatted}
          totalRecords={tableData.totalRecords}
          dataColumns={columns}
          statusColors={statusColors}
          onPaginationChange={handlePaginationChange}
          ref={tableRef}
          isLoading={loading}
        /> */
}
