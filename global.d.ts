declare global {
  export interface Window {
    supportAI: SupportAI;
  }
}

export interface SupportAI {
  enableAutoReply: () => void;
}
