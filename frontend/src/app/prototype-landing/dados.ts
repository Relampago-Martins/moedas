// PROTÓTIPO: dados de exemplo só para a vitrine da landing. Não usar fora daqui.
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
    lazer: categoria('LAZ', 'Lazer', '#FFAE3A', 'ph-mask-happy'),
    transporte: categoria('TRA', 'Transporte', '#FFA400', 'ph-car-profile'),
    assinatura: categoria('ASS', 'Assinatura', '#0E7490', 'ph-credit-card'),
    educacao: categoria('EDU', 'Educação', '#1B1DFF', 'ph-book-bookmark'),
    salario: categoria('SAL', 'Salário', '#036C09', 'ph-coins', 'R'),
};

const banco = (abreviacao: string) => ({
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
    conta = 'Nubank',
): Movimentacao {
    return {
        id: proximoId++,
        descricao,
        valor: String(valor),
        categoria: { ...cat, icone: `ph ${cat.icone}` },
        tipo: cat.tipo,
        data: '2026-12-01',
        user: 1,
        conta_bancaria: banco(conta),
    };
}

export const MOVIMENTACOES: Movimentacao[] = [
    movimentacao('Salário de dezembro', 3200, CATEGORIAS.salario, 'Itaú'),
    movimentacao('Mercado do mês', 412.9, CATEGORIAS.alimentacao),
    movimentacao('Cinema com amigos', 64, CATEGORIAS.lazer),
    movimentacao('Passe do ônibus', 120, CATEGORIAS.transporte, 'Itaú'),
    movimentacao('Streaming de música', 21.9, CATEGORIAS.assinatura),
    movimentacao('Curso de inglês', 189, CATEGORIAS.educacao),
    movimentacao('Lanche depois da aula', 28.5, CATEGORIAS.alimentacao),
    movimentacao('Show no sábado', 150, CATEGORIAS.lazer),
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

export const LIMITES: LimiteCategoria[] = [
    limite(CATEGORIAS.lazer, 214, 250),
    limite(CATEGORIAS.alimentacao, 441.4, 800),
    limite(CATEGORIAS.transporte, 120, 110),
];
