import { createContext, useState } from "react";

export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [gridElementSelected, setgridElementSelected] = useState("");

  return (
    <GlobalContext.Provider
      value={{
        gridElementSelected,
        setgridElementSelected
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
