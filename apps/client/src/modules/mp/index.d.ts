declare global {
  interface Mp {
    onRpc: () => void;
    emitRpc: () => void;
  }
  const mpClient: Mp;
}
