import Box from "@mui/material/Box";
import {
  DataGrid,
  type GridColDef,
  type GridRowSelectionModel,
} from "@mui/x-data-grid";

import { useGetUsers } from "../hooks/use-get-users";
import { useUsers } from "../store/use-users";
import type { TUser } from "../types/user.type";

const columns: GridColDef<TUser>[] = [
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "active",
    headerName: "Ativo",
    width: 150,
  },
  {
    field: "name",
    headerName: "Nome",
    width: 150,
  },
  {
    field: "email",
    headerName: "Email",
    width: 260,
  },
];

function UserDataGrid() {
  const { data: users, isLoading } = useGetUsers();
  const { setSelectedUsers, selectedUsers } = useUsers();

  const rowSelectionModel: GridRowSelectionModel = {
    type: "include",
    ids: new Set(selectedUsers),
  };

  const onRowSelectionModelChange = (
    newRowSelectionModel: GridRowSelectionModel,
  ) => {
    setSelectedUsers(
      Array.from(newRowSelectionModel.ids).map((id) => String(id)),
    );
  };

  return (
    <Box sx={{ height: 400, width: "100%" }}>
      <DataGrid
        loading={isLoading}
        rows={users}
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
        onRowSelectionModelChange={onRowSelectionModelChange}
        rowSelectionModel={rowSelectionModel}
      />
    </Box>
  );
}

export { UserDataGrid };
