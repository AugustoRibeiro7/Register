import { Button, Grid, Stack, Typography } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";

import { SearchInput } from "../../../components/search-input";
import { Tabs } from "../../../components/tabs";
import { ClientDataGrid } from "../components/client-datagrid";
import { ClientActions } from "../components/cliente-actions";

function Clients() {
  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <Typography variant="h6" fontWeight="bold">
          Cadastro de clientes
        </Typography>
      </Grid>
      <Grid
        size={12}
        container
        flexDirection={"row"}
        justifyContent="space-between"
      >
        <ClientActions />
        <Stack direction="row" gap={1}>
          <SearchInput />
          <RefreshClientsBtn />
        </Stack>
      </Grid>
      <Grid size={12}>
        <Tabs />
      </Grid>
      <Grid size={12}>
        <ClientDataGrid />
      </Grid>
    </Grid>
  );
}

function RefreshClientsBtn() {
  const queryClient = useQueryClient();
  const updateGrid = () => {
    queryClient.invalidateQueries({
      queryKey: ["clients"],
    });
  };

  return (
    <Button onClick={updateGrid} variant="outlined">
      Atualizar grid
    </Button>
  );
}

export { Clients };
