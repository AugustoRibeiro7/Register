import AddIcon from "@mui/icons-material/Add";
import CreateIcon from "@mui/icons-material/Create";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button, Stack } from "@mui/material";

function ClientActions() {
  return (
    <Stack direction="row" gap={1}>
      <Button variant="contained" startIcon={<AddIcon />}>
        Novo
      </Button>
      <Button disabled variant="outlined" startIcon={<CreateIcon />}>
        Altera
      </Button>
      <Button disabled variant="outlined" startIcon={<VisibilityIcon />}>
        Consulta
      </Button>
    </Stack>
  );
}

export { ClientActions };
