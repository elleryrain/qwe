export class SetStack<T> {
  private set: Set<T> = new Set();

  push(item: T): void {
    this.set.add(item);
  }

  pop(): T | undefined {
    const items = Array.from(this.set);
    if (items.length === 0) return undefined;
    const last = items[items.length - 1];
    this.set.delete(last);
    return last;
  }

  peek(): T | undefined {
    const items = Array.from(this.set);
    return items.length > 0 ? items[items.length - 1] : undefined;
  }

  get size(): number {
    return this.set.size;
  }

  isEmpty(): boolean {
    return this.set.size === 0;
  }
}

