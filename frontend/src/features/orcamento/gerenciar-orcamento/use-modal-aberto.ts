'use client';
import {
    useGerenciarOrcamento,
    type ModalOrcamento,
} from './gerenciar-orcamento-context';

type Tipo = ModalOrcamento['tipo'];

/**
 * Se o modal de um dos `tipos` está aberto, e como foi aberto. Depois de
 * fechar, `modal` continua com a última abertura, para o conteúdo não piscar.
 */
export function useModalAberto<T extends Tipo>(...tipos: T[]) {
    const { aberto, ultimo } = useGerenciarOrcamento();
    const doTipo = (m: ModalOrcamento | null) =>
        m && (tipos as Tipo[]).includes(m.tipo)
            ? (m as Extract<ModalOrcamento, { tipo: T }>)
            : null;
    return { open: !!doTipo(aberto), modal: doTipo(ultimo) };
}
