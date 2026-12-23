// Roteiro da demonstração do topo da landing: um mês acontecendo, uma
// movimentação por vez, e os componentes reagindo a cada uma.
import { Movimentacao } from '@/types/models/movimentacao';
import { CATEGORIAS, movimentacao } from './dados-ficticios';

export const LIMITE_GASTOS = 2500;
export const LIMITE_LAZER = 250;

export type EstadoDemo = {
    /** Mais recente primeiro. */
    movimentacoes: Movimentacao[];
    totalGasto: number;
    gastoLazer: number;
    /** Aviso que aparece depois da movimentação, se houver. */
    aviso?: { icone: string; texto: string; tom: 'atencao' | 'passou' | 'bom' };
};

export const ESTADO_INICIAL: EstadoDemo = {
    movimentacoes: [
        movimentacao('Ônibus', 120, CATEGORIAS.transporte, 'Itaú'),
        movimentacao('Salário', 3200, CATEGORIAS.salario, 'Itaú'),
    ],
    totalGasto: 1186.3,
    gastoLazer: 150,
};

type Passo = {
    movimentacao: Movimentacao;
    aviso?: EstadoDemo['aviso'];
};

const PASSOS: Passo[] = [
    {
        movimentacao: movimentacao('Cinema', 64, CATEGORIAS.lazer),
        aviso: {
            icone: 'ph-bell-ringing',
            texto: 'Lazer chegou a 86% do limite do mês',
            tom: 'atencao',
        },
    },
    {
        movimentacao: movimentacao('Mercado', 112.9, CATEGORIAS.alimentacao),
    },
    {
        movimentacao: movimentacao('Freelance', 450, CATEGORIAS.freelance),
        aviso: {
            icone: 'ph-confetti',
            texto: 'Entrada extra de R$ 450,00 registrada',
            tom: 'bom',
        },
    },
    {
        movimentacao: movimentacao('Show', 48, CATEGORIAS.lazer),
        aviso: {
            icone: 'ph-warning-circle',
            texto: 'Lazer passou R$ 12,00 do limite',
            tom: 'passou',
        },
    },
];

export const TOTAL_PASSOS = PASSOS.length;

/** Estado depois de `n` passos do roteiro (0 = estado inicial). */
export function estadoNoPasso(n: number): EstadoDemo {
    return PASSOS.slice(0, n).reduce<EstadoDemo>((estado, passo) => {
        const { movimentacao: mov } = passo;
        const valor = Number(mov.valor);
        const despesa = mov.tipo === 'D';
        return {
            movimentacoes: [mov, ...estado.movimentacoes],
            totalGasto: despesa ? estado.totalGasto + valor : estado.totalGasto,
            gastoLazer:
                despesa && mov.categoria.sigla === CATEGORIAS.lazer.sigla
                    ? estado.gastoLazer + valor
                    : estado.gastoLazer,
            aviso: passo.aviso,
        };
    }, ESTADO_INICIAL);
}
