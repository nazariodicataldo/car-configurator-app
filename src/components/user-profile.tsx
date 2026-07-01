"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
/* 
import { ConfigurationCard } from "@/features/configurations/components/configuration-card";
import PreventiveModal from "@/features/configurations/components/preventive-modal";
import { useConfigurationsQuery } from "@/features/configurations/configuration.queries";
import {
  Configuration,
  configurationOrderBy,
} from "@/features/configurations/configuration.type"; */
import { cn } from "@/lib/utils";
/* import { useSearchParams } from "next/navigation"; */
/* import Numeration from "./numeration"; */
import { useAuthUserStore } from "@/features/auth/auth.store";
import { Mail } from "lucide-react-native";
import { Text } from "react-native";
import OrderBy from "./order-by";
/* import Paginator from "./paginator";
import Search from "./ui/search"; */

interface UserProfile1Props {
  className?: string;
}

type OrderByType = "name" | "created_at" | "id";

const UserProfile1 = ({ className }: UserProfile1Props) => {
  const { user } = useAuthUserStore();

  /*   
  const [selected, setSelected] = useState<Configuration | null>(null);
  const searchParams = useSearchParams(); */

  /*   const name = searchParams.get("name") ?? "";
  const page = Number(searchParams.get("page")) ?? 1;
  const userId = user?.id ?? "";
  const order = searchParams.get("order") === "asc" ? "asc" : "desc";
  const orderBy = (searchParams.get("orderBy") ?? "created_at") as OrderByType; */

  /*   const { data, isPending } = useConfigurationsQuery({
    params: {
      name,
      userId,
      order,
      orderBy,
      perPage: 6,
      page,
    },
  }); */

  /*   const configurations = data?.data ?? [];
  const pagination = data?.pagination;
  const hasConfigurations = configurations.length > 0; */

  return (
    <section className={cn("py-0 ", className)}>
      <div className="flex justify-center">
        <Card className="w-full text-center hover:border-transparent bg-card ">
          <CardHeader className="pb-0">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
              <Avatar className="size-24" alt={"My avatar"}>
                <AvatarImage
                  source={{ uri: "https://github.com/mrzachnugent.png" }}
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
              <div className="flex flex-col gap-2 items-start">
                <CardTitle className="text-primary text-3xl font-semibold">
                  {user?.fullName}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  {user?.email && (
                    <span className="flex items-center gap-1.5">
                      <Mail className="size-3.5" />
                      <span>{user.email}</span>
                    </span>
                  )}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardFooter className="flex flex-col items-start gap-2 mt-4">
            <p className="text-primary text-lg font-semibold">
              Configurazioni salvate
            </p>
            <div className="w-full flex flex-col lg:flex-row gap-8 lg:justify-between mb-6">
              {/* <Search label="Cerca configurazione" /> */}
              <OrderBy items={[]} defaultOrder={"apple"} />
            </div>

            {/* {!!pagination && (
              <Numeration isPending={isPending} pagination={pagination} />
            )} */}

            {/* <div
              className={cn(
                "flex gap-4 items-center w-full",
                configurations?.length === 0
                  ? "justify-center"
                  : "justify-start",
              )}
            >
              {isPending ? (
                <div className="flex flex-wrap gap-6">
                  {Array.from({ length: 6 }).map((_, pos) => (
                    <Skeleton className="w-64 h-32" key={pos} />
                  ))}
                </div>
              ) : hasConfigurations ? (
                <div className="flex flex-wrap gap-6">
                  {configurations?.map((conf) => (
                    <ConfigurationCard
                      key={conf.id}
                      configuration={conf}
                      onClick={() => setSelected(conf)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyConfigurations />
              )}
            </div> */}
            {/* {!!pagination && <Paginator pagination={pagination} />} */}
          </CardFooter>
        </Card>
      </div>
      {/* <PreventiveModal
        configuration={selected ?? undefined}
        open={!!selected}
        onClose={() => setSelected(null)}
      /> */}
    </section>
  );
};

export { UserProfile1 };
