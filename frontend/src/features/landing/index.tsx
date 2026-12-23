import { fantasma } from '@/shared/lib/fonts';
import { Cabecalho } from './ui/cabecalho';
import { Recursos } from './ui/recursos';
import {
    ChamadaFinal,
    Confianca,
    Identificacao,
    Passos,
    Rodape,
} from './ui/secoes';
import { Topo } from './ui/topo';

export { SUBTITULO as DESCRICAO_LANDING } from './ui/topo';

export function LandingPage() {
    return (
        <div
            className={`${fantasma.variable} min-h-screen bg-background text-foreground`}
        >
            <Cabecalho />
            <main>
                <Topo />
                <Identificacao />
                <Recursos />
                <Passos />
                <Confianca />
                <ChamadaFinal />
            </main>
            <Rodape />
        </div>
    );
}
