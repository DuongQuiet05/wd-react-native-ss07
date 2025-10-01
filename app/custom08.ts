import { useEffect, useState } from "react";

/**
 * useDebounce
 * - Trả về giá trị chỉ cập nhật sau khi "value" đứng yên trong "delay" ms.
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
