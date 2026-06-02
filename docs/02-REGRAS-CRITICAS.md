# Regras Críticas

## Cliente PF

- Primeiro vencimento nunca pode ser retroativo.
- Cliente só fica ativo após pagamento confirmado ou ativação manual auditada.
- Cancelamento bloqueia cobranças futuras.
- Reativação preserva histórico.

## Cliente PJ

- Corte mensal padrão: dia 20.
- Fatura PJ deve separar emissão, vencimento e competência.
- Inclusões e exclusões devem gerar histórico.
- Base faturável deve nascer de snapshot.

## Comissão

- Comissão só nasce de pagamento confirmado.
- Comissão de adesão e recorrente são eventos diferentes.
- Recorrência deve ser calculada a cada mensalidade paga.
- Estorno bloqueia ou reverte comissão.
- Comissão deve ter origem: pagamento, cliente, agente, regra, competência.

## Integração Asaas

- Todo webhook deve ser salvo bruto.
- Webhook deve ser idempotente.
- Falha deve entrar em inconsistências.
- Pagamento confirmado no Asaas deve conciliar com cobrança local.

## Auditoria

- Alteração em status, pagamento, vencimento, comissão, cancelamento ou ativação manual exige log.
- Log deve conter usuário, motivo, antes/depois e data.
