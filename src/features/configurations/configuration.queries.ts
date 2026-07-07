import {
  ConfigurationParams,
  ConfigurationService,
} from "@/features/configurations/configuration.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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

export function useDeleteConfigurationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (configurationId: string) =>
      ConfigurationService.destroy(configurationId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["configurations"],
        exact: false,
      });
    },
  });
}