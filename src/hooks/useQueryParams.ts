import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const useQueryParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryParams = new URLSearchParams(searchParams.toString());

  const setQuery = useCallback(
    (key: string, value: string, deletedQuery?: string | string[]) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(key, value);
      if (Array.isArray(deletedQuery)) {
        deletedQuery.forEach((q) => params.delete(q));
      } else {
        if (deletedQuery) params.delete(deletedQuery);
      }
      router.replace(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams],
  );

  const setBulkQuery = useCallback(
    (
      queries: Array<{ key: string; value: string }>,
      deletedQuery?: string | string[],
    ) => {
      const params = new URLSearchParams(searchParams.toString());
      queries.forEach((q) => {
        params.set(q.key, q.value);
      });
      if (Array.isArray(deletedQuery)) {
        deletedQuery.forEach((q) => params.delete(q));
      } else {
        if (deletedQuery) params.delete(deletedQuery);
      }
      router.replace(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams],
  );

  const deleteQuery = useCallback(
    (key: string | string[]) => {
      const params = new URLSearchParams(searchParams.toString());
      if (Array.isArray(key)) {
        key.forEach((k) => params.delete(k));
      } else {
        params.delete(key);
      }
      router.replace(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams],
  );

  return { queryParams, setQuery, setBulkQuery, deleteQuery };
};

export default useQueryParams;
