# SIGA | Sistema Inteligente de Gestão da Alimentação

Aplicativo web para monitorar, conciliar e analisar a alimentação industrial: acessos das catracas, medição da contratada (Sapore), centros de custo, qualidade dos dados, custos estimados e demanda dos restaurantes.

**Os dados ficam somente no navegador de quem usa.** O site é apenas o programa: nenhuma planilha, matrícula ou valor é enviado para o GitHub ou para qualquer servidor. Cada computador/navegador tem a sua própria base local (IndexedDB).

---

## 1. Publicar no GitHub (sem instalar nada)

1. Crie um repositório no GitHub (de preferência **privado**).
2. Descompacte o `.zip` e envie **todo o conteúdo da pasta** para o repositório (botão *Add file → Upload files*, arraste os arquivos e pastas, *Commit changes*).
3. No repositório, vá em **Settings → Pages**.
4. Em *Build and deployment*, escolha **Deploy from a branch**, branch **main**, pasta **/docs** e clique em **Save**.
5. Em 1–2 minutos o endereço aparece no topo da página de Pages (algo como `https://seu-usuario.github.io/nome-do-repo/`).

> A pasta `docs/` já contém o aplicativo pronto (um único `index.html`). Não é preciso rodar build para publicar.
>
> Também funciona sem internet: basta abrir `docs/index.html` direto no Chrome ou Edge.

**Atenção:** em repositório privado, o GitHub Pages depende do plano da conta/organização. Mesmo em site público, **nenhum dado é exposto**, porque os dados nunca saem do navegador de cada usuário.

## 2. Primeiro uso

1. Abra o endereço. No primeiro acesso, crie o usuário **administrador**.
2. Vá em **Importação**, escolha o tipo de dado e selecione as planilhas:
   - *Acessos Vale (catracas)*;
   - *Medição Sapore*;
   - *Tabela de preços contratuais* (opcional, habilita o financeiro);
   - *Demanda prevista* (opcional, habilita previsto x realizado).
3. Confira a aba, a linha do cabeçalho e o mapeamento de colunas sugerido. Veja a pré-visualização e clique em **Confirmar importação**.
4. Em **Configurações → Restaurantes**, cadastre os restaurantes encontrados e as variações de nome (ex.: "RI Juçara", "Juçara" → JUCARA). Assim a Vale e a Sapore são comparadas pelo mesmo nome.
5. Revise as **Pendências de definição** em Configurações. São as regras de negócio que ainda estão com valor provisório.
6. Em **Usuários**, crie os demais perfis (analista, gestor, visualizador).

Modelos de cabeçalho estão em `modelos/`. As planilhas podem ter outros nomes de coluna: o mapeamento é ajustável.

## 3. Backup (importante)

Como os dados são locais, **limpar os dados de navegação apaga a base**. Use **Configurações → Baixar backup completo** com frequência e guarde o arquivo `.json` em local seguro da empresa. Ele contém dados pessoais (LGPD).

Para levar a base para outro computador, use *Restaurar backup*.

## 4. Módulos

| Módulo | O que faz |
|---|---|
| Dashboard executivo | Indicadores, evolução diária/mensal, restaurantes, top 10 centros de custo, empresas, divergências e almoço x jantar. Cada indicador tem o botão **i**, que mostra como foi calculado. |
| Importação | Excel (.xlsx/.xls) e CSV, várias abas, cabeçalho em qualquer linha, mapeamento manual, pré-visualização, bloqueio de arquivo repetido, arquivo original guardado, histórico. |
| Centros de custo | Ranking, participação, comparação entre períodos, evolução, distribuição por restaurante, detalhe por centro de custo, exportação. |
| Restaurantes e empresas | Consumo, pessoas distintas, refeições e capacidade. |
| Conciliação Vale x Sapore | Diferença absoluta e percentual, classificação, justificativas, evidências anexadas, validação e rejeição. |
| Auditoria e qualidade | 11 regras de qualidade, deduplicação configurável, registro original x padronizado, tratamento com responsável, trilha de auditoria. |
| Financeiro | Custo estimado, valor informado pela contratada, valor validado para medição e diferença em análise, sempre separados. |
| Inteligência operacional | Dia da semana, horário, picos, capacidade, previsto x realizado e tendência histórica. |
| Relatórios | Sete relatórios em Excel e PDF, com filtros, data de geração e critérios. |

## 5. Para desenvolvedores

Requisitos: Node.js 18 ou superior.

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm test         # testes automatizados (Vitest)
npm run build    # gera docs/index.html (arquivo único)
```

Estrutura:

```
src/core/        regras de negócio puras (sem interface) — testadas
src/db/          banco local (Dexie/IndexedDB), backup e reprocessamento
src/pages/       telas
src/components/  componentes de interface
tests/           testes automatizados
database/        schema.sql (PostgreSQL) para migração futura
documentacao/    regras de negócio e arquitetura
docs/            aplicativo compilado (publicado pelo GitHub Pages)
```

Mais detalhes em `documentacao/REGRAS_DE_NEGOCIO.md` e `documentacao/ARQUITETURA.md`.

## 6. Limites desta versão

- O login é **local**. Ele organiza perfis e a trilha de auditoria, mas não substitui a autenticação corporativa (SSO). Para uso multiusuário com base única, migre para a arquitetura com servidor descrita em `documentacao/ARQUITETURA.md`.
- Cada navegador tem sua própria base. Para compartilhar, use backup e restauração.
- O sistema não usa logotipos da Vale.
