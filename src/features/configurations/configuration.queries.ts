import {
  ConfigurationParams,
  ConfigurationService,
} from "@/features/configurations/configuration.service";
import { useQuery } from "@tanstack/react-query";

export function useConfigurationsQuery(options?: {
  enabled?: boolean;
  params?: ConfigurationParams;
}) {
  return useQuery({
    queryKey: ["configurations", options?.params],
    queryFn: () => ConfigurationService.index(options?.params),
    enabled: options?.enabled ?? true,
  });
}
