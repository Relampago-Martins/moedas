import { ListaEventos } from '@/features/eventos/ui/lista-eventos';

export default function Page() {
    return (
        <div className="flex flex-col gap-4 px-4 py-6 sm:px-6 md:px-8 xl:px-36">
            <h1 className="flex items-center gap-2 text-xl leading-10 font-semibold text-primary">
                <i aria-hidden className="ph ph-confetti flex text-2xl" />
                Eventos
            </h1>
            <ListaEventos />
        </div>
    );
}
