// Política de privacidade e termos de uso, em uma página só. RASCUNHO: os
// trechos em <Pendente> dependem de decisão e o texto precisa de revisão jurídica.
import { TituloSecao } from './secoes-produto';

const ATUALIZADO_EM = '23 de dezembro de 2026';

function Pendente({ children }: { children: React.ReactNode }) {
    return (
        <mark className="rounded bg-secondary/20 px-1 text-foreground">
            [{children}]
        </mark>
    );
}

type Topico = { id: string; titulo: string; texto: React.ReactNode };

const contato = <Pendente>e-mail de contato</Pendente>;

const PRIVACIDADE: Topico[] = [
    {
        id: 'responsavel',
        titulo: 'Quem cuida dos seus dados',
        texto: (
            <p>
                O Pharus é mantido por <Pendente>nome do responsável</Pendente>,
                que decide como os dados são usados (o “controlador”, nos termos
                da Lei Geral de Proteção de Dados, a LGPD). Para qualquer
                assunto sobre privacidade, escreva para {contato}.
            </p>
        ),
    },
    {
        id: 'dados',
        titulo: 'Quais dados guardamos',
        texto: (
            <ul>
                <li>
                    <strong>Cadastro:</strong> nome de usuário, e-mail e senha.
                    A senha é guardada de forma embaralhada, e nem nós
                    conseguimos lê-la.
                </li>
                <li>
                    <strong>Entrada com o Google:</strong> se você escolher essa
                    opção, recebemos do Google os dados básicos do seu perfil,
                    como nome, e-mail e foto. Não recebemos a sua senha do
                    Google.
                </li>
                <li>
                    <strong>O que você registra:</strong> contas (apelido, banco
                    e saldo inicial), receitas, despesas, categorias, formas de
                    pagamento e orçamentos.
                </li>
                <li>
                    <strong>Uso do site:</strong> página visitada, site de
                    origem, região aproximada, tipo de aparelho, navegador e
                    velocidade de carregamento, em forma de estatística.
                </li>
            </ul>
        ),
    },
    {
        id: 'nao-pedimos',
        titulo: 'O que não pedimos',
        texto: (
            <p>
                O Pharus não se conecta ao seu banco. Não pedimos senha
                bancária, número de cartão nem acesso ao seu extrato. As contas
                que aparecem no app são só uma representação do que você mesmo
                informou.
            </p>
        ),
    },
    {
        id: 'finalidade',
        titulo: 'Para que usamos',
        texto: (
            <>
                <ul>
                    <li>
                        <strong>Fazer o app funcionar:</strong> identificar
                        você, guardar seus registros e calcular saldos, gastos e
                        limites. É necessário para prestar o serviço que você
                        pediu ao criar a conta.
                    </li>
                    <li>
                        <strong>Melhorar e proteger o Pharus:</strong> entender
                        quais páginas são usadas, corrigir erros e evitar
                        abusos. É do nosso legítimo interesse, sempre com o
                        mínimo de dados.
                    </li>
                </ul>
                <p>
                    Não vendemos seus dados e não os usamos para anúncios. Os
                    dados recebidos do Google servem apenas para você entrar na
                    sua conta.
                </p>
            </>
        ),
    },
    {
        id: 'compartilhamento',
        titulo: 'Com quem compartilhamos',
        texto: (
            <>
                <p>Só com os serviços que mantêm o Pharus no ar:</p>
                <ul>
                    <li>
                        <strong>Vercel:</strong> hospeda o site e gera as
                        estatísticas de uso.
                    </li>
                    <li>
                        <strong>
                            <Pendente>
                                empresa que hospeda o servidor e o banco de
                                dados
                            </Pendente>
                            :
                        </strong>{' '}
                        guarda sua conta e seus registros.
                    </li>
                    <li>
                        <strong>Google:</strong> confirma sua identidade, se
                        você entrar com a conta Google.
                    </li>
                </ul>
                <p>
                    Alguns desses serviços podem processar dados fora do Brasil.
                    Também podemos compartilhar dados quando a lei ou uma ordem
                    judicial exigir.
                </p>
            </>
        ),
    },
    {
        id: 'cookies',
        titulo: 'Cookies',
        texto: (
            <p>
                Usamos apenas os cookies necessários para manter você conectado
                com segurança, e guardamos no navegador a sua preferência de
                tema claro ou escuro. As estatísticas de uso não usam cookies, e
                não há cookies de publicidade.
            </p>
        ),
    },
    {
        id: 'prazo',
        titulo: 'Por quanto tempo guardamos',
        texto: (
            <p>
                Enquanto a sua conta existir. Se você pedir a exclusão, apagamos
                a conta e os registros em até{' '}
                <Pendente>prazo; sugestão: 15 dias</Pendente>, exceto o que a
                lei nos obrigar a manter.
            </p>
        ),
    },
    {
        id: 'direitos',
        titulo: 'Seus direitos',
        texto: (
            <>
                <p>A LGPD garante que você pode, a qualquer momento:</p>
                <ul>
                    <li>
                        confirmar se tratamos seus dados e ter acesso a eles;
                    </li>
                    <li>
                        corrigir dados incompletos, errados ou desatualizados;
                    </li>
                    <li>
                        pedir o bloqueio, a anonimização ou a exclusão de dados
                        desnecessários ou tratados fora da lei;
                    </li>
                    <li>pedir a portabilidade para outro serviço;</li>
                    <li>saber com quem seus dados foram compartilhados;</li>
                    <li>
                        retirar um consentimento que tenha dado e pedir a
                        exclusão dos dados ligados a ele.
                    </li>
                </ul>
                <p>
                    Basta escrever para {contato}. Se achar que não resolvemos,
                    você também pode procurar a Autoridade Nacional de Proteção
                    de Dados (ANPD).
                </p>
            </>
        ),
    },
    {
        id: 'seguranca',
        titulo: 'Segurança',
        texto: (
            <p>
                Os dados trafegam por conexão criptografada, e o acesso aos
                registros exige login. Nenhum sistema é totalmente imune a
                falhas. Se acontecer um incidente que possa trazer risco
                relevante a você, avisaremos você e a ANPD.
            </p>
        ),
    },
];

