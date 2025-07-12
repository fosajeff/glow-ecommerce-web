"use client";

import { ChakraProvider } from "@chakra-ui/react";
import { Provider } from "react-redux";
import { ColorModeProvider, type ColorModeProviderProps } from "./color-mode";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import system from "@/styles/theme";
import { store } from "@/store";

export function AppProvider(props: ColorModeProviderProps) {
  // Create a client
  const queryClient = new QueryClient({
    defaultOptions: {
      mutations: { retry: 0 },
      queries: {
        staleTime: 2 * 60 * 1000, // 2 minutes
        gcTime: 2 * 60 * 1000, // 2 minutes
        refetchOnMount: true, // Refetch when component mounts
        refetchOnWindowFocus: true, // Refetch when window regains focus
        refetchOnReconnect: true,
        retry: 1,
      },
    },
  });
  return (
    <Provider store={store}>
      <ChakraProvider value={system}>
        <QueryClientProvider client={queryClient}>
          <ColorModeProvider defaultTheme="light" {...props} />
          {/* <ReactQueryDevtools initialIsOpen={false} /> */}
        </QueryClientProvider>
      </ChakraProvider>
    </Provider>
  );
}
