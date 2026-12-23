import { addDays, addMonths, addWeeks, startOfDay } from 'date-fns';

export type DataRapida = { label: string; data: Date };

/** Atalhos da tela de selecionar data, contados a partir de hoje. */
export function getDatasRapidas(agora = new Date()): DataRapida[] {
    const hoje = startOfDay(agora);
    return [
        { label: 'Ontem', data: addDays(hoje, -1) },
        { label: 'Hoje', data: hoje },
        { label: 'Amanhã', data: addDays(hoje, 1) },
        { label: 'Próxima semana', data: addWeeks(hoje, 1) },
        { label: 'Próximo mês', data: addMonths(hoje, 1) },
    ];
}
