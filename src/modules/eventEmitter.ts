export class EventEmitter<Events extends Record<string, any>> {
  private events: {
    [K in keyof Events]?: Array<(payload: Events[K]) => void>;
  } = {};

  on<K extends keyof Events>(
    eventName: K,
    callback: (payload: Events[K]) => void
  ): void {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName]!.push(callback);
  }

  emit<K extends keyof Events>(eventName: K, payload: Events[K]): void {
    const listeners = this.events[eventName];
    if (!listeners) return;

    for (const listener of listeners) {
      listener(payload);
    }
  }

  off<K extends keyof Events>(eventName: K): void {
    let listener = this.events[eventName];

    if (!listener) return;

    listener = listener.filter((listener) => listener);
  }
}