const TERMOS: Topico[] = [
    {
        id: 'servico',
        titulo: 'O que o Pharus faz',
        texto: (
            <p>
                O Pharus ajuda você a registrar movimentações, acompanhar
                limites e planejar seu dinheiro. Ele não é um banco, não
                movimenta valores e não faz recomendação de investimento. As
                decisões financeiras são sempre suas.
            </p>
        ),
    },
    {
        id: 'conta',
        titulo: 'Sua conta',
        texto: (
            <p>
                Para usar o Pharus, você precisa ter pelo menos 18 anos e
                informar dados verdadeiros. Cuide da sua senha e avise a gente
                se notar algum acesso que não foi seu.
            </p>
        ),
    },
    {
        id: 'uso',
        titulo: 'Uso correto',
        texto: (
            <p>
                Não é permitido tentar acessar dados de outras pessoas,
                prejudicar o funcionamento do app ou usá-lo para atividades
                ilegais. Podemos suspender contas que façam isso.
            </p>
        ),
    },
    {
        id: 'registros',
        titulo: 'Seus registros',
        texto: (
            <p>
                O que você registra continua sendo seu. Os cálculos dependem do
                que você informa, então confira os valores antes de tomar uma
                decisão importante com base neles.
            </p>
        ),
    },
    {
        id: 'preco',
        titulo: 'Preço',
        texto: (
            <p>
                Hoje o Pharus é gratuito. Se um dia houver algum recurso pago,
                avisaremos antes, e nada será cobrado sem a sua autorização.
            </p>
        ),
    },
    {
        id: 'mudancas',
        titulo: 'Mudanças e encerramento',
        texto: (
            <p>
                O Pharus está em evolução: recursos podem mudar, e o app pode
                ficar fora do ar por algum período. Se mudarmos algo importante
                nesta página, ou se o serviço for encerrado, avisaremos com
                antecedência. Você pode deixar de usar o app e pedir a exclusão
                da conta quando quiser.
            </p>
        ),
    },
    {
        id: 'lei',
        titulo: 'Lei aplicável',
        texto: (
            <p>
                Estes termos seguem as leis brasileiras, e nada aqui reduz os
                direitos que elas garantem a você como consumidor.
            </p>
        ),
    },
];

const RESUMO = [
    {
        icone: 'ph-lock-key',
        texto: 'Não pedimos senha de banco nem número de cartão.',
    },
    {
        icone: 'ph-eye-slash',
        texto: 'Não vendemos seus dados nem mostramos anúncios.',
    },
    {
        icone: 'ph-trash',
        texto: 'Você pode pedir a exclusão da conta quando quiser.',
    },
];

const PARTES = [
    {
        id: 'privacidade',
        titulo: 'Política de privacidade',
        topicos: PRIVACIDADE,
    },
    { id: 'termos', titulo: 'Termos de uso', topicos: TERMOS },
];

export function PrivacidadeETermos() {
    return (
        <main className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 md:pt-14 md:pb-24">
            <h1 className="font-display text-[clamp(2.25rem,1.6rem+3vw,4rem)] leading-[1.04] text-balance text-primary">
                Privacidade e termos
            </h1>
            <p className="mt-4 max-w-[52ch] text-pretty text-muted-foreground sm:text-lg">
                O que guardamos, para que serve e quais são as regras de uso do
                Pharus, em português claro.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
                Rascunho em revisão · Atualizado em {ATUALIZADO_EM}
            </p>

            <ul className="mt-8 grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-3 sm:gap-6 sm:p-6">
                {RESUMO.map((r) => (
                    <li key={r.icone} className="flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <i
                                className={`ph ${r.icone} text-xl`}
                                aria-hidden
                            />
                        </span>
                        <span className="text-sm text-pretty">{r.texto}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[15rem_1fr] md:gap-16">
                <nav
                    aria-label="Nesta página"
                    className="flex flex-col gap-6 text-sm md:sticky md:top-8 md:self-start"
                >
                    {PARTES.map((parte) => (
                        <div key={parte.id} className="flex flex-col">
                            <a
                                href={`#${parte.id}`}
                                className="py-1.5 font-semibold text-primary hover:underline"
                            >
                                {parte.titulo}
                            </a>
                            <ul className="hidden flex-col md:flex">
                                {parte.topicos.map((t) => (
                                    <li key={t.id}>
                                        <a
                                            href={`#${t.id}`}
                                            className="block py-1 text-muted-foreground hover:text-foreground"
                                        >
                                            {t.titulo}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                <div className="flex max-w-[68ch] flex-col gap-16">
                    {PARTES.map((parte) => (
                        <section
                            key={parte.id}
                            id={parte.id}
                            className="flex scroll-mt-8 flex-col gap-9"
                        >
                            <TituloSecao>{parte.titulo}</TituloSecao>
                            {parte.topicos.map((t) => (
                                <section
                                    key={t.id}
                                    id={t.id}
                                    className="flex scroll-mt-8 flex-col gap-3 leading-relaxed text-pretty text-muted-foreground [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5"
                                >
                                    <h3 className="text-lg font-semibold text-foreground">
                                        {t.titulo}
                                    </h3>
                                    {t.texto}
                                </section>
                            ))}
                        </section>
                    ))}
                </div>
            </div>
        </main>
    );
}
