import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Grid, TextField, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { type TUserSchema, userSchema } from "../utils/user-schema";

function NewUser() {
  const navigate = useNavigate();

  const { control, handleSubmit } = useForm<TUserSchema>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const { mutate: createUser, isPending } = useMutation({
    mutationFn: (form: TUserSchema) =>
      fetch("http://localhost:3000/users", {
        method: "POST",
        body: JSON.stringify(form),
      }),
    onSuccess: () => navigate("/usuarios"),
    onError: (error) => console.log(error),
  });

  const onSubmit = (form: TUserSchema) => {
    createUser(form);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Typography>Novo Usuario</Typography>
        </Grid>
        <Grid size={6}>
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextField
                fullWidth
                placeholder="Digite seu nome"
                size="small"
                label="Nome"
                {...field}
                error={!!error}
                helperText={error?.message}
              />
            )}
          />
        </Grid>

        <Grid size={6}>
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextField
                fullWidth
                placeholder="Digite seu email"
                size="small"
                label="Email"
                {...field}
                error={!!error}
                helperText={error?.message}
              />
            )}
          />
        </Grid>
        <Grid size={12}>
          <Button type="submit" variant="contained" loading={isPending}>
            Salvar
          </Button>
        </Grid>
      </Grid>
    </form>
  );
}

export { NewUser };
