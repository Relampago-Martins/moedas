type CamposAvancados = {
    observacao?: string;
    pago?: boolean;
};

/**
 * O que foi preenchido nas Opções avançadas, para mostrar com a seção
 * fechada. Pago só entra quando foge do padrão (não pago).
 */
export function resumoOpcoesAvancadas({
    observacao,
    pago,
}: CamposAvancados): string[] {
    const resumo: string[] = [];
    if (pago === false) resumo.push('Não pago');
    if (observacao?.trim()) resumo.push('Com descrição');
    return resumo;
}
