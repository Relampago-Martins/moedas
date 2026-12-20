import { describe, expect, it } from 'vitest';
import { Categoria } from '@/types/models/categoria';
import {
    categoriasDaVisao,
    escreverFiltros,
    lerFiltros,
    temFiltroAtivo,
} from './filtros';

const categoria = (sigla: string, tipo: 'D' | 'R') =>
    ({ sigla, tipo }) as Categoria;
const CATEGORIAS = [
    categoria('LAZ', 'D'),
    categoria('MERC', 'D'),
    categoria('SAL', 'R'),
];

describe('lerFiltros', () => {
    it('lê busca, categorias e tipo da URL', () => {
        const params = new URLSearchParams(
            'busca=%20cafe%20&categorias=LAZ,,SAL&tipo=D',
        );
        expect(lerFiltros(params)).toEqual({
            busca: 'cafe',
            categorias: ['LAZ', 'SAL'],
            tipo: 'D',
        });
    });

    it('sem params é "Tudo", sem busca nem categorias', () => {
        expect(lerFiltros(new URLSearchParams('tipo=X'))).toEqual({
            busca: '',
            categorias: [],
            tipo: null,
        });
    });
});

describe('escreverFiltros', () => {
    it('mantém o período e apaga os filtros vazios', () => {
        const params = escreverFiltros(
            'periodo_after=2026-12-01&busca=velha&tipo=R',
            { busca: 'cafe', categorias: ['LAZ', 'MERC'], tipo: null },
        );
        expect(params.toString()).toBe(
            'periodo_after=2026-12-01&busca=cafe&categorias=LAZ%2CMERC',
        );
    });
});

describe('categoriasDaVisao', () => {
    it('em "Tudo" mantém todas', () => {
        expect(categoriasDaVisao(['LAZ', 'SAL'], null, CATEGORIAS)).toEqual([
            'LAZ',
            'SAL',
        ]);
    });

    it('em "Despesas" tira as categorias de receita', () => {
        expect(categoriasDaVisao(['LAZ', 'SAL'], 'D', CATEGORIAS)).toEqual([
            'LAZ',
        ]);
    });
});

describe('temFiltroAtivo', () => {
    it('só o período não conta como filtro', () => {
        expect(temFiltroAtivo({ busca: '', categorias: [], tipo: null })).toBe(
            false,
        );
        expect(temFiltroAtivo({ busca: '', categorias: [], tipo: 'R' })).toBe(
            true,
        );
    });
});
