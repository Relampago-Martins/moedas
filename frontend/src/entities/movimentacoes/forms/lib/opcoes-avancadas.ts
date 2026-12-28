import { FORMA_PAGAMENTO_PADRAO, formasPagamento } from '../fields/formas-pag';

type CamposAvancados = {
    formaPagamento?: string;
    observacao?: string;
    pago?: boolean;
    /** Nome do Evento escolhido, se houver. */
    evento?: string;
};

/**
 * O que foi preenchido nas Opções avançadas, para mostrar com a seção
 * fechada. Forma de pagamento e pago só entram quando fogem do padrão
 * (débito, pago).
 */
export function resumoOpcoesAvancadas({
    formaPagamento,
    observacao,
    pago,
    evento,
}: CamposAvancados): string[] {
    const resumo: string[] = [];
    if (formaPagamento && formaPagamento !== FORMA_PAGAMENTO_PADRAO) {
        const forma = formasPagamento.find((f) => f.value === formaPagamento);
        if (forma) resumo.push(forma.displayName);
    }
    if (pago === false) resumo.push('Não pago');
    if (observacao?.trim()) resumo.push('Com descrição');
    if (evento) resumo.push(evento);
    return resumo;
}
