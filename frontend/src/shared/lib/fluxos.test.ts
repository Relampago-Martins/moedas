import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
    encerrarFluxo,
    ESPERA_ENTRE_FLUXOS_MS,
    limparFluxos,
    registrarFluxo,
    trocarFluxo,
} from './fluxos';

declare module './fluxos' {
    interface FluxoMap {
        'teste-origem': { id: number };
        'teste-destino': { tipo: string };
    }
}

function criarFluxo() {
    return { abrir: vi.fn(), fechar: vi.fn() };
}

describe('trocarFluxo', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => {
        limparFluxos();
        vi.useRealTimers();
    });

    it('fecha a origem e só abre o destino depois da animação', () => {
        const origem = criarFluxo();
        const destino = criarFluxo();
        registrarFluxo('teste-origem', origem);
        registrarFluxo('teste-destino', destino);

        trocarFluxo({
            de: 'teste-origem',
            para: { fluxo: 'teste-destino', params: { tipo: 'gasto' } },
        });

        expect(origem.fechar).toHaveBeenCalledOnce();
        expect(destino.abrir).not.toHaveBeenCalled();
        vi.advanceTimersByTime(ESPERA_ENTRE_FLUXOS_MS);
        expect(destino.abrir).toHaveBeenCalledWith({ tipo: 'gasto' });
    });

    it('o fechamento da origem pela troca não conta como fim', () => {
        const origem = criarFluxo();
        registrarFluxo('teste-origem', origem);
        registrarFluxo('teste-destino', criarFluxo());

        trocarFluxo({
            de: 'teste-origem',
            para: { fluxo: 'teste-destino', params: { tipo: 'gasto' } },
            voltarPara: { fluxo: 'teste-origem', params: { id: 1 } },
        });
        encerrarFluxo('teste-origem', 'cancelado');
        vi.runAllTimers();

        expect(origem.abrir).not.toHaveBeenCalled();
    });

    it('volta para a origem quando o destino termina', () => {
        const origem = criarFluxo();
        registrarFluxo('teste-origem', origem);
        registrarFluxo('teste-destino', criarFluxo());

        trocarFluxo({
            de: 'teste-origem',
            para: { fluxo: 'teste-destino', params: { tipo: 'gasto' } },
            voltarPara: { fluxo: 'teste-origem', params: { id: 7 } },
        });
        encerrarFluxo('teste-origem', 'cancelado');
        vi.runAllTimers();
        encerrarFluxo('teste-destino', 'cancelado');
        vi.advanceTimersByTime(ESPERA_ENTRE_FLUXOS_MS);

        expect(origem.abrir).toHaveBeenCalledWith({ id: 7 });
    });

    it('com voltarQuando concluido, cancelar não volta', () => {
        const origem = criarFluxo();
        registrarFluxo('teste-origem', origem);
        registrarFluxo('teste-destino', criarFluxo());

        trocarFluxo({
            de: 'teste-origem',
            para: { fluxo: 'teste-destino', params: { tipo: 'gasto' } },
            voltarPara: { fluxo: 'teste-origem', params: { id: 7 } },
            voltarQuando: 'concluido',
        });
        encerrarFluxo('teste-origem', 'cancelado');
        vi.runAllTimers();
        encerrarFluxo('teste-destino', 'cancelado');
        vi.runAllTimers();

        expect(origem.abrir).not.toHaveBeenCalled();
    });

    it('volta só uma vez: abrir o destino de novo não reabre a origem', () => {
        const origem = criarFluxo();
        registrarFluxo('teste-origem', origem);
        registrarFluxo('teste-destino', criarFluxo());

        trocarFluxo({
            de: 'teste-origem',
            para: { fluxo: 'teste-destino', params: { tipo: 'gasto' } },
            voltarPara: { fluxo: 'teste-origem', params: { id: 7 } },
        });
        encerrarFluxo('teste-origem', 'cancelado');
        vi.runAllTimers();
        encerrarFluxo('teste-destino', 'concluido');
        vi.runAllTimers();
        encerrarFluxo('teste-destino', 'concluido');
        vi.runAllTimers();

        expect(origem.abrir).toHaveBeenCalledOnce();
    });
});
