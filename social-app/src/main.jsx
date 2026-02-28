import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { HeroUIProvider } from "@heroui/react";
import { RouterProvider } from "react-router-dom";
import { myRouter } from "./Routing/AppRouter";
import { Toaster } from "react-hot-toast";
import CounterContext from "./Context/CounterContext/CounterContext";
import AuthContextProvider from "./Context/AuthContextProvider/AuthContextProvider";
import 'react-loading-skeleton/dist/skeleton.css'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextProvider>
      <CounterContext>
       <HeroUIProvider>
         <RouterProvider router={myRouter} />
          <Toaster />
       </HeroUIProvider>
     </CounterContext>
    </AuthContextProvider>
  </StrictMode>
);
