# AGENTS.md — Farol Digital (MVP Mobile Android)

Este arquivo define a fonte única de verdade arquitetural, visual e de regras de negócio para o desenvolvimento do **Farol Digital**. Ele é carregado automaticamente pelo Antigravity em todas as sessões deste repositório.

Documentação complementar no Obsidian:
- Contexto e Arquitetura: `/Users/tiagobastos/Documents/tiago-mac/Projetos/Farol-Digital/Farol-Digital-Contexto.md`
- Task Atual: `/Users/tiagobastos/Documents/tiago-mac/Projetos/Farol-Digital/Task-01-MVP-Android-AT2-N2.md`
- Protótipo Figma (`fileKey: VaGARjyZDWwQkY1uOLQ0AU`): `https://www.figma.com/design/VaGARjyZDWwQkY1uOLQ0AU/Farol-digital?node-id=0-1`

---

## 1. Visão e Fronteira do Sistema
O **Farol Digital** é um aplicativo móvel educativo para idosos (60+) aprenderem, no próprio ritmo e sem medo, a usar serviços digitais essenciais (**Pix**, **WhatsApp** e **Meu INSS**), com foco em acessibilidade e prevenção contra golpes.
- **Fronteira (`DOC-01` / `DOC-02`):** O app **não** movimenta dinheiro nem se integra às APIs reais de bancos, WhatsApp ou INSS.
- **Plataforma Alvo:** Android via **Expo Go** (Expo + React Native + TypeScript — usar exclusivamente bibliotecas compatíveis com Expo Go, sem exigir custom dev client).
- **Princípio Central de UX:** O usuário é um idoso que muitas vezes **nunca usou um aplicativo** ou tem medo de errar. Cada tela deve ter linguagem simples (zero jargões), um objetivo claro por tela, botões grandes, feedback gentil e leitura em voz alta acessível.
- **Arquitetura do MVP:** **100% Local-First** no dispositivo (persistência via `AsyncStorage`, hash do PIN via `expo-crypto`, leitura de voz via `expo-speech`). Sem dependência de backend externo ou LLM para garantir resposta < 2s (`RNF-001`) e zero falhas na apresentação presencial e no vídeo de 30s.

---

## 2. Escopo Fechado do MVP

### Funcionalidades Obrigatórias (In-Scope)
1. **`TELA-08` (Frame `01 — Boas-vindas`):** Logo oficial, proposta de valor, aviso de que o app não movimenta dinheiro, botões `Criar minha conta` e `Já tenho conta`.
2. **`TELA-01` (Frames `02.1` a `02.4` — Cadastro em 3 Passos):**
   - Passo 1 (`02.1`): Nome e Idade aproximada. Validação gentil (`02.1 — Erro gentil`): idade deve estar entre 60 e 120 anos, preservando os dados já preenchidos (`EX-01`).
   - Passo 2 (`02.2`): Pessoa de confiança única (`RN-001`) com Nome e Telefone.
   - Passo 3 (`02.3`): Teclado numérico grande (1-9, Apagar, 0, Confirmar) para criar senha de 4 números + checkbox obrigatório de consentimento LGPD.
   - Confirmação (`02.4`): Tela *"Tudo pronto, [Nome]!"* levando ao Início.
3. **`TELA-09` (Frame `03 — Login`):** Entrada com Nome ou Telefone + PIN de 4 números e recuperação local simples.
4. **`TELA-03` (Frames `04 — Início` e `05 — Trilha`):**
   - Início: Saudação *"Olá, [Nome]!"*, lista com os 3 cards visuais (`Trilhas de Aplicativos`, `Autocuidados`, `Prevenção contra Golpes`) e card inferior *"Continue de onde parou"*.
   - **Regra de escopo MVP:** Apenas **uma trilha é funcional** (`Trilhas de Aplicativos`), com o tutorial completo e didático de **WhatsApp Básico** (abrir conversa, ler/ouvir áudio, mandar mensagem e identificar risco); os demais nós (`Receber um Pix`, `Entrar no Meu INSS`) ficam visuais como próximos passos. O card `Autocuidados` fica apenas visual, e o card `Prevenção contra Golpes` abre diretamente a `TELA-10` para facilitar o acesso do idoso. Na trilha funcional, exibir progresso e nós com estados (`Concluído` `#2E8B57`, `Você está aqui` `#1F6FD1`, `Bloqueado por enquanto` cinza).
5. **`TELA-02` (Frames `06.1` a `06.4` — Executor de Tutorial, Alerta de Golpe e Autoavaliação):**
   - Etapa (`06.1`): Progresso da etapa, título grande, simulação visual interativa do app ensinado com área destacada em amarelo (*"Toque aqui"*), botões `Voltar` e `Avançar`, botão amarelo `Ouvir` (`expo-speech` em `pt-BR`) e botão `Sair e continuar depois` (salva a etapa atual — `FA-01`).
   - Alerta de Golpe Obrigatório (`06.2` e `06.3` — Regra `RN-002`): Antes de concluir a última etapa, exibe o alerta de golpe contextual em vermelho (`#C62828`). O botão `Concluir tutorial` fica **desabilitado** até o usuário tocar em `Entendi` (`06.2` -> `06.3`).
   - Conclusão e Autoavaliação (`06.4` — `RF-010`): Pergunta *"Precisou de ajuda de alguém?"* (`Sim` / `Não`) e *"Como está sua confiança?"* (1 a 5), atualizando o progresso da trilha.
