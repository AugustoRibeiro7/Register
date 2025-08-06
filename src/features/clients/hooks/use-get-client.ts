import { useQuery } from "@tanstack/react-query";

const useGetClients = () =>
  useQuery({
    queryKey: ["clients"],
    queryFn: () =>
      fetch("http://localhost:3000/clients").then((res) => res.json()),
  });

export { useGetClients };
