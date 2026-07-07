import { ForgotPasswordData } from "@/components/forgot-password-form";
import { ResetPasswordData } from "@/components/reset-password-form";
import { LoginData } from "@/components/sign-in-form";
import { RegisterData } from "@/components/sign-up-form";
import { ApiResponse, http } from "@/lib/http";
import { User } from "../configurations/configuration.type";

export class AuthService {
  static async login(data: LoginData) {
    const response = await http.post<
      ApiResponse<{ user: User; token: string }>
    >("/auth/login", data);
    return response.data;
  }

  static async register(
    data: Omit<
      RegisterData,
      "passwordConfirmation" | "firstName" | "lastName"
    > & {
      first_name: string;
      last_name: string;
      password_confirmation: string;
    },
  ) {
    const response = await http.post<
      ApiResponse<{ user: User; token: string }>
    >("/auth/register", { ...data, registered_from_mobile: true });
    return response.data;
  }

  static async forgotPassword(data: ForgotPasswordData) {
    const response = await http.post<ApiResponse<null>>(
      "/forgot-password",
      data,
    );
    return response.data;
  }

  static async resetPassword(
    data: Omit<ResetPasswordData, "passwordConfirmation"> & {
      token: string;
      email: string;
      password_confirmation: string;
    },
  ) {
    const response = await http.post<ApiResponse<null>>(
      "/reset-password",
      data,
    );
    return response.data;
  }

  static async logout() {
    const response = await http.post<ApiResponse<null>>("/auth/logout");
    return response.data.message;
  }

  static async me() {
    const response = await http.get<ApiResponse<User>>("/auth/me");
    return response.data.data;
  }
}
