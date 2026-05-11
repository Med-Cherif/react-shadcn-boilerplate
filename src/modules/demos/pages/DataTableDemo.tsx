import { DataTable, type ColumnDef } from "@/shared/components/ui/DataTable";
import React from "react";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
};

const data: User[] = [
  {
    id: 1,
    name: "Mohamed Cherif",
    email: "mohamed@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    id: 3,
    name: "Ali Ahmed",
    email: "ali@example.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emma@example.com",
    role: "Manager",
    status: "Active",
  },
];

const columns: ColumnDef<User>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => row.original.id,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => row.original.name,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => row.original.email,
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => row.original.role,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <span
        className={
          row.original.status === "Active" ? "text-green-600" : "text-red-600"
        }
      >
        {row.original.status}
      </span>
    ),
  },
];

const DataTableDemo = () => {
  return <DataTable columns={columns} data={data} />;
};

export default DataTableDemo;
