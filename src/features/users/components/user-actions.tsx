import AddIcon from "@mui/icons-material/Add";
import CreateIcon from "@mui/icons-material/Create";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { useUsers } from "../store/use-users";

function UserActions() {
  const { selectedUsers } = useUsers();
  const navigate = useNavigate();

  return (
    <Stack direction="row" gap={1}>
      <Button
        onClick={() => navigate("/usuarios/novo")}
        variant="contained"
        startIcon={<AddIcon />}
      >
        Novo
      </Button>
      <Button
        disabled={selectedUsers.length === 0}
        variant="outlined"
        startIcon={<CreateIcon />}
      >
        Altera
      </Button>
      <Button
        disabled={selectedUsers.length === 0}
        variant="outlined"
        startIcon={<VisibilityIcon />}
      >
        Consulta
      </Button>
    </Stack>
  );
}

export { UserActions };
