import { Categoria } from './categoria';

export type StatusEvento = 'em_andamento' | 'encerrado';

/** O Evento como aparece dentro de uma despesa. */
export type EventoResumo = {
    id: number;
    nome: string;
    status: StatusEvento;
};

export type Integrante = {
    id: number;
    nome: string;
    /** Número do avatar, de 1 a 6 (`/avatares/integrante-N.svg`). */
    avatar: number;
};

export type TotalCategoriaEvento = {
    categoria: Categoria | null;
    total: number;
    quantidade: number;
};

export type Evento = EventoResumo & {
    criado_em: string;
    total: number;
    quantidade_despesas: number;
    /** Do maior total para o menor. */
    por_categoria: TotalCategoriaEvento[];
    integrantes: Integrante[];
};
