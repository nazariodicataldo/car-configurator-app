"use client";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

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
  //const pathname = usePathname();

  const [defOrderBy, defOrder] = defaultOrder.split(":");
  const compositeDefaultOrder = `${defOrderBy}:${defOrder}`;

  const defaultValue =
    params.orderBy && params.order
      ? `${params.orderBy}:${params.order}`
      : compositeDefaultOrder;

  const [orderValue, setOrderValue] = useState(defaultValue);

  const handleOrderBy = (val: string) => {
    const [orderBy, order] = val.split(":");

    // Costruisco i nuovi params partendo da quelli esistenti
    const newParams = { ...params };

    if (defOrderBy === orderBy && defOrder === order) {
      delete newParams.orderBy;
      delete newParams.order;
    } else {
      newParams.orderBy = orderBy;
      newParams.order = order;
    }
    router.setParams(newParams);
    //router.replace({ pathname, params: newParams });
  };

  const fruits = [
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Blueberry", value: "blueberry" },
    { label: "Grapes", value: "grapes" },
    { label: "Pineapple", value: "pineapple" },
  ];

  const labelByFruit = fruits.find((f) => f.value === orderValue)?.value ?? "";

  return (
    <Select
      defaultValue={{
        label: labelByFruit,
        value: params.orderBy ?? defaultOrder,
      }}
      onValueChange={(opt) => {
        if (opt?.value) {
          const val = opt.value;
          handleOrderBy(val);
        }
      }}
      id="orderby-models"
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder={"Seleziona un opzione"} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {/* {items.map((item) => (
            <SelectItem key={item.value} label={item.label} value={item.value}>
              {item.label}
            </SelectItem>
          ))} */}
          {fruits.map((fruit) => (
            <SelectItem
              key={fruit.value}
              label={fruit.label}
              value={fruit.value}
            >
              {fruit.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default OrderBy;
