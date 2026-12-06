import { createContext, ReactNode, useState } from "react";

interface LoaderContextType {
  isLoading: boolean;
  showLoader: () => void;
  hideLoader: () => void;
}

export const LoaderContext = createContext<LoaderContextType | null>(null);

export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const [count, setCount] = useState(0);

  const showLoader = () => setCount((c) => c + 1);
  const hideLoader = () => setCount((c) => Math.max(0, c - 1));

  return (
    <LoaderContext.Provider
      value={{
        isLoading: count > 0,
        showLoader,
        hideLoader,
      }}
    >
      {children}
    </LoaderContext.Provider>
  );
};
