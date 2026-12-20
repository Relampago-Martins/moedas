'use client';
import { useModalNovoStore } from '../lib/modal-novo-store';
import { ModalNovoOrigin } from './modal-novo-origin';

const ORIGEM_ID = 'titulo-movimentacoes';
const RAIO_BOTAO = 999;

/** "+" ao lado do título: abre o modal Novo no menu, para escolher o tipo. */
export function BotaoNovaMovimentacao() {
    const abrir = useModalNovoStore((state) => state.abrir);

    return (
        <button
            type="button"
            aria-label="Nova movimentação"
            title="Nova movimentação"
            onClick={() => abrir(ORIGEM_ID)}
            className="relative flex size-9 items-center justify-center rounded-full border bg-card text-primary transition-colors hover:bg-accent"
        >
            <i aria-hidden className="ph-bold ph-plus text-lg" />
            <ModalNovoOrigin id={ORIGEM_ID} radius={RAIO_BOTAO} />
        </button>
    );
}
