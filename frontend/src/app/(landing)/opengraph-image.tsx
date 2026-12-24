import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Imagem que aparece ao compartilhar o link (WhatsApp, Instagram, LinkedIn).
// As cores são as do tema claro do app: --primary, --card, --secondary.
export const alt = 'Pharus: o app que acompanha a sua evolução financeira';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PRIMARIA = '#001675';
const LARANJA = 'rgb(241, 132, 72)';
const VERDE = '#15803d';
const AMBAR = '#f59e0b';

function Barra({ porcento, cor }: { porcento: number; cor: string }) {
    return (
        <div
            style={{
                display: 'flex',
                height: 14,
                width: '100%',
                borderRadius: 99,
                background: '#f3f4f6',
            }}
        >
            <div
                style={{
                    width: `${porcento}%`,
                    height: '100%',
                    borderRadius: 99,
                    background: cor,
                }}
            />
        </div>
    );
}

export default async function Image() {
    const raiz = process.cwd();
    const [fantasma, logo] = await Promise.all([
        readFile(join(raiz, 'src/shared/fonts/fantasma/Fantasma-Regular.ttf')),
        readFile(join(raiz, 'public/logo-pharus-dark.svg'), 'base64'),
    ]);

    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 56,
                padding: '64px 72px',
                background: PRIMARIA,
                color: '#fff7ed',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    gap: 28,
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <img
                        src={`data:image/svg+xml;base64,${logo}`}
                        width={64}
                        height={64}
                        alt=""
                    />
                    <span style={{ fontSize: 40, fontFamily: 'Fantasma' }}>
                        Pharus
                    </span>
                </div>
                <div
                    style={{
                        display: 'flex',
                        fontSize: 76,
                        lineHeight: 1.02,
                        fontFamily: 'Fantasma',
                    }}
                >
                    O app que acompanha a sua evolução financeira
                </div>
                <div style={{ display: 'flex', fontSize: 28, color: LARANJA }}>
                    Orçamento e planejamento financeiro pessoal
                </div>
            </div>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: 400,
                    gap: 18,
                    padding: 32,
                    borderRadius: 24,
                    background: '#ffffff',
                    color: '#0f172a',
                    transform: 'rotate(2deg)',
                }}
            >
                <span style={{ fontSize: 24, color: '#6b7280' }}>
                    Ainda pode gastar
                </span>
                <span
                    style={{ fontSize: 56, fontWeight: 700, color: PRIMARIA }}
                >
                    R$ 1.249,70
                </span>
                <Barra porcento={50} cor={VERDE} />
                <div
                    style={{
                        display: 'flex',
                        height: 1,
                        background: '#cbd5e1',
                        margin: '8px 0',
                    }}
                />
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 24,
                    }}
                >
                    <span>Lazer</span>
                    <span style={{ color: '#b45309' }}>86%</span>
                </div>
                <Barra porcento={86} cor={AMBAR} />
            </div>
        </div>,
        {
            ...size,
            fonts: [
                {
                    name: 'Fantasma',
                    data: fantasma,
                    style: 'normal',
                    weight: 400,
                },
            ],
        },
    );
}
