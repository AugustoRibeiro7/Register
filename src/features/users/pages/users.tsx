import { Button, Grid, Stack, Typography } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";

import { SearchInput } from "../../../components/search-input";
import { Tabs } from "../../../components/tabs";
import { UserActions } from "../components/user-actions";
import { UserDataGrid } from "../components/user-datagrid";

function Users() {
  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <Typography variant="h6" fontWeight="bold">
          Cadastro de usuários
        </Typography>
      </Grid>
      <Grid size={12}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <UserActions />
          <Stack flexDirection="row" justifyItems="center" gap={1}>
            <SearchInput />
            <RefreshUserBtn />
          </Stack>
        </Stack>
      </Grid>
      <Grid size={12}>
        <Tabs />
      </Grid>
      <Grid size={12}>
        <UserDataGrid />
      </Grid>
    </Grid>
  );
}

function RefreshUserBtn() {
  const queryClient = useQueryClient();

  const atualizarGrid = () => {
    queryClient.invalidateQueries({
      queryKey: ["users"],
    });
  };

  return (
    <Button onClick={atualizarGrid} variant="outlined">
      Atualizar grid
    </Button>
  );
}

export { Users };
