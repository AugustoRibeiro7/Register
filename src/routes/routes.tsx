import { createBrowserRouter } from "react-router-dom";

import { clientRoutes } from "../features/clients/routes/client.routes";
import { userRoutes } from "../features/users/routes/user.routes";

const router = createBrowserRouter([...userRoutes, ...clientRoutes]);

export { router };
