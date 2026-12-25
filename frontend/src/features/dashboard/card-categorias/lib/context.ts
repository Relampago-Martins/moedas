import { CategoriaTotalMov } from '@/types/models/categoria';
import { createContext } from 'react';

type GastosContext = {
    categoriaSelecionada: CategoriaTotalMov | undefined;
    setCategoriaSelecionada: (categoria?: CategoriaTotalMov) => void;
    /** Um toque seleciona ou desmarca; dois toques seguidos abrem Movimentações. */
    tocarCategoria: (categoria: CategoriaTotalMov) => void;
};

export const GastosContext = createContext<GastosContext>({
    categoriaSelecionada: undefined,
    setCategoriaSelecionada: () => {},
    tocarCategoria: () => {},
});
