import { Circle } from "@mui/icons-material";
import { Box, Tabs as MuiTabs, Tab } from "@mui/material";
import { useState } from "react";

type TTab = "ALL" | "ACTIVES" | "INACTIVES";

function Tabs() {
  const [tab, setTab] = useState<TTab>("ALL");
  return (
    <Box borderBottom={1} borderColor="divider">
      <MuiTabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        aria-label="basic tabs example"
      >
        <Tab label="Todos" value="ALL" />
        <Tab
          label="Ativos"
          value="ACTIVES"
          icon={<Circle sx={{ color: "green", fontSize: "medium" }} />}
          iconPosition="start"
        />
        <Tab
          label="Inativos"
          value="INACTIVES"
          icon={<Circle sx={{ color: "red", fontSize: "medium" }} />}
          iconPosition="start"
        />
      </MuiTabs>
    </Box>
  );
}

export { Tabs };
