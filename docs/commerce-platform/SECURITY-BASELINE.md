# Baseline de segurança — Criar Digital Commerce

Status: checklist inicial. Não representa certificação, auditoria independente nem garantia de segurança absoluta.

## Dados de cartão
- Usar checkout hospedado ou campos/tokenização oficiais do provedor, conforme documentação e elegibilidade PCI.
- Não receber, registrar em logs, persistir ou transmitir PAN completo/CVV pelos nossos servidores.
- Nunca armazenar CVV após autorização.
- Não registrar payloads sensíveis de pagamento, tokens secretos ou dados pessoais completos em logs.
- Confirmar escopo PCI DSS com adquirente/provedor e assessor qualificado quando aplicável.

## Segredos
- Segredos apenas no servidor e em secret manager/variáveis protegidas.
- Proibido prefixo NEXT_PUBLIC_ para chaves privadas.
- Separar sandbox, staging e produção; rotacionar credenciais; limitar privilégios.
- Não versionar .env, tokens, chaves privadas ou dumps de clientes.

## Aplicação e API
- Validar entrada no servidor com schemas; limitar tamanho e tipo de payload.
- Rate limiting em login, checkout, cotação, cupons e endpoints públicos.
- Proteção contra CSRF quando aplicável, XSS, SQL injection, SSRF, IDOR/BOLA e mass assignment.
- Autorização por recurso e tenant em toda leitura/escrita administrativa.
- Cookies de sessão Secure, HttpOnly e SameSite; expiração e revogação adequadas.
- Cabeçalhos de segurança, CSP revisada e CORS restrito.
- Erros públicos genéricos; detalhes apenas em logs protegidos.
- Dependências fixadas, lockfile versionado, análise de vulnerabilidades e revisão de alterações.

## Banco e isolamento
- RLS em todas as tabelas expostas.
- Políticas por tenant e associação de usuário; testar acesso cruzado entre lojas.
- Service role/segredos administrativos somente em backend.
- Menor privilégio, backups criptografados, restauração testada e trilha de auditoria.
- Views e funções privilegiadas revisadas; evitar SECURITY DEFINER sem justificativa formal.

## Pagamentos e webhooks
- Validar assinatura/autenticidade conforme documentação atual do provedor.
- Idempotência por evento/transação; armazenar IDs externos e estado de processamento.
- Conferir valor, moeda, referência do pedido e tenant antes de alterar status.
- Nunca confiar em query string, redirecionamento do navegador ou callback client-side como prova de pagamento.
- Tratar reenvios, eventos fora de ordem, timeout e conciliação.

## LGPD e governança
- Mapear dados, finalidade, base legal, compartilhamentos, retenção e descarte.
- Definir contratualmente controlador, operador e suboperadores por operação.
- Política de privacidade, termos, contratos de tratamento e canal para titulares.
- Processo para acesso, correção, portabilidade quando aplicável, oposição e eliminação conforme lei.
- Plano de resposta a incidentes, avaliação de risco e comunicação nos casos e prazos aplicáveis.
- Avaliar necessidade de encarregado, RIPD e registros das operações.
- Revisão jurídica especializada antes da operação comercial.

## Testes obrigatórios antes de produção
- Testes unitários, integração e ponta a ponta.
- Testes de autorização horizontal/vertical e isolamento multi-tenant.
- Testes de webhook duplicado, inválido, atrasado e fora de ordem.
- Testes de preço adulterado, frete adulterado, cupom, estoque concorrente e replay.
- SAST, análise de dependências, DAST e pentest independente proporcional ao risco.
- Teste de backup/restauração e plano de rollback.
- Homologação com transações de sandbox e reconciliação financeira.

## Regra de comunicação
Nunca anunciar “100% seguro”, “certificado LGPD” ou conformidade PCI sem evidência formal aplicável. Segurança é um processo contínuo e risco zero não existe.
