'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

const ReactQueryProvider = ({ children }: { children: React.ReactNode }) => {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        // Se a API falhar (depois das tentativas) e não houver
                        // nada para mostrar, cai na tela de erro (`app/error.tsx`)
                        // em vez de ficar no skeleton para sempre.
                        throwOnError: (_erro, query) =>
                            query.state.data === undefined,
                    },
                },
            }),
    );

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
};

export default ReactQueryProvider;
