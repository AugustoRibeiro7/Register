import type { RouteObject } from "react-router-dom";

import { NewUser } from "../pages/new-user";
import { Users } from "../pages/users";

const userRoutes: RouteObject[] = [
  {
    path: "/usuarios",
    element: <Users />,
  },
  {
    path: "/usuarios/novo",
    element: <NewUser />,
  },
];

export { userRoutes };
