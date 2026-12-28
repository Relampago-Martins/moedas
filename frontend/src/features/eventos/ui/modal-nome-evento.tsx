'use client';
import { useRecarregarEventos } from '@/entities/evento/lib/use-eventos';
import { atualizarEvento, criarEvento } from '@/shared/api/endpoints/evento';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Evento } from '@/types/models/evento';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { ModalEvento } from './modal-evento';

type ModalNomeEventoProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Com Evento, renomeia; sem, cria um novo e abre a tela dele. */
    evento?: Evento;
};

export function ModalNomeEvento(props: ModalNomeEventoProps) {
    const { open, onOpenChange, evento } = props;
    // o conteúdo só monta com o modal aberto, então o formulário sempre começa limpo
    return (
        <ModalEvento
            open={open}
            onOpenChange={onOpenChange}
            titulo={evento ? 'Renomear evento' : 'Novo evento'}
            descricao="Junte num lugar só as despesas de uma viagem, uma festa ou um projeto."
            icone="ph-confetti"
        >
            <ConteudoNomeEvento {...props} />
        </ModalEvento>
    );
}

function ConteudoNomeEvento({ onOpenChange, evento }: ModalNomeEventoProps) {
    const router = useRouter();
    const recarregar = useRecarregarEventos();
    const [nome, setNome] = useState(evento?.nome ?? '');
    const [erro, setErro] = useState<string>();
    const [salvando, setSalvando] = useState(false);

    const salvar = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!nome.trim()) {
            setErro('Dê um nome para o evento.');
            return;
        }
        setSalvando(true);
        const resultado = evento
            ? await atualizarEvento(evento.id, { nome })
            : await criarEvento(nome);
        setSalvando(false);
        if (!resultado.ok) {
            setErro(resultado.error);
            return;
        }
        await recarregar();
        onOpenChange(false);
        if (!evento) {
            toast.success(`Evento '${resultado.data.nome}' criado`);
            router.push(`/eventos/${resultado.data.id}`);
        }
    };

    return (
        <form onSubmit={salvar} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <Label htmlFor="nome-evento">Nome</Label>
                <Input
                    id="nome-evento"
                    autoFocus
                    maxLength={80}
                    placeholder="Ex.: Praia em Garopaba"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    aria-invalid={!!erro}
                    aria-describedby={erro ? 'erro-nome-evento' : undefined}
                />
                {erro && (
                    <p
                        id="erro-nome-evento"
                        className="text-sm text-destructive"
                    >
                        {erro}
                    </p>
                )}
            </div>
            <Button type="submit" disabled={salvando}>
                {evento ? 'Salvar' : 'Criar evento'}
            </Button>
        </form>
    );
}
