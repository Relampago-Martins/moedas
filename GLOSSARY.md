# Pharus

Ferramenta pessoal de finanças: registra o dinheiro que entra e sai e organiza o futuro financeiro
do usuário com orçamentos, caixinhas e anotações.

## Movimentações

**Despesa**:
Uma **Movimentação** de saída de dinheiro do usuário.
_Avoid_: gasto (quando se refere ao registro), saída

**Gasto**:
O total de **Despesas** com data dentro de um período. Transferências e investimentos não são
gasto.
_Avoid_: consumo, saída

**Cópia**:
Uma **Movimentação** nova criada a partir dos dados de outra. Depois de salva, não tem ligação
com a original: mudar ou excluir uma não afeta a outra.
_Avoid_: duplicata, clone

## Planejamento

**Orçamento**:
O plano de quanto o usuário pode gastar em um mês específico, em R$. Cada mês tem o seu; um mês
novo parte de uma cópia do **Orçamento** do mês anterior.
_Avoid_: orçamento mensal (redundante), limite

**Limite de gastos**:
O valor máximo, em R$, de **Gasto** que o **Orçamento** permite no mês inteiro.
_Avoid_: teto, limite geral, percentual de gastos

**Limite por categoria**:
O valor máximo, em R$, de **Gasto** em uma categoria de despesa que o **Orçamento** permite no
mês. É opcional e independente do **Limite de gastos**: a soma dos limites por categoria pode
ficar abaixo do total.
_Avoid_: meta, teto da categoria, orçamento da categoria

**Gasto sem limite**:
O **Gasto** do mês em uma categoria de despesa que não tem **Limite por categoria** no
**Orçamento**. Mostra para onde vai o dinheiro fora do orçado. Despesas sem categoria não entram:
contam só no **Gasto** do mês inteiro.
_Avoid_: gasto fora do orçamento, categoria sem orçamento

**Situação**:
Quanto de um limite já virou **Gasto** no mês, em três faixas: **Dentro** (menos de 80%),
**Atenção** (de 80% a 100%) e **Passou** (acima de 100%). Passar do limite não impede registrar
**Despesas**.
_Avoid_: desempenho, econômico, gastou muito

**Estratégia**:
A divisão da renda do usuário em percentuais (gastos, investimentos, reserva...). É separada do
**Orçamento**: no máximo sugere o valor inicial do **Limite de gastos**.
_Avoid_: plano financeiro, divisão

## Eventos

**Evento**:
Um agrupador de **Despesas** que fazem sentido juntas, como as de uma viagem à praia. Não tem
período: pode juntar despesas de um fim de semana ou de dois meses. Não muda nada no **Gasto** do
mês nem no **Orçamento**: as despesas continuam contando normalmente lá. Uma **Despesa** está em
no máximo um **Evento**. Fica **Acontecendo agora** ou **Encerrado**; encerrado, some do cadastro de
despesas mas continua na aba Eventos. Receitas não entram (ficarão para as futuras Metas).
_Avoid_: grupo, pasta, viagem, projeto

**Integrante**:
Uma pessoa que participa de um **Evento**: um nome e um avatar. Por enquanto só é cadastrado;
dividir as despesas entre integrantes é uma fase futura.
_Avoid_: participante, sujeito, membro
