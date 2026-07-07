import { ApiResponse, http } from "@/lib/http";
import { Configuration } from "./configuration.type";

export type ConfigurationData = {
  name: string;
  vehicle_id: string;
  vehicle_price: number;
  engine_id: string;
  engine_price: number;
  setup_id: string;
  setup_price: number;
  color_price: number;
  color_id: string;
  total_price: number;
  optionals_id?: string[];
};

export type ConfigurationParams = {
  userId?: string;
  withUser?: boolean;
  orderBy?: "id" | "name" | "created_at";
  order?: "asc" | "desc";
  name?: string;
  perPage?: number;
  page?: number;
};

export class ConfigurationService {
  // Rotte CRUD di configurations
  static async index(params: ConfigurationParams | undefined = undefined) {
    const response = await http.get<ApiResponse<Configuration[]>>(
      "/configurations",
      { params },
    );
    return response.data;
  }

  static async destroy(configurationId: string) {
    const response = await http.delete<ApiResponse<null>>(
      `/configurations/${configurationId}`,
    );

    return response.data.message;
  }
}
