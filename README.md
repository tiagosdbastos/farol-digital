# Farol Digital (MVP Mobile Android)

Aplicativo móvel educativo desenvolvido para ajudar pessoas idosas (**60+**) a aprenderem, no próprio ritmo e sem medo, a usar serviços digitais essenciais do dia a dia — começando pelo **WhatsApp Básico** — com foco em acessibilidade e prevenção contra golpes digitais.

> **Aviso de fronteira:** O Farol Digital é um ambiente de ensino guiado. Ele **não movimenta dinheiro** nem se integra às APIs reais de bancos, WhatsApp ou Meu INSS.

---

## Funcionalidades do MVP

- **Boas-vindas e Autenticação Local (`TELA-08`, `TELA-01`, `TELA-09`):**
  - Cadastro simplificado em 3 passos com barra de progresso.
  - Validação gentil de idade (60 a 120 anos) preservando os dados já digitados.
  - Vínculo de uma **pessoa de confiança** única (`RN-001`).
  - Criação de senha numérica de 4 dígitos armazenada com hash SHA-256 (`expo-crypto`) e consentimento LGPD.
- **Início e Trilha de Aplicativos (`TELA-03`):**
  - Saudação personalizada, retomada rápida (*"Continue de onde parou"*) e acompanhamento de progresso.
  - Trilha funcional de **WhatsApp Básico** (os demais módulos permanecem visuais nesta versão de MVP).
- **Tutorial Passo a Passo + Alerta de Golpe + Autoavaliação (`TELA-02`):**
  - 6 etapas práticas e visuais de WhatsApp (abrir conversa, ouvir áudio, escrever e enviar mensagem, mandar foto e conferir contato), com destaque interativo (*"Toque aqui"*).
  - Leitura em voz alta em `pt-BR` via `expo-speech`.
  - **Regra de negócio `RN-002`:** Alerta de golpe contextual obrigatório antes de liberar a conclusão do tutorial.
  - Autoavaliação final (*"Precisou de ajuda de alguém?"* e confiança de 1 a 5).
- **Prevenção contra Golpes (`TELA-10`):**
  - Guia rápido com exemplos de **Golpe do Pix**, **Falso parente no WhatsApp** e **Ligação falsa do INSS** seguindo a regra `1. Pare • 2. Confirme • 3. Bloqueie`.
- **Chamar Pessoa de Confiança (`TELA-05`):**
  - Acesso rápido pelo botão flutuante amarelo **Ajuda** ou pela aba **Contato** (fluxo visual de confirmação neste MVP).
- **Acessibilidade Global (`TELA-06`):**
  - **Letra maior** (escala tipográfica ampliada em todo o app).
  - **Alto contraste** (fundo `#000000`, bordas e ações em `#FFC83D` e textos `#FFFFFF`).
  - **Ler textos em voz alta** (`expo-speech`), além de edição do contato, troca de senha e exclusão total dos dados (LGPD).

---

## Stack e Arquitetura

- **Framework:** Expo (`~58.0.26`) + React Native (`0.88.1`) + TypeScript (`~6.0.3`)
- **Plataforma Alvo:** Android via **Expo Go** (100% Local-First, sem dependência de backend remoto)
- **Persistência e Segurança:** `@react-native-async-storage/async-storage` + `expo-crypto`
- **Acessibilidade e Tipografia:** `Atkinson Hyperlegible` (`@expo-google-fonts/atkinson-hyperlegible`) + `expo-speech` + `lucide-react-native`

```text
src/
├── components/   # BigButton, ProgressBar, TextField, PinKeypad, BottomNav, FloatingHelpButton
├── context/      # AppContext (estado global, persistência local e tema acessível)
├── data/         # Etapas do tutorial de WhatsApp, alerta de golpe e cartões da TELA-10
├── screens/      # Telas mapeadas 1:1 com o protótipo do Figma
├── services/     # cryptoService (SHA-256) e speechService (TTS pt-BR)
├── theme/        # Tokens de cores (Padrão e Alto Contraste) e tipografia escalável
└── types/        # Contratos TypeScript do domínio
```

---

## Como rodar no Android (Expo Go)

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npx expo start
   ```
3. Abra o aplicativo **Expo Go** no seu Android e escaneie o QR Code exibido no terminal.

---

## Verificações

```bash
npx tsc --noEmit
npx expo export --platform android
```
