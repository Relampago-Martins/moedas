// Imagem de prévia ao compartilhar o link (WhatsApp, redes sociais).
// O ImageResponse só entende flexbox e um subconjunto de CSS.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Pharus: saiba quanto ainda pode gastar este mês';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Mesmos valores das variáveis do tema claro em globals.css.
const COR = {
    fundo: '#f1f5f9',
    card: '#ffffff',
    primaria: '#001675',
    texto: '#0f172a',
    apoio: '#6b7280',
    borda: '#cbd5e1',
    atencao: '#f59e0b',
    despesa: '#b91c1c',
    despesaFundo: '#fee2e2',
};

export default async function Image() {
    const [fantasma, logo] = await Promise.all([
        readFile(
            join(
                process.cwd(),
                'src/shared/fonts/fantasma/Fantasma-Regular.ttf',
            ),
        ),
        readFile(join(process.cwd(), 'public/logo-nome.svg'), 'base64'),
    ]);

    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                background: COR.fundo,
                padding: '64px 72px',
                fontFamily: 'sans-serif',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: 600,
                    justifyContent: 'space-between',
                }}
            >
                <img
                    src={`data:image/svg+xml;base64,${logo}`}
                    width={200}
                    height={50}
                    alt=""
                />
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 24,
                    }}
                >
                    <div
                        style={{
                            fontFamily: 'Fantasma',
                            fontSize: 76,
                            lineHeight: 1.02,
                            color: COR.primaria,
                        }}
                    >
                        Saiba quanto ainda pode gastar este mês
                    </div>
                    <div
                        style={{
                            fontSize: 28,
                            color: COR.apoio,
                            lineHeight: 1.35,
                        }}
                    >
                        Orçamento por categoria e planejamento financeiro para
                        quem está começando.
                    </div>
                </div>
            </div>

            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 22,
                    marginLeft: 56,
                    flex: 1,
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        background: COR.card,
                        border: `2px solid ${COR.borda}`,
                        borderRadius: 14,
                        overflow: 'hidden',
                        transform: 'rotate(-2deg)',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            width: 84,
                            height: 92,
                            background: COR.despesaFundo,
                        }}
                    />
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '0 22px',
                            flex: 1,
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: 26,
                                color: COR.texto,
                            }}
                        >
                            <span>Cinema com amigos</span>
                            <span style={{ color: COR.despesa }}>
                                -R$ 64,00
                            </span>
                        </div>
                        <span style={{ fontSize: 22, color: COR.apoio }}>
                            Lazer
                        </span>
                    </div>
                </div>

                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 18,
                        background: COR.card,
                        border: `2px solid ${COR.borda}`,
                        borderRadius: 18,
                        padding: 28,
                        transform: 'rotate(1.5deg)',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 28, color: COR.texto }}>
                            Lazer
                        </span>
                        <span
                            style={{
                                fontSize: 20,
                                color: '#b45309',
                                background: '#fef3c7',
                                borderRadius: 999,
                                padding: '4px 14px',
                            }}
                        >
                            Atenção
                        </span>
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            justifyContent: 'space-between',
                        }}
                    >
                        <span
                            style={{
                                fontSize: 36,
                                color: COR.texto,
                                fontWeight: 700,
                            }}
                        >
                            R$ 214,00
                        </span>
                        <span style={{ fontSize: 22, color: COR.apoio }}>
                            de R$ 250,00
                        </span>
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            height: 14,
                            borderRadius: 999,
                            background: '#f3f4f6',
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                width: '86%',
                                borderRadius: 999,
                                background: COR.atencao,
                            }}
                        />
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: 20,
                            color: COR.apoio,
                        }}
                    >
                        <span>Restam R$ 36,00</span>
                        <span>86%</span>
                    </div>
                </div>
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
