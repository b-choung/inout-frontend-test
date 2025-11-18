import useSWR from "swr";
import { fetcher } from "../../api/fetcher";

interface UseMultipleReturn<T> {
  data: T[] | [];
  error: any;
  isLoading: boolean;
}

export const useMultiple = <T = any>(
  urls: string[] | null
): UseMultipleReturn<T> => {
  const { data, error, isLoading } = useSWR(
    urls && urls.length > 0 ? urls : null,
    (urls: string[]) => Promise.all(urls.map((url) => fetcher(url)))
  );

  return {
    data: data ?? [],
    error,
    isLoading,
  };
};
