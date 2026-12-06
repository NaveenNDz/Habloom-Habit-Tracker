import { LoaderContext } from "@/context/loaderContext";
import { useContext } from "react";

export const useLoader = () => {
  const context = useContext(LoaderContext);

  if (context === null) {
    throw new Error("useLoader must be used inside LoaderProvider");
  }

  return context;
};
