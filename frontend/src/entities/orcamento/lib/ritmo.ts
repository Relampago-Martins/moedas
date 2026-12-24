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

export type Projecao = {
    /** Quanto o mês fecha gastando, se o gasto diário continuar igual. */
    gastoProjetado: number;
    /** Limite de gastos menos o gasto projetado; negativo quando passa. */
    saldo: number;
};

/**
 * Onde o mês fecha se o gasto médio por dia até hoje (contando hoje) se
 * mantiver. `null` quando `hoje` não é do `mes`.
 */
export function projecaoDoMes(
    mes: string,
    totalGasto: number,
    limiteGastos: number,
    hoje: string,
): Projecao | null {
    if (!hoje.startsWith(`${mes}-`)) return null;
    const [ano, mesNumero] = mes.split('-').map(Number);
    const diasNoMes = new Date(ano, mesNumero, 0).getDate();
    const diaDeHoje = Number(hoje.slice(8, 10));
    const projetadoCentavos = Math.round(
        (toCentavos(totalGasto) / diaDeHoje) * diasNoMes,
    );
    return {
        gastoProjetado: projetadoCentavos / 100,
        saldo: (toCentavos(limiteGastos) - projetadoCentavos) / 100,
    };
}
