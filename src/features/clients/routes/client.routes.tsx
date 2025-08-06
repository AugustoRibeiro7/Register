import type { RouteObject } from "react-router-dom";

import { Clients } from "../pages/clients";

const clientRoutes: RouteObject[] = [
  {
    path: "/clientes",
    element: <Clients />,
  },
];

export { clientRoutes };
