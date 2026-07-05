import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SearchIcon } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import { useDebouncedCallback } from "use-debounce";

const Search = ({ label = "Cerca veicolo" }: { label?: string }) => {
  const searchParams = useLocalSearchParams<{ name?: string }>();
  const router = useRouter();

  //rendo il componente controllato
  const [inputValue, setInputValue] = useState(searchParams.name ?? "");

  /* Funzione di debounce */
  const handleSearch = useDebouncedCallback((value: string) => {
    const params = { ...searchParams };
    if (value) {
      params.name = value;
    } else {
      params.name = undefined;
    }
    router.setParams(params);
  }, 300);

  const handleChangeText = (val: string) => {
    setInputValue(val); // Aggiornamento immediato della UI
    handleSearch(val); // Debounce per URL e Store
  };

  return (
    <View className="w-full flex gap-2">
      <Label nativeID="search-component">{label}</Label>
      <View className="relative justify-center">
        <SearchIcon className="absolute left-3 z-10 text-muted-foreground size-4" />
        <Input
          value={inputValue}
          onChangeText={handleChangeText}
          aria-labelledby="search-component"
          placeholder="Cerca..."
          className="pl-9"
        />
      </View>
    </View>
  );
};

export default Search;
