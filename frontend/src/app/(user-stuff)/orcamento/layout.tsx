'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const path = usePathname();

    return (
        <div className="flex min-h-screen flex-col gap-4 px-4 py-6 sm:px-6 md:px-8 xl:px-36">
            <div className="flex items-center gap-2 text-primary">
                <i className="ph ph-crosshair flex text-2xl" />
                <h1 className="text-xl leading-10 font-semibold">Orçamento</h1>
            </div>

            <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-8">
                    <TabsItem active={path === '/orcamento'} path="/orcamento">
                        Gastos
                    </TabsItem>
                    <TabsItem
                        active={path === '/orcamento/investimentos'}
                        path="/orcamento/investimentos"
                    >
                        Investimentos
                        <span className="ml-2 rounded-full bg-muted px-2 py-0.5 align-middle text-xs font-normal text-muted-foreground">
                            Em breve
                        </span>
                    </TabsItem>
                </div>
                {children}
            </div>
        </div>
    );
}

type TabsItemProps = {
    children: React.ReactNode;
    active: boolean;
    path: string;
};

function TabsItem({ children, active, path }: TabsItemProps) {
    if (!active) {
        return (
            <Link href={path} className="text-lg text-muted-foreground">
                {children}
            </Link>
        );
    }
    return (
        <span
            className="border-b-2 border-primary text-lg font-medium text-primary"
            aria-disabled
        >
            {children}
        </span>
    );
}