6. **`TELA-10` (Frame `07 — Prevenção contra Golpes`):** Cartões educativos de golpes (`Golpe do Pix`, `Falso parente no WhatsApp`, `Ligação falsa do INSS`) com o passo a passo `1. Pare • 2. Confirme • 3. Bloqueie`.
7. **`TELA-05` (Frames `09.1 — Chamar contato` e `09.2 — Pedido enviado`) [Simplificado — Apenas Visual]:**
   - Exibe o card da pessoa de confiança cadastrada, campo opcional *"Sobre qual dúvida?"*, aviso *"Não é um serviço de emergência"* e botão `Enviar pedido de ajuda`.
   - Ao enviar, exibe a tela visual `09.2 — Pedido enviado!` (sem disparo real de WhatsApp/SMS).
8. **`TELA-06` (Frames `10 — Ajustes` e `11.1` a `11.3 — Acessibilidade`):**
   - Switches grandes funcionais em todo o app: `Letra maior`, `Alto contraste` e `Ler textos em voz alta`.
   - Card de pré-visualização ao vivo (*"Assim ficará o seu texto."*).
   - Ações de conta: `Editar contato de confiança`, `Trocar senha`, `Apagar meus dados (LGPD)` e `Sair`.
9. **Barra Inferior e Botão Flutuante de Ajuda:**
   - Barra inferior persistente nas telas logadas com 4 abas: `Início`, `Trilhas`, `Contato`, `Ajustes`.
   - Botão flutuante amarelo `Ajuda` (`#FFC83D`) visível nas telas principais, levando diretamente para `TELA-05`.

### Funcionalidades Fora do Escopo (Out-of-Scope)
- **Chatbot (`TELA-04` / `RF-004`):** Removido do MVP.
- **Painel Web Administrativo (`TELA-07` / `RF-009`):** Fora do escopo mobile.
- **Backend / Banco Remoto e Integração WhatsApp/SMS real:** Fora do MVP (Local-First + `TELA-05` apenas visual).

---

## 3. Design System e Acessibilidade (`00 — Design System`)

- **Tipografia:** `Atkinson Hyperlegible` (`AtkinsonHyperlegible_400Regular` e `AtkinsonHyperlegible_700Bold`).
  - Escala Padrão: Título `32px` (Bold), Subtítulo `24-30px` (Bold), Corpo `20px` (Regular), Botão `22px` (Bold), Rótulos/Navegação `18px`.
  - Modo `Letra maior` (`largeText = true`): Multiplica tamanhos de fonte e espaçamentos de forma proporcional e confortável (inspirado nos frames `11.1` a `11.3`), mantendo quebras de linha legíveis.
- **Paleta Padrão (`highContrast = false`):**
  - Background: `#F7F9FC`
  - Surface / Card: `#FFFFFF` | Card Destaque Azul: `#EAF2FC` (borda `#B7D0EF`)
  - Border padrão: `#CCD7E3`
  - Text Primary: `#0B2A4A` | Text Secondary: `#4D6478`
  - Primary Action: `#1F6FD1` (Active/Nav: `#1456A0`)
  - Help / Warning Accent: `#FFC83D` (borda `#D9A31E`, card suave `#FFF7DC`)
  - Success / Concluído: `#2E8B57` (card suave `#E8F5EE`, borda `#9FD3B6`)
  - Danger / Golpes: `#C62828` (card suave `#FDECEC`, borda `#E69A9A`)
- **Paleta Alto Contraste (`highContrast = true`, Frames `11.1` a `11.3`):**
  - Background & Surface: `#000000`
  - Border: `#FFC83D` (2px) para elementos interativos/destaque e `#FFFFFF` (2px) para containers secundários
  - Text Primary: `#FFFFFF` | Text Accent: `#FFC83D`
  - Primary Button / Help Button: Fundo `#FFC83D` com texto `#000000` (Bold)
  - Secondary Button: Fundo `#000000`, borda `#FFC83D` (2px), texto `#FFFFFF` ou `#FFC83D`
- **Alvos de Toque (Touch Targets):** Altura mínima de `60px` a `64px` para botões e inputs (`borderRadius: 16`), cartões com `borderRadius: 24`.

---

## 4. Diretrizes de Código e Arquitetura
- **Separação de Responsabilidades:**
  - `src/theme/`: Tokens de cores (padrão e alto contraste), tipografia escalável e espaçamento.
  - `src/context/`: `AppContext` (estado do idoso, contato de confiança, progresso na trilha funcional e preferências de acessibilidade persistidos no `AsyncStorage`).
  - `src/data/`: Dados estruturados da trilha funcional, etapas do tutorial, alertas de golpe e lista educativa da `TELA-10`.
  - `src/services/`: `speechService` (`expo-speech` em `pt-BR`) e `cryptoService` (hash do PIN de 4 dígitos).
  - `src/components/`: Componentes reutilizáveis fiéis ao Figma (`BigButton`, `ProgressBar`, `TextField`, `TrailCard`, `TrailNode`, `AlertBanner`, `BottomNav`, `FloatingHelpButton`, `PinKeypad`).
  - `src/screens/`: Telas modulares mapeadas 1:1 com os frames do Figma.
