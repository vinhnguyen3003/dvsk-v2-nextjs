import { useCallback } from "react";
import { ChevronsLeft, ChevronsRight } from "lucide-react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "../ui/Pagination";
import {
  DEFAULT_DISPLAY_PAGINATION,
  DEFAULT_PAGE_SIZE,
} from "@/constants/commons";

interface IPagination {
  currentPage: number;
  total: number;
  pageSize?: number;
  handlePageChange: (page: number) => void;
}

const MainPagination = ({
  currentPage = 0,
  total = 0,
  pageSize = DEFAULT_PAGE_SIZE,
  handlePageChange,
}: IPagination) => {
  const totalPage = Math.ceil(total / pageSize);
  const onNextClick = () => {
    if (currentPage >= totalPage) return;
    handlePageChange(currentPage + 1);
  };

  const onPrevClick = () => {
    if (currentPage <= 1) return;
    handlePageChange(currentPage - 1);
  };

  const onPageClick = (currPage: number) => {
    handlePageChange(currPage);
  };
  const renderPage = useCallback(() => {
    const pagination = [];
    for (let i = 1; i <= totalPage; i) {
      if (
        i <= 3 ||
        i >= totalPage - 2 ||
        (i >= currentPage - 1 && i <= currentPage + 1)
      ) {
        pagination.push(
          <PaginationItem onClick={() => onPageClick(i - 1)} key={i}>
            <PaginationLink
              className="h-6 w-6 sm:h-8 sm:w-8"
              isActive={+currentPage === i}
            >
              {i}
            </PaginationLink>
          </PaginationItem>,
        );
        i++;
      } else {
        pagination.push(
          <PaginationItem key={i}>
            <PaginationEllipsis />
          </PaginationItem>,
        );
        i = i < currentPage ? currentPage - 1 : totalPage - 2;
      }
    }

    return pagination;
  }, [totalPage, currentPage]);

  return (
    <Pagination>
      <PaginationContent className="gap-1 sm:gap-3">
        {total > DEFAULT_DISPLAY_PAGINATION && (
          <PaginationItem onClick={() => onPrevClick()}>
            <PaginationLink
              className="hidden h-6 w-6 bg-transparent text-[#6B0E01] min-[430px]:flex sm:h-8 sm:w-8"
              isDisabled={currentPage <= 1}
            >
              <ChevronsLeft width={12} />
            </PaginationLink>
          </PaginationItem>
        )}

        {total > DEFAULT_DISPLAY_PAGINATION && renderPage()}
        {total > DEFAULT_DISPLAY_PAGINATION && (
          <PaginationItem onClick={onNextClick}>
            <PaginationLink
              className="hidden h-6 w-6 bg-transparent text-[#6B0E01] min-[430px]:flex sm:h-8 sm:w-8"
              isDisabled={currentPage >= totalPage}
            >
              <ChevronsRight width={12} />
            </PaginationLink>
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
};

export default MainPagination;
