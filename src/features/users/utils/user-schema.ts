import { z } from "zod/v4";

const userSchema = z.object({
  name: z.string().min(1, "Campo obrigatorio"),
  email: z.email("Email invalido"),
});

type TUserSchema = z.infer<typeof userSchema>;

export { userSchema, type TUserSchema };
