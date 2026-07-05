import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import { View } from "react-native";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";

type OrderByProps = {
  label?: string;
  placeholder?: string;
  defaultOrder: string;
  items: {
    label: string;
    value: string;
  }[];
};

const OrderBy = ({
  items,
  placeholder = "Seleziona un opzione",
  label = "Ordina per",
  defaultOrder,
}: OrderByProps) => {
  const params = useLocalSearchParams<{ orderBy?: string; order?: string }>();
  const router = useRouter();

  const [defOrderBy, defOrder] = defaultOrder.split(":");

  // valore corrente derivato direttamente dai params
  const currentValue =
    params.orderBy && params.order
      ? `${params.orderBy}:${params.order}`
      : `${defOrderBy}:${defOrder}`;

  const currentLabel =
    items.find((it) => it.value === currentValue)?.label ?? "";

  const selectValue = useMemo(
    () => ({ label: currentLabel, value: currentValue }),
    [currentLabel, currentValue],
  );

  const handleOrderBy = (val: string) => {
    const [orderBy, order] = val.split(":");

    if (defOrderBy === orderBy && defOrder === order) {
      router.setParams({ orderBy: undefined, order: undefined });
    } else {
      router.setParams({ orderBy, order });
    }
  };

  return (
    <View className="w-full flex gap-2">
      <Label nativeID="order-by-component">{label}</Label>
      <Select
        aria-labelledby="order-by-component"
        defaultValue={selectValue}
        onValueChange={(opt) => {
          if (opt?.value && opt.value !== currentValue) {
            handleOrderBy(`${opt.value}:${defOrder}`);
          }
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                label={item.label}
                value={item.value}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </View>
  );
};

export default OrderBy;
