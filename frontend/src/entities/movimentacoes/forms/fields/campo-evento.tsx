'use client';
import { useEventos } from '@/entities/evento/lib/use-eventos';
import { FormControl, FormField, FormItem, FormLabel } from '@/shared/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';
import { DespesaSchema } from '@/types/models/despesa';
import { Control } from 'react-hook-form';

const NENHUM = 'nenhum';

type CampoEventoProps = {
    control: Control<DespesaSchema>;
};

/**
 * Evento em que a despesa fica agrupada. Lista os Eventos acontecendo agora e,
 * ao editar, também o encerrado em que a despesa já está.
 */
export function CampoEvento({ control }: CampoEventoProps) {
    const { data: eventos = [] } = useEventos();

    return (
        <FormField
            name="evento"
            control={control}
            render={({ field }) => {
                const opcoes = eventos.filter(
                    (e) => e.status === 'acontecendo' || e.id === field.value,
                );
                return (
                    <FormItem>
                        <FormLabel>Evento</FormLabel>
                        <Select
                            value={field.value ? String(field.value) : NENHUM}
                            onValueChange={(valor) =>
                                field.onChange(
                                    valor === NENHUM ? null : Number(valor),
                                )
                            }
                        >
                            <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Nenhum" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value={NENHUM}>Nenhum</SelectItem>
                                {opcoes.map((evento) => (
                                    <SelectItem
                                        key={evento.id}
                                        value={String(evento.id)}
                                    >
                                        {evento.nome}
                                        {evento.status === 'encerrado' &&
                                            ' (encerrado)'}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <span className="text-xs text-muted-foreground">
                            Junta a despesa com as outras do evento. Ela
                            continua contando no mês.
                        </span>
                    </FormItem>
                );
            }}
        />
    );
}
