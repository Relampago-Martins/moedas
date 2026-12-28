import { DetalheEvento } from '@/features/eventos/ui/detalhe-evento';
import { notFound } from 'next/navigation';

type PageProps = {
    params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
    const { id } = await params;
    const numero = Number(id);
    if (!Number.isInteger(numero) || numero <= 0) notFound();
    return (
        <div className="flex flex-col gap-4 px-4 py-6 sm:px-6 md:px-8 xl:px-36">
            <DetalheEvento id={numero} />
        </div>
    );
}
