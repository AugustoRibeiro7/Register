import { createTheme } from "@mui/material";
import { teal } from "@mui/material/colors";

const theme = createTheme({
  typography: {
    button: {
      textTransform: "none",
    },
  },
  palette: {
    primary: {
      main: teal[800],
    },
  },
});

export { theme };
