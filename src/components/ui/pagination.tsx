// components/ui/pagination.tsx
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react-native";
import { View } from "react-native";

function Pagination({ children }: { children: React.ReactNode }) {
  return (
    <View
      role="navigation"
      aria-label="pagination"
      className="mx-auto flex-row w-full justify-center"
    >
      {children}
    </View>
  );
}

function PaginationContent({ children }: { children: React.ReactNode }) {
  return <View className="flex-row items-center gap-1">{children}</View>;
}

type PaginationLinkProps = {
  isActive?: boolean;
  onPress?: () => void;
  children: React.ReactNode;
};

function PaginationLink({ isActive, onPress, children }: PaginationLinkProps) {
  return (
    <Button
      variant={isActive ? "outline" : "ghost"}
      size="icon"
      onPress={onPress}
      disabled={isActive}
    >
      <Text>{children}</Text>
    </Button>
  );
}

function PaginationPrevious({
  onPress,
  showLabel = false,
  text = "Precedente",
}: {
  onPress?: () => void;
  text?: string;
  showLabel?: boolean;
}) {
  return (
    <Button
      variant="ghost"
      size="default"
      onPress={onPress}
      className="pl-2 flex-row items-center gap-1"
    >
      <ChevronLeftIcon className="text-foreground size-4" />
      {showLabel && <Text>{text}</Text>}
    </Button>
  );
}

function PaginationNext({
  onPress,
  showLabel = false,
  text = "Successivo",
}: {
  onPress?: () => void;
  text?: string;
  showLabel?: boolean;
}) {
  return (
    <Button
      variant="ghost"
      size="default"
      onPress={onPress}
      className="pr-2 flex-row items-center gap-1"
    >
      {showLabel && <Text>{text}</Text>}
      <ChevronRightIcon className="text-foreground size-4" />
    </Button>
  );
}

function PaginationEllipsis() {
  return (
    <View aria-hidden className="flex items-center justify-center size-9">
      <MoreHorizontalIcon className="text-foreground size-4" />
    </View>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
