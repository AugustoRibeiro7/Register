import Box from "@mui/material/Box";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

import { useGetClients } from "../hooks/use-get-client";
import type { TClient } from "../types/client.type";

const columns: GridColDef<TClient>[] = [
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "active",
    headerName: "Ativo",
    width: 150,
    editable: true,
  },
  {
    field: "name",
    headerName: "Nome",
    width: 150,
    editable: true,
  },
  {
    field: "cnpj",
    headerName: "CNPJ",
    width: 260,
  },
];

function ClientDataGrid() {
  const { data: clients, isLoading } = useGetClients();

  return (
    <Box sx={{ height: 400, width: "100%" }}>
      <DataGrid
        loading={isLoading}
        rows={clients}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        disableMultipleRowSelection
      />
    </Box>
  );
}

export { ClientDataGrid };
