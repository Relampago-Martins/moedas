import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

/** Mês no formato `AAAA-MM`. */
export type Mes = string;

const FORMATO_MES = /^(\d{4})-(0[1-9]|1[0-2])$/;

/** Mês atual no formato `AAAA-MM`, no fuso de São Paulo. */
export function mesAtual(): string {
    // en-CA formata a data como AAAA-MM-DD
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: '2-digit',
    }).format(new Date());
}

/** Se o texto é um mês válido no formato `AAAA-MM`. */
export function isMes(value: unknown): value is string {
    return typeof value === 'string' && FORMATO_MES.test(value);
}

/** Soma (ou subtrai) meses a um mês `AAAA-MM`. ex: '2026-12', 1 => '2027-01' */
export function shiftMes(mes: string, increment: number): string {
    const [ano, mesNumero] = mes.split('-').map(Number);
    const total = ano * 12 + (mesNumero - 1) + increment;
    const novoMes = String((total % 12) + 1).padStart(2, '0');
    return `${Math.floor(total / 12)}-${novoMes}`;
}

export type PresetMes = { label: string; icone: string; mes: Mes };

/** Atalhos do calendário de meses, a partir do mês atual. */
export function getPresetsMes(mesAtual: Mes): PresetMes[] {
    return [
        {
            label: 'Mês passado',
            icone: 'ph-arrow-u-up-left',
            mes: shiftMes(mesAtual, -1),
        },
        { label: 'Este mês', icone: 'ph-calendar-dot', mes: mesAtual },
        {
            label: 'Próximo mês',
            icone: 'ph-arrow-u-up-right',
            mes: shiftMes(mesAtual, 1),
        },
        {
            label: 'Há um ano',
            icone: 'ph-clock-counter-clockwise',
            mes: shiftMes(mesAtual, -12),
        },
    ];
}

export const anoDoMes = (mes: Mes): number => Number(mes.slice(0, 4));

/** Os 12 meses de um ano, com o nome curto. ex: { mes: '2026-01', nome: 'Jan' } */
export function mesesDoAno(ano: number): { mes: Mes; nome: string }[] {
    return Array.from({ length: 12 }, (_, i) => {
        const abrev = format(new Date(ano, i), 'LLL', { locale: ptBR });
        return {
            mes: `${ano}-${String(i + 1).padStart(2, '0')}`,
            nome: abrev.charAt(0).toUpperCase() + abrev.slice(1),
        };
    });
}

/** Primeiro e último dia do mês, no formato que a URL e a API usam. */
export function mesParaPeriodo(mes: Mes) {
    const [ano, numero] = mes.split('-').map(Number);
    const ultimoDia = new Date(ano, numero, 0).getDate();
    return {
        periodo_after: `${mes}-01`,
        periodo_before: `${mes}-${String(ultimoDia).padStart(2, '0')}`,
    };
}
