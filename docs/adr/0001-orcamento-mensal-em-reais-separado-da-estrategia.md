# Orçamento mensal em R$, separado da Estratégia

O **Orçamento** passa a existir um por mês, com o **Limite de gastos** e os **Limites por categoria**
em R$. O mês nasce por cópia do Orçamento mais recente anterior ao ser aberto na tela de orçamento.
A **Estratégia** (percentuais da renda) é um conceito separado e, no máximo, sugere o valor inicial
do Limite de gastos. Escolhemos R$ porque os limites por categoria são naturalmente em R$, e um
total na mesma unidade permite somar, comparar e mostrar "Restam R$ X" desde o dia 1 do mês, sem
esperar a renda entrar. Escolhemos um Orçamento por mês para que mudar um limite não reescreva a
análise dos meses anteriores.

## Considered Options

- **Uma linha única por usuário com `limite_gastos` em % da renda (o que existia até aqui).**
  Abandonada porque se sobrepunha à Estratégia, não fechava a conta antes da renda do mês entrar e
  reescrevia o passado a cada ajuste.
- **Limite de gastos derivado da Estratégia (gastos% × renda).** Rejeitada para deixar a Estratégia
  livre para virar um modelo flexível de N percentuais sem quebrar o Orçamento.
- **Regra fixa com exceções por mês.** Rejeitada por ser mais complexa que a cópia mês a mês, sem
  ganho para uso pessoal.

## Consequences

- As linhas existentes de `OrcamentoMensal` (em %, sem mês) são descartadas na migração; cada
  usuário redefine o Limite de gastos em R$.
- O campo `salario` sai do Orçamento: a renda vem das Receitas registradas.
- O card de orçamento do dashboard passa a ler o Orçamento do mês atual, em vez de despesas ÷
  receitas.
