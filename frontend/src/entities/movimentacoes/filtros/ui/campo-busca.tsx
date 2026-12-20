'use client';
import { useDebounce } from '@/shared/lib/use-debounce';
import { Input } from '@/shared/ui/input';
import { useEffect } from 'react';
import { useBuscaStore } from '../lib/busca-store';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';

const DEBOUNCE_MS = 300;

/** Busca na descrição: só vai para a URL (e para a API) quando o usuário para de digitar. */
export function CampoBusca() {
    const { filtros, setBusca } = useFiltrosMovimentacoes();
    const valorDigitado = useBuscaStore((state) => state.valor);
    const setValor = useBuscaStore((state) => state.setValor);
    const valor = valorDigitado ?? filtros.busca;
    const valorComDebounce = useDebounce(valor, DEBOUNCE_MS);

    useEffect(() => {
        if (valorDigitado === null) return;
        if (valorComDebounce.trim() !== filtros.busca) {
            setBusca(valorComDebounce);
        }
        // Só reage ao fim da digitação.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [valorComDebounce]);

    // Ao sair da tela, o campo volta a seguir a URL.
    useEffect(() => () => setValor(null), [setValor]);

    return (
        <div className="relative w-full sm:flex-1">
            <i className="ph ph-magnifying-glass pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-lg text-muted-foreground" />
            <Input
                type="text"
                enterKeyHint="search"
                aria-label="Buscar pela descrição"
                placeholder="Buscar"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                className="h-10 bg-card pr-9 pl-10"
            />
            {valor && (
                <button
                    type="button"
                    aria-label="Limpar busca"
                    onClick={() => {
                        setValor('');
                        setBusca('');
                    }}
                    className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-accent"
                >
                    <i className="ph ph-x" />
                </button>
            )}
        </div>
    );
}

/** `true` enquanto o texto do campo ainda não virou busca. */
export function useDigitandoBusca() {
    const valorDigitado = useBuscaStore((state) => state.valor);
    const { filtros } = useFiltrosMovimentacoes();
    return valorDigitado !== null && valorDigitado.trim() !== filtros.busca;
}
