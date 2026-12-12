import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "../services/api";

export const useProductById = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
  });
};
