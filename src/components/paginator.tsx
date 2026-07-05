// components/paginator.tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { Pagination as PaginationType } from "@/lib/http";
import { useLocalSearchParams, useRouter } from "expo-router";

type PaginatorProps = {
  pagination: PaginationType;
  showLabel?: boolean;
};

const Paginator = ({ pagination, showLabel = false }: PaginatorProps) => {
  const params = useLocalSearchParams<{ page?: string }>();
  const router = useRouter();

  const page = params.page || "1";
  const activePage = +page;

  function setPage(nextPage: string) {
    router.setParams({ page: nextPage });
  }

  return (
    <Pagination>
      <PaginationContent>
        {pagination.hasPrevPage && (
          <PaginationPrevious
            onPress={() => setPage((activePage - 1).toString())}
          />
        )}

        {activePage >= 3 && (
          <PaginationLink onPress={() => setPage("1")}>1</PaginationLink>
        )}

        {activePage >= 4 && pagination.totalPages > 4 && <PaginationEllipsis />}

        {activePage === pagination.totalPages && pagination.totalPages >= 4 && (
          <PaginationLink onPress={() => setPage((activePage - 2).toString())}>
            {activePage - 2}
          </PaginationLink>
        )}

        {activePage > 1 && (
          <PaginationLink onPress={() => setPage((activePage - 1).toString())}>
            {activePage - 1}
          </PaginationLink>
        )}

        <PaginationLink isActive>{activePage}</PaginationLink>

        {activePage < pagination.totalPages && (
          <PaginationLink onPress={() => setPage((activePage + 1).toString())}>
            {activePage + 1}
          </PaginationLink>
        )}

        {activePage === 1 && pagination.totalPages >= 3 && (
          <PaginationLink onPress={() => setPage((activePage + 2).toString())}>
            {activePage + 2}
          </PaginationLink>
        )}

        {pagination.totalPages > 4 &&
          activePage < pagination.totalPages - 2 && <PaginationEllipsis />}

        {pagination.totalPages >= 4 &&
          activePage < pagination.totalPages - 1 && (
            <PaginationLink
              onPress={() => setPage(pagination.totalPages.toString())}
            >
              {pagination.totalPages}
            </PaginationLink>
          )}

        {pagination.hasNextPage && (
          <PaginationNext
            onPress={() => setPage((activePage + 1).toString())}
          />
        )}
      </PaginationContent>
    </Pagination>
  );
};

export default Paginator;
