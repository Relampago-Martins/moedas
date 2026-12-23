// Dados de exemplo só para a vitrine da landing page. Não usar fora daqui.
import { Categoria } from '@/types/models/categoria';
import { Movimentacao } from '@/types/models/movimentacao';
import { LimiteCategoria, Situacao } from '@/types/models/orcamento';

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
    lazer: categoria('LAZ', 'Lazer', '#E8930C', 'ph-mask-happy'),
    transporte: categoria('TRA', 'Transporte', '#0E7490', 'ph-car-profile'),
    moradia: categoria('MOR', 'Moradia', '#6D28D9', 'ph-house-line'),
    educacao: categoria('EDU', 'Educação', '#1B1DFF', 'ph-book-bookmark'),
    salario: categoria('SAL', 'Salário', '#036C09', 'ph-coins', 'R'),
};

function conta(abreviacao: string) {
    return {
        apelido: abreviacao,
        saldo: '0',
        ativo: true,
        criado_em: '2026-01-01',
        banco: { id: 1, ispb: '0', nome: abreviacao, abreviacao },
    };
}

let proximoId = 1;
function movimentacao(
    descricao: string,
    valor: number,
    cat: Categoria,
    banco = 'Nubank',
): Movimentacao {
    return {
        id: proximoId++,
        descricao,
        valor: String(valor),
        // O item de movimentação espera a classe completa do ícone.
        categoria: { ...cat, icone: `ph ${cat.icone}` },
        tipo: cat.tipo,
        // Data passada: o item mostra borda sólida (movimentação já feita).
        data: '2026-01-10',
        user: 1,
        conta_bancaria: conta(banco),
    };
}

export const MOVIMENTACOES = {
    salario: movimentacao(
        'Salário de dezembro',
        3200,
        CATEGORIAS.salario,
        'Itaú',
    ),
    mercado: movimentacao('Mercado do mês', 412.9, CATEGORIAS.alimentacao),
    cinema: movimentacao('Cinema com amigos', 64, CATEGORIAS.lazer),
    onibus: movimentacao('Passe do ônibus', 120, CATEGORIAS.transporte, 'Itaú'),
    curso: movimentacao('Curso de inglês', 189, CATEGORIAS.educacao),
};

function situacaoDe(gasto: number, limite: number): Situacao {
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

/** Lazer antes e depois do cinema: a vitrine do topo anima essa passagem. */
export const LAZER_ANTES = limite(CATEGORIAS.lazer, 150, 250);
export const LAZER_DEPOIS = limite(CATEGORIAS.lazer, 214, 250);

export const LIMITES: LimiteCategoria[] = [
    limite(CATEGORIAS.alimentacao, 441.4, 800),
    LAZER_DEPOIS,
    limite(CATEGORIAS.transporte, 132.5, 120),
];

/** Fatias do gráfico de gastos por categoria, em % do total do mês. */
export const GASTOS_POR_CATEGORIA = [
    { categoria: CATEGORIAS.moradia, percentual: 42 },
    { categoria: CATEGORIAS.alimentacao, percentual: 27 },
    { categoria: CATEGORIAS.lazer, percentual: 17 },
    { categoria: CATEGORIAS.transporte, percentual: 14 },
];
