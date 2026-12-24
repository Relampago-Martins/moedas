import { create } from 'zustand';

type BuscaStore = {
    /** Texto do campo enquanto o usuário digita; `null` segue a URL. */
    valor: string | null;
    setValor: (valor: string | null) => void;
};

export const useBuscaStore = create<BuscaStore>((set) => ({
    valor: null,
    setValor: (valor) => set({ valor }),
}));
