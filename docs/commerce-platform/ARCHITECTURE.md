# Criar Digital Commerce — arquitetura mestre

Status: fundação técnica / não apta para produção.

## Objetivo
Construir uma base reutilizável de e-commerce multi-tenant. A Inovart é a primeira loja-piloto. A Nuvemshop permanece como operação de produção até que a nova solução passe por homologação funcional, financeira, de segurança e jurídica.

## Princípios
- Uma base de código, lojas isoladas por tenant.
- Nenhuma credencial privada no navegador ou em variáveis NEXT_PUBLIC_.
- Preços, descontos, frete, estoque e total sempre recalculados no servidor.
- O navegador nunca é fonte confiável para valor ou estado do pedido.
- Pagamentos processados por provedor PCI; não armazenar PAN completo nem CVV.
- Webhooks autenticados, idempotentes e tolerantes a reenvio.
- Falha de integração deve falhar de forma segura; nunca marcar pedido como pago por retorno do frontend.
- Dados mínimos necessários, com finalidade e retenção documentadas.

## Módulos
1. Catálogo: produtos, categorias, imagens, SKUs, variantes, preço e disponibilidade.
2. Carrinho: itens e quantidades; valores recalculados no servidor.
3. Checkout: identificação, endereço, cotação de frete e seleção do meio de pagamento.
4. Pedidos: ciclo de vida, eventos, cancelamento, reembolso e histórico.
5. Pagamentos: adaptador Pagar.me, tokenização/checkout seguro e webhooks.
6. Frete: adaptador Frenet para cotação, etiqueta e rastreio.
7. Administração: produtos, estoque, pedidos, clientes com acesso mínimo necessário e relatórios.
8. Relatórios: vendas, ticket médio, conversão e status; consultas sempre limitadas ao tenant.
9. Plataforma: cadastro de lojas, domínios, planos, limites, auditoria e suporte.

## Multi-tenancy
Toda entidade comercial deve carregar tenant_id. A identificação do tenant deve vir de contexto confiável resolvido no servidor (domínio/host mapeado), nunca de um tenant_id arbitrário enviado pelo cliente. Banco de dados com RLS habilitado em todas as tabelas expostas. Políticas devem verificar associação do usuário à loja; autenticação isolada não é autorização. Segredos e credenciais de provedores separados por tenant e armazenados em cofre/variáveis protegidas.

## Fluxo de checkout
1. Cliente envia IDs de variantes, quantidades, CEP e dados mínimos.
2. Servidor valida loja, produto, preço vigente, disponibilidade e limites.
3. Servidor calcula cotação na Frenet usando dimensões/peso cadastrados e endereço validado.
4. Servidor cria pedido pendente com snapshot dos itens, valores e frete.
5. Servidor cria transação na Pagar.me usando chave de idempotência e integração segura.
6. Pedido só muda para pago após confirmação autenticada do provedor/webhook e validação de valor, moeda, referência e tenant.
7. Eventos duplicados não repetem baixa de estoque, e-mail ou emissão de etiqueta.
8. Etiqueta/rastreio são processados em etapas posteriores, com logs e retentativas seguras.

## Estados de pedido (proposta)
draft → awaiting_payment → paid → processing → shipped → delivered.
Estados alternativos: payment_failed, cancelled, refunded, partially_refunded, on_hold.
Transições devem ser validadas no servidor e registradas em histórico imutável de eventos.

## Relatórios
Agregações por tenant e período. Nunca expor dados de outra loja. Exportações devem ter autorização explícita, trilha de auditoria e expiração de links.

## Ambientes
- Local: dados sintéticos e credenciais de sandbox.
- Preview/staging: projeto e credenciais de teste isolados.
- Produção: somente após checklist de go-live assinado.
Não copiar banco de produção para ambientes de desenvolvimento sem anonimização.

## Dependências e decisões pendentes
- Confirmar conta e documentação atual da Pagar.me, modalidade de checkout/tokenização e regras de webhook.
- Confirmar contrato/API Frenet, endpoints habilitados, autenticação, cotação, etiquetas e rastreio.
- Definir provedor de banco/autenticação multi-tenant (avaliar Supabase) e região de hospedagem.
- Definir política de backup, recuperação, monitoramento, resposta a incidentes e retenção.
- Revisar contratos, papéis LGPD e PCI DSS com profissionais competentes.

## Critério de migração
A Nuvemshop só deixa de ser o checkout operacional depois de testes ponta a ponta aprovados, reconciliação de pedidos/estoque, teste de carga, revisão de segurança, teste de restauração e plano de rollback.
