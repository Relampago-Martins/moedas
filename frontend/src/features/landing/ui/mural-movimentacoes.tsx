// Mural de movimentações em perspectiva: várias linhas reais do app
// subindo devagar, em colunas, como uma pilha de registros do mês.
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { cn } from '@/shared/lib/utils';
import { MURAL } from '../lib/dados-ficticios';

export function MuralMovimentacoes({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            inert
            className={cn(
                'relative h-[26rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] select-none md:h-[32rem]',
                className,
            )}
        >
            <div className="absolute inset-x-[-22%] top-[-10%] grid origin-center [transform:perspective(1400px)_rotateX(28deg)_rotateZ(-12deg)] grid-cols-2 gap-4 sm:inset-x-[-30%] sm:grid-cols-3">
                {MURAL.map((coluna, i) => (
                    <div
                        key={i}
                        className={cn(
                            'flex flex-col gap-3 motion-safe:animate-mural-subir',
                            i === 1 &&
                                '[animation-direction:reverse] [animation-duration:46s]',
                            i === 2 &&
                                'hidden [animation-duration:38s] sm:flex',
                        )}
                    >
                        {/* Lista repetida para a rolagem não ter emenda. */}
                        {[...coluna, ...coluna].map((mov, j) => (
                            <div
                                key={`${mov.id}-${j}`}
                                className="rounded-md bg-card shadow-[0_1px_2px_rgba(15,23,42,0.06),0_12px_28px_-18px_rgba(0,22,117,0.4)]"
                            >
                                <ItemMovimentacao gasto={mov} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
