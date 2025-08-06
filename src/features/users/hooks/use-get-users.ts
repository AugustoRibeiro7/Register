import { useQuery } from "@tanstack/react-query";

const useGetUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: () =>
      fetch("http://localhost:3000/users").then((res) => res.json()),
  });

export { useGetUsers };
