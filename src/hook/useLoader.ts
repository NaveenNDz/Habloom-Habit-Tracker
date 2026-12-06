import { LoaderContext } from "@/context/loaderContext";
import { useContext } from "react";

export const useLoader = () => {
  const ctx = useContext(LoaderContext);
  if (!ctx) {
    throw new Error("useLoader must be used inside LoaderProvider");
  }
  return ctx;
};
