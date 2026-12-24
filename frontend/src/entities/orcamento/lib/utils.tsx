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
