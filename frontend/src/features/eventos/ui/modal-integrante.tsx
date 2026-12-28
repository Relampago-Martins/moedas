'use client';
import { AVATARES, proximoAvatar } from '@/entities/evento/lib/avatares';
import { useRecarregarEventos } from '@/entities/evento/lib/use-eventos';
import { AvatarIntegrante } from '@/entities/evento/ui/avatar-integrante';
import {
    apagarIntegrante,
    atualizarIntegrante,
    criarIntegrante,
} from '@/shared/api/endpoints/evento';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Evento, Integrante } from '@/types/models/evento';
import { useState } from 'react';
import { ModalEvento } from './modal-evento';

type ModalIntegranteProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    evento: Evento;
    /** Com integrante, edita (e pode remover); sem, cadastra um novo. */
    integrante?: Integrante;
};

export function ModalIntegrante(props: ModalIntegranteProps) {
    const { open, onOpenChange, evento, integrante } = props;
    // o conteúdo só monta com o modal aberto, então o formulário sempre começa limpo
    return (
        <ModalEvento
            open={open}
            onOpenChange={onOpenChange}
            titulo={integrante ? 'Editar integrante' : 'Novo integrante'}
            descricao={`Quem participa de ${evento.nome}.`}
            icone="ph-user-plus"
        >
            <ConteudoIntegrante {...props} />
        </ModalEvento>
    );
}

function ConteudoIntegrante({
    onOpenChange,
    evento,
    integrante,
}: ModalIntegranteProps) {
    const recarregar = useRecarregarEventos();
    const sugerido = proximoAvatar(evento.integrantes.length);
    const [nome, setNome] = useState('');
    const [avatar, setAvatar] = useState(sugerido);
    const [erro, setErro] = useState<string>();
    const [salvando, setSalvando] = useState(false);

    const salvar = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!nome.trim()) {
            setErro('Informe o nome do integrante.');
            return;
        }
        setSalvando(true);
        const resultado = integrante
            ? await atualizarIntegrante(integrante.id, { nome, avatar })
            : await criarIntegrante(evento.id, nome, avatar);
        setSalvando(false);
        if (!resultado.ok) {
            setErro(resultado.error);
            return;
        }
        await recarregar();
        onOpenChange(false);
    };

    const remover = async () => {
        if (!integrante) return;
        setSalvando(true);
        await apagarIntegrante(integrante.id);
        setSalvando(false);
        await recarregar();
        onOpenChange(false);
    };

    return (
        <form onSubmit={salvar} className="flex flex-col gap-5">
            <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium">Avatar</legend>
                <div className="grid grid-cols-6 gap-2">
                    {AVATARES.map((numero) => (
                        <label
                            key={numero}
                            className={cn(
                                'flex cursor-pointer justify-center rounded-full p-0.5 ring-2 ring-transparent transition-shadow has-focus-visible:ring-ring',
                                avatar === numero && 'ring-primary',
                            )}
                        >
                            <input
                                type="radio"
                                name="avatar"
                                value={numero}
                                checked={avatar === numero}
                                onChange={() => setAvatar(numero)}
                                className="sr-only"
                                aria-label={`Avatar ${numero}`}
                            />
                            <AvatarIntegrante
                                avatar={numero}
                                className="size-full max-w-14 ring-0"
                            />
                        </label>
                    ))}
                </div>
            </fieldset>
            <div className="flex flex-col gap-2">
                <Label htmlFor="nome-integrante">Nome</Label>
                <Input
                    id="nome-integrante"
                    maxLength={60}
                    placeholder="Ex.: Bia"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    aria-invalid={!!erro}
                    aria-describedby={erro ? 'erro-nome-integrante' : undefined}
                />
                {erro && (
                    <p
                        id="erro-nome-integrante"
                        className="text-sm text-destructive"
                    >
                        {erro}
                    </p>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <Button type="submit" disabled={salvando}>
                    {integrante ? 'Salvar' : 'Adicionar'}
                </Button>
                {integrante && (
                    <Button
                        type="button"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        disabled={salvando}
                        onClick={remover}
                    >
                        Remover do evento
                    </Button>
                )}
            </div>
        </form>
    );
}
