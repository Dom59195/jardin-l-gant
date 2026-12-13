import { queryOptions } from "@tanstack/react-query";
import { getEstimationOptions } from "./estimation.functions";
export const estimationOptionsQuery = queryOptions({ queryKey: ["estimation-options"], queryFn: () => getEstimationOptions(), staleTime: 60000 });