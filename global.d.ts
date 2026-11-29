declare global {
  interface Window {
    supportAI: SupportAI;
  }
}

export interface SupportAI {
  enableAutoReply: () => void;
}
