import { ScamAlertData, ScamCardItem, TrailNodeItem, TutorialStep } from '../types/app';

export const WHATSAPP_TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'wa-1',
    number: 1,
    title: 'Abra a conversa',
    instruction: 'Toque na caixa amarela com o nome da sua família para abrir a conversa.',
    speechText:
      'Passo 1 de 6. Abra a conversa. Toque na caixa amarela com o nome da sua família para abrir a conversa.',
    hint: 'Toque na área amarela onde está escrito "Toque aqui para abrir".',
    mockVariant: 'whatsapp-home',
    targetLabel: 'Toque aqui para abrir',
  },
  {
    id: 'wa-2',
    number: 2,
    title: 'Ouça um áudio com calma',
    instruction: 'Toque no botão amarelo de Play dentro da conversa para escutar o áudio.',
    speechText:
      'Passo 2 de 6. Ouça um áudio com calma. Toque no botão amarelo dentro da conversa para escutar o áudio.',
    hint: 'Você pode ouvir quantas vezes precisar, sem pressa.',
    mockVariant: 'whatsapp-audio',
    targetLabel: 'Toque aqui para ouvir (0:14)',
  },
  {
    id: 'wa-3',
    number: 3,
    title: 'Escreva sua mensagem',
    instruction: 'Toque na caixa amarela embaixo onde está escrito "Toque aqui para escrever".',
    speechText:
      'Passo 3 de 6. Escreva sua mensagem. Toque na caixa amarela embaixo onde está escrito Toque aqui para escrever.',
    hint: 'Se errar alguma letra, você pode apagar sem problemas.',
    mockVariant: 'whatsapp-chat',
    targetLabel: 'Toque aqui para escrever',
  },
  {
    id: 'wa-4',
    number: 4,
    title: 'Envie a mensagem escrita',
    instruction: 'Agora toque no botão redondo verde com a seta (destacado em amarelo) para enviar.',
    speechText:
      'Passo 4 de 6. Envie a mensagem escrita. Toque no botão redondo verde destacado em amarelo para enviar.',
    hint: 'A mensagem só sai depois que você toca no botão de enviar.',
    mockVariant: 'whatsapp-send',
    targetLabel: 'Enviar mensagem',
  },
  {
    id: 'wa-5',
    number: 5,
    title: 'Mande uma foto da galeria',
    instruction: 'Toque no botão amarelo com clipe e câmera para escolher uma foto.',
    speechText:
      'Passo 5 de 6. Mande uma foto da galeria. Toque no botão amarelo com clipe e câmera para escolher uma foto.',
    hint: 'Você sempre vê a foto antes de confirmar o envio.',
    mockVariant: 'whatsapp-photo',
    targetLabel: 'Escolher foto — Toque aqui',
  },
  {
    id: 'wa-6',
    number: 6,
    title: 'Confira se é mesmo quem você conhece',
    instruction: 'Alguém pediu dinheiro? Toque na faixa amarela no topo para conferir o número.',
    speechText:
      'Passo 6 de 6. Confira se é mesmo quem você conhece. Alguém pediu dinheiro? Toque na faixa amarela no topo para conferir o número.',
    hint: 'Se o número não estiver salvo na sua agenda, desconfie e ligue antes.',
    mockVariant: 'whatsapp-safety',
    targetLabel: 'Toque aqui para conferir',
  },
];

export const WHATSAPP_SCAM_ALERT: ScamAlertData = {
  title: 'Cuidado com golpes no WhatsApp',
  bullets: [
    'Nunca faça Pix porque alguém mandou mensagem com pressa dizendo que trocou de número.',
    'Confirme por ligação de voz usando o número antigo que você já conhece.',
  ],
  confirmButtonText: 'Entendi',
  confirmedMessage: 'Entendido! Agora você pode concluir.',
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
