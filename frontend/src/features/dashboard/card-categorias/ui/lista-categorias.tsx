'use client';
import { CategoriaTotalMov } from '@/types/models/categoria';
import { useContext } from 'react';
import { GastosContext } from '../lib/context';
import { CardCategoria } from './card-categoria';

type ListaCategoriasProps = {
    categorias: CategoriaTotalMov[];
};
export function ListaCategorias({ categorias }: ListaCategoriasProps) {
    const { categoriaSelecionada, tocarCategoria } = useContext(GastosContext);

    return (
        <div className="grid w-full grid-cols-4 gap-2">
            {categorias.map((categoria) => (
                <CardCategoria
                    onClick={() => tocarCategoria(categoria)}
                    key={categoria.sigla}
                    categoria={categoria}
                    selecionado={
                        categoriaSelecionada?.sigla === categoria.sigla
                    }
                />
            ))}
        </div>
    );
}
