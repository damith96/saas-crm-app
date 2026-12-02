"use client";

import {
  ActionConfig,
  DataTable,
  DynamicColumnConfig,
  IPagination,
} from "@/components/data-table";

interface IFormattedData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

const columns: DynamicColumnConfig<IFormattedData>[] = [
  {
    accessorKey: "firstName",
    header: "First Name",
    cellType: "text",
    filterType: "text",
    align: "center",
  },
  {
    accessorKey: "lastName",
    header: "Last Name",
    cellType: "text",
    filterType: "text",
    align: "center",
  },
  {
    accessorKey: "email",
    header: "Email",
    cellType: "text",
    filterType: "text",
    align: "center",
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cellType: "text",
    filterType: "text",
    align: "center",
  },
];

export default function LeadsPage() {
  const handleEdit = (row: IFormattedData) => {};
  const handleDelete = (row: IFormattedData) => {};
  const handlePagination = (pagination: IPagination) => {
    console.log(pagination);
  };

  const actions: ActionConfig<IFormattedData>[] = [
    {
      label: "Edit",
      onClick: handleEdit,
    },
    {
      label: "Delete",
      onClick: handleDelete,
    },
  ];

  const data: IFormattedData[] = [
    {
      firstName: "Damith",
      lastName: "Dilanka",
      email: "damithd@gmail.com",
      phone: "0711485052",
    },
    {
      firstName: "Damith",
      lastName: "Dilanka",
      email: "damithd@gmail.com",
      phone: "0711485052",
    },
    {
      firstName: "Damith",
      lastName: "Dilanka",
      email: "damithd@gmail.com",
      phone: "0711485052",
    },
    {
      firstName: "Damith",
      lastName: "Dilanka",
      email: "damithd@gmail.com",
      phone: "0711485052",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
        <p className="text-muted-foreground">
          Track and manage your sales leads
        </p>
      </div>

      <div className="">
        <DataTable
          dataColumns={columns}
          data={data}
          actions={actions}
          totalRecords={84}
          onPaginationChange={handlePagination}
        ></DataTable>
        {/* Add leads table/kanban here */}
      </div>
    </div>
  );
}
