export { isMes, mesAtual, shiftMes } from '@/shared/lib/mes';

/** Mês `AAAA-MM` por extenso. ex: '2026-12' => 'dezembro/2026' */
export function formatMes(mes: string): string {
    const [ano, mesNumero] = mes.split('-').map(Number);
    const nome = new Date(ano, mesNumero - 1).toLocaleString('pt-BR', {
        month: 'long',
    });
    return `${nome}/${ano}`;
}

/** Nome do mês `AAAA-MM`, minúsculo. ex: '2026-12' => 'dezembro' */
export function nomeDoMes(mes: string): string {
    const [ano, mesNumero] = mes.split('-').map(Number);
    return new Date(ano, mesNumero - 1).toLocaleString('pt-BR', {
        month: 'long',
    });
}
