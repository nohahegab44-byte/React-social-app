import { createContext, useState } from "react";

export const CounterContext = createContext();

export default function CounterProvider({ children }) {
  const [counter, setCount] = useState(0);

  const value = { counter, setCount };

  return (
    <CounterContext.Provider value={value}>
      {children}
    </CounterContext.Provider>
  );
}

