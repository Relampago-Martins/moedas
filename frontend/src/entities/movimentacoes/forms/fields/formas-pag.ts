/** Forma de pagamento de uma despesa nova, trocada nas Opções avançadas. */
export const FORMA_PAGAMENTO_PADRAO = 'deb';

export const formasPagamento = [
    {
        value: 'deb',
        iconName: 'ph-wallet',
        displayName: 'Débito',
    },
    {
        value: 'cre',
        iconName: 'ph-credit-card',
        displayName: 'Crédito',
    },
    {
        value: 'pix',
        iconName: 'ph-pix-logo',
        displayName: 'Pix',
    },
    {
        value: 'out',
        iconName: 'ph-coins',
        displayName: 'Outros',
    },
];
