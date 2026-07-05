import { Pagination } from "@/lib/http";
import { Skeleton } from "./ui/skeleton";

type NumerationProps = {
  pagination: Pagination;
  isPending: boolean;
};

const Numeration = ({ pagination, isPending }: NumerationProps) => {
  if (isPending) {
    return <Skeleton className="h-6 w-24" />;
  }

  const totalItems = pagination.totalItems;
  const currentPage = +pagination.page;
  const totalPages = +pagination.totalPages;

  return (
    <div className="flex gap-2 items-center">
      <small>
        {totalItems === 1
          ? `${totalItems} risultato tornato`
          : `${totalItems} risultati tornati`}
      </small>
      <span>-</span>
      <small>
        {currentPage === 1
          ? `Visualizzata 1 pagina`
          : `Visualizzate ${currentPage} pagine`}{" "}
        su {totalPages === 1 ? `${totalPages}` : `${totalPages} totali`}
      </small>
    </div>
  );
};

export default Numeration;