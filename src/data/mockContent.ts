import { ScamAlertData, ScamCardItem, TrailNodeItem, TutorialStep } from '../types/app';

export const WHATSAPP_TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'wa-1',
    number: 1,
    title: 'Encontre e abra a conversa',
    instruction: 'Toque no nome da sua família ou amigo na lista para abrir a conversa.',
    speechText:
      'Passo 1 de 6. Encontre e abra a conversa. Toque no nome da sua família ou amigo na lista para abrir a conversa.',
    hint: 'Toque na área amarela onde está escrito "Toque aqui".',
    mockVariant: 'whatsapp-home',
    targetLabel: 'Ana (Filha) — Toque aqui',
  },
  {
    id: 'wa-2',
    number: 2,
    title: 'Ouça um áudio com calma',
    instruction: 'Quando receber um áudio, toque no triângulo de "Ouvir" para escutar a mensagem.',
    speechText:
      'Passo 2 de 6. Ouça um áudio com calma. Quando receber um áudio, toque no botão de ouvir para escutar a mensagem.',
    hint: 'Você pode ouvir quantas vezes precisar, sem pressa.',
    mockVariant: 'whatsapp-audio',
    targetLabel: 'Ouvir áudio (0:14) — Toque aqui',
  },
  {
    id: 'wa-3',
    number: 3,
    title: 'Escreva sua mensagem',
    instruction: 'Toque no campo branco onde está escrito "Digite sua mensagem" para o teclado aparecer.',
    speechText:
      'Passo 3 de 6. Escreva sua mensagem. Toque no campo branco onde está escrito Toque aqui para escrever.',
    hint: 'Se errar alguma letra, você pode apagar sem problemas.',
    mockVariant: 'whatsapp-chat',
    targetLabel: 'Toque aqui para escrever',
  },
  {
    id: 'wa-4',
    number: 4,
    title: 'Envie a mensagem escrita',
    instruction: 'Depois de escrever, toque no botão verde com a seta para enviar sua mensagem.',
    speechText:
      'Passo 4 de 6. Envie a mensagem escrita. Depois de escrever, toque no botão verde com a seta para enviar.',
    hint: 'A mensagem só sai depois que você toca no botão de enviar.',
    mockVariant: 'whatsapp-send',
    targetLabel: 'Enviar mensagem',
  },
  {
    id: 'wa-5',
    number: 5,
    title: 'Mande uma foto da galeria',
    instruction: 'Quer mostrar uma foto? Toque no ícone de clipe ou câmera ao lado de onde você escreve.',
    speechText:
      'Passo 5 de 6. Mande uma foto da galeria. Toque no ícone da câmera ao lado de onde você escreve para escolher uma foto.',
    hint: 'Você sempre vê a foto antes de confirmar o envio.',
    mockVariant: 'whatsapp-photo',
    targetLabel: 'Escolher foto — Toque aqui',
  },
  {
    id: 'wa-6',
    number: 6,
    title: 'Confira se é mesmo quem você conhece',
    instruction: 'Antes de responder alguém pedindo dinheiro ou favor urgente, confira a foto e o número no topo.',
    speechText:
      'Passo 6 de 6. Confira se é mesmo quem você conhece. Antes de responder alguém pedindo dinheiro, confira o nome e o número no topo da tela.',
    hint: 'Se tiver dúvida, não tenha pressa: ligue para a pessoa.',
    mockVariant: 'whatsapp-safety',
    targetLabel: 'Conferir número — Toque aqui',
  },
];

export const WHATSAPP_SCAM_ALERT: ScamAlertData = {
  title: 'Cuidado com golpes no WhatsApp',
  bullets: [
    'Nunca faça Pix porque alguém mandou mensagem com pressa dizendo que trocou de número.',
    'Confirme por ligação de voz usando o número antigo que você já conhece.',
  ],
  confirmButtonText: 'Entendi',
  confirmedMessage: 'Entendido. Agora você pode concluir.',
};

export const TRAIL_NODES: TrailNodeItem[] = [
  {
    id: 'node-whatsapp',
    title: 'Usar o WhatsApp passo a passo',
    subtitle: 'Conversas, áudios, mensagens e fotos',
    isFunctional: true,
    defaultStatus: 'current',
  },
  {
    id: 'node-pix',
    title: 'Receber e conferir um Pix',
    subtitle: 'Disponível na próxima etapa',
    isFunctional: false,
    defaultStatus: 'locked',
  },
  {
    id: 'node-inss',
    title: 'Entrar no Meu INSS',
    subtitle: 'Disponível na próxima etapa',
    isFunctional: false,
    defaultStatus: 'locked',
  },
];

export const SCAM_CARDS: ScamCardItem[] = [
  {
    id: 'scam-pix',
    title: 'Golpe do Pix',
    exampleQuote: '"Faça este Pix agora para liberar sua conta."',
    steps: '1. Pare • 2. Confirme • 3. Bloqueie',
    icon: 'pix',
  },
  {
    id: 'scam-whatsapp',
    title: 'Falso parente no WhatsApp',
    exampleQuote: '"Mãe, troquei de número. Preciso de dinheiro."',
    steps: '1. Pare • 2. Confirme • 3. Bloqueie',
    icon: 'whatsapp',
  },
  {
    id: 'scam-inss',
    title: 'Ligação falsa do INSS',
    exampleQuote: '"Diga sua senha para não perder o benefício."',
    steps: '1. Pare • 2. Confirme • 3. Bloqueie',
    icon: 'inss',
  },
];
