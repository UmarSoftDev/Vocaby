// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./styles/index.css";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// import App from "./App.jsx";
// import store from "./store/store.js";
// import { Provider } from "react-redux";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: { staleTime: 0 },
//   },
// });

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <Provider store={store}>
//       <QueryClientProvider client={queryClient}>
//         <ReactQueryDevtools initialIsOpen={false} />
//         <App />
//       </QueryClientProvider>
//     </Provider>
//   </StrictMode>
// );

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "./App.jsx";
import store from "./store/store.js";
import { Provider } from "react-redux";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { SocketProvider } from "./context/SocketProvider.jsx"; // <- import

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 0 },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <SocketProvider>
          {" "}
          {/* <-- wrap App with SocketProvider */}
          <ReactQueryDevtools initialIsOpen={false} />
          <App />
        </SocketProvider>
      </QueryClientProvider>
    </Provider>
  </StrictMode>
);
