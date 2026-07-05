import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useConfigurationsQuery } from "@/features/configurations/configuration.queries";
import {
  Configuration,
  configurationOrderBy,
} from "@/features/configurations/configuration.type";
import { cn } from "@/lib/utils";
import { useAuthUserStore } from "@/features/auth/auth.store";
import { ConfigurationCard } from "@/features/configurations/components/configuration-card";
import { EmptyConfigurations } from "@/features/configurations/components/configuration-empty";
import PreventiveModal from "@/features/configurations/components/preventive-modal";
import { useLocalSearchParams } from "expo-router";
import { Mail } from "lucide-react-native";
import { useState } from "react";
import { Text, View } from "react-native";
import Numeration from "./numeration";
import OrderBy from "./order-by";
import Paginator from "./paginator";
import Search from "./search";
import { Skeleton } from "./ui/skeleton";

interface UserProfile1Props {
  className?: string;
}

type OrderByType = "name" | "created_at" | "id";

const UserProfile1 = ({ className }: UserProfile1Props) => {
  const { user } = useAuthUserStore();

  const [selected, setSelected] = useState<Configuration | null>(null);
  const searchParams = useLocalSearchParams<{
    name?: string;
    page?: string;
    order?: string;
    orderBy?: string;
  }>();

  const name = searchParams.name ?? "";
  const page = searchParams.page ? Number(searchParams.page) : 1;
  const userId = user?.id ?? "";
  const order = searchParams.order === "asc" ? "asc" : "desc";
  const orderBy = (searchParams.orderBy ?? "created_at") as OrderByType;

  const { data, isPending } = useConfigurationsQuery({
    params: {
      name,
      userId,
      order,
      orderBy,
      perPage: 3,
      page,
    },
  });

  const configurations = data?.data ?? [];
  const pagination = data?.pagination;
  const hasConfigurations = configurations.length > 0;

  return (
    <View className={cn("py-0", className)}>
      <View className="flex items-center justify-center">
        <Card className="w-full items-center hover:border-transparent bg-card">
          <CardHeader className="w-full pb-0">
            <View className="w-full flex flex-row justify-start items-center gap-4">
              <Avatar className="size-20" alt={"My avatar"}>
                <AvatarImage
                  source={{ uri: `https://api.dicebear.com/9.x/bottts/svg?seed=${user?.email}&scale=70` }}
                  className="object-cover"
                />
                <AvatarFallback className="text-2xl font-semibold">
                  <Text>
                    {user?.firstName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </Text>
                </AvatarFallback>
              </Avatar>
              <View className="flex gap-2 items-start">
                <CardTitle className="text-primary text-3xl font-semibold">
                  {user?.fullName}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  {user?.email && (
                    <View className="flex flex-row items-center gap-1.5">
                      <Mail className="size-3.5" />
                      <Text>{user.email}</Text>
                    </View>
                  )}
                </CardDescription>
              </View>
            </View>
          </CardHeader>
          <CardFooter className="flex flex-col items-start gap-2 mt-4 w-full flex-grow">
            <Text className="text-primary text-lg font-semibold mb-2">
              Configurazioni salvate
            </Text>
            <View className="w-full flex gap-6 justify-between mb-6">
              <Search label="Cerca configurazione" />
              <OrderBy
                items={configurationOrderBy}
                defaultOrder={"created_at:desc"}
              />
            </View>

            {!!pagination && (
              <Numeration isPending={isPending} pagination={pagination} />
            )}

            <View
              className={cn(
                "flex flex-row flex-wrap gap-4 items-center w-full",
                configurations?.length === 0
                  ? "justify-center"
                  : "justify-start",
              )}
            >
              {isPending ? (
                <View className="flex w-full items-center gap-6">
                  {Array.from({ length: 3 }).map((_, pos) => (
                    <Skeleton className="w-full h-32" key={pos} />
                  ))}
                </View>
              ) : hasConfigurations ? (
                <View className="flex items-center gap-6 w-full">
                  {configurations?.map((conf) => (
                    <ConfigurationCard
                      key={conf.id}
                      configuration={conf}
                      className="w-full"
                      onPress={() => setSelected(conf)}
                    />
                  ))}
                </View>
              ) : (
                <EmptyConfigurations />
              )}
            </View>
            {!!pagination && <Paginator pagination={pagination} />}
          </CardFooter>
        </Card>
      </View>
      <PreventiveModal
        configuration={selected ?? undefined}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </View>
  );
};

export { UserProfile1 };
