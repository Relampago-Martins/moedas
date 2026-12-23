import { BotaoInstalarApp } from '@/features/instalar-app';

export default function Page() {
    return (
        <div className="px-6 py-6 md:px-8">
            <h1 className="text-xl leading-10 font-semibold text-primary">
                Configurações
            </h1>
            <p className="text-muted-foreground">
                Esta é a página de configurações. Aqui você pode alterar suas
                informações pessoais, preferências de exibição e outras
                configurações.
            </p>
            {/* O botão some sozinho quando o app já está instalado. */}
            <BotaoInstalarApp
                rotulo="Instalar o Pharus neste aparelho"
                className="mt-6 h-11 border bg-card px-5"
            />
        </div>
    );
}
