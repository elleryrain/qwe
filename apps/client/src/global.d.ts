declare global {
  interface Mp {
    onRpc: (rpcName: string, ...args: any[]) => void;
    emitRpc: (rpcName: string, ...args: any[]) => Promise<void>;
  }
  const mpClient: Mp;
}

export {};
