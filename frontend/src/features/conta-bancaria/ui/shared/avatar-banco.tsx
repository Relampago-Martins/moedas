import { Banco } from '@/types/models/banco';
import Image from 'next/image';
import { iniciaisBanco } from '../../lib/iniciais-banco';

type AvatarBancoProps = {
    banco: Banco;
    width?: number;
    height?: number;
};
/** Logo do banco num quadrado de cantos arredondados, ou as iniciais sem logo. */
export function AvatarBanco({
    banco,
    width = 32,
    height = 32,
}: AvatarBancoProps) {
    return (
        <div
            className="flex shrink-0 items-center justify-center overflow-hidden rounded-[28%] font-semibold text-primary-foreground"
            style={{ width, height }}
        >
            {banco.foto ? (
                <Image
                    src={banco.foto}
                    alt={banco.nome}
                    width={width}
                    height={height}
                    className="h-full w-full object-cover"
                />
            ) : (
                <span className="flex h-full w-full items-center justify-center bg-primary text-xs font-bold">
                    {iniciaisBanco(banco.abreviacao || banco.nome)}
                </span>
            )}
        </div>
    );
}
