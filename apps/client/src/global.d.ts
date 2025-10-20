declare global {
  interface Mp {
    onRpc: (rpcName: string, ...args: any[]) => void;
    emitRpc: (rpcName: string, ...args: any[]) => void;
  }
  const mpClient: Mp;
}

export {};
