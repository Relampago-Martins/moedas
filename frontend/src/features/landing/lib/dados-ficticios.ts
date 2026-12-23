// Dados de exemplo para a vitrine da landing page. Não usar fora dela.
import { Categoria } from '@/types/models/categoria';
import { Movimentacao } from '@/types/models/movimentacao';
import { LimiteCategoria, Orcamento, Situacao } from '@/types/models/orcamento';

function categoria(
    sigla: string,
    nome: string,
    cor: string,
    icone: string,
    tipo: 'D' | 'R' = 'D',
): Categoria {
    return {
        sigla,
        nome,
        icone,
        tipo,
        is_base: true,
        cor: {
            principal: cor,
            texto: cor,
            fundo: `${cor}33`,
            fundo_com_opacidade: `${cor}26`,
        },
    };
}

export const CATEGORIAS = {
    alimentacao: categoria('ALI', 'Alimentação', '#36760D', 'ph-fork-knife'),
    lazer: categoria('LAZ', 'Lazer', '#E08A00', 'ph-mask-happy'),
    transporte: categoria('TRA', 'Transporte', '#C2410C', 'ph-car-profile'),
    assinatura: categoria('ASS', 'Assinatura', '#0E7490', 'ph-credit-card'),
    educacao: categoria('EDU', 'Educação', '#1B1DFF', 'ph-book-bookmark'),
    moradia: categoria('MOR', 'Moradia', '#7C3AED', 'ph-house-line'),
    saude: categoria('SAU', 'Saúde', '#DB2777', 'ph-first-aid-kit'),
    salario: categoria('SAL', 'Salário', '#036C09', 'ph-coins', 'R'),
    freelance: categoria('FRE', 'Freelance', '#036C09', 'ph-laptop', 'R'),
};

const conta = (abreviacao: string) => ({
    apelido: abreviacao,
    saldo: '0',
    ativo: true,
    criado_em: '2026-01-01',
    banco: { id: 1, ispb: '0', nome: abreviacao, abreviacao },
});

let proximoId = 1;
export function movimentacao(
    descricao: string,
    valor: number,
    cat: Categoria,
    banco = 'Nubank',
): Movimentacao {
    return {
        id: proximoId++,
        descricao,
        valor: String(valor),
        // A lista de movimentações recebe o ícone já com a classe base.
        categoria: { ...cat, icone: `ph ${cat.icone}` },
        tipo: cat.tipo,
        // Data no passado: o item aparece com borda sólida, como já efetivado.
        data: '2026-01-05',
        user: 1,
        conta_bancaria: conta(banco),
    };
}

/** Movimentações do mural: variadas, com valores quebrados e críveis. */
export const MURAL: Movimentacao[][] = [
    [
        movimentacao('Salário', 3200, CATEGORIAS.salario, 'Itaú'),
        movimentacao('Mercado', 412.9, CATEGORIAS.alimentacao),
        movimentacao('Aluguel', 950, CATEGORIAS.moradia, 'Itaú'),
        movimentacao('Cinema', 64, CATEGORIAS.lazer),
        movimentacao('Farmácia', 37.8, CATEGORIAS.saude),
    ],
    [
        movimentacao('Ônibus', 120, CATEGORIAS.transporte, 'Itaú'),
        movimentacao('Freelance', 450, CATEGORIAS.freelance),
        movimentacao('Streaming', 21.9, CATEGORIAS.assinatura),
        movimentacao('Lanche', 28.5, CATEGORIAS.alimentacao),
        movimentacao('Inglês', 189, CATEGORIAS.educacao),
    ],
    [
        movimentacao('Show', 150, CATEGORIAS.lazer),
        movimentacao('Luz', 87.45, CATEGORIAS.moradia, 'Itaú'),
        movimentacao('Uber', 23.7, CATEGORIAS.transporte),
        movimentacao('Venda', 75, CATEGORIAS.freelance),
        movimentacao('Padaria', 18.4, CATEGORIAS.alimentacao),
    ],
];

export function situacaoDe(gasto: number, limite: number): Situacao {
    const p = gasto / limite;
    if (p > 1) return 'passou';
    if (p >= 0.8) return 'atencao';
    return 'dentro';
}

export function limite(
    cat: Categoria,
    gasto: number,
    valor: number,
): LimiteCategoria {
    return {
        categoria: cat,
        gasto,
        limite: valor,
        restam: valor - gasto,
        situacao: situacaoDe(gasto, valor),
    };
}

export function orcamento(totalGasto: number, limiteGastos: number): Orcamento {
    return {
        id: 1,
        mes: '2026-12',
        limite_gastos: limiteGastos,
        total_gasto: totalGasto,
        restam: limiteGastos - totalGasto,
        situacao: situacaoDe(totalGasto, limiteGastos),
        limites_categoria: [],
        gastos_sem_limite: [],
    };
}

/** Limites da seção de orçamentos: um em cada Situação. */
export const LIMITES: LimiteCategoria[] = [
    limite(CATEGORIAS.alimentacao, 441.4, 800),
    limite(CATEGORIAS.lazer, 214, 250),
    limite(CATEGORIAS.transporte, 131.2, 120),
];
