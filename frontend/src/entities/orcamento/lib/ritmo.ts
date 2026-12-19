const toCentavos = (valor: number) => Math.round(valor * 100);

/** Dia de hoje (`AAAA-MM-DD`) no fuso de São Paulo. */
export function hojeEmSaoPaulo(agora = new Date()): string {
    // en-CA formata a data como AAAA-MM-DD
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo',
    }).format(agora);
}

export type Ritmo = {
    /** Dias que faltam no mês, contando hoje. */
    diasRestantes: number;
    /** Quanto dá pra gastar por dia até o fim do mês; 0 quando já passou. */
    porDia: number;
};

/**
 * Ritmo do mês atual: os dias que faltam (contando hoje) e quanto do que
 * resta dá pra gastar por dia. `null` quando `hoje` não é do `mes`.
 */
export function ritmoDoMes(
    mes: string,
    restam: number,
    hoje: string,
): Ritmo | null {
    if (!hoje.startsWith(`${mes}-`)) return null;
    const [ano, mesNumero] = mes.split('-').map(Number);
    const diasNoMes = new Date(ano, mesNumero, 0).getDate();
    const diasRestantes = diasNoMes - Number(hoje.slice(8, 10)) + 1;
    const porDia =
        restam > 0 ? Math.floor(toCentavos(restam) / diasRestantes) / 100 : 0;
    return { diasRestantes, porDia };
}
