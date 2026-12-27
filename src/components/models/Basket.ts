import type { IEvents } from '../base/Events';
import type { IProduct } from '../../types';

export class Basket {
    constructor(private readonly events: IEvents) {}

    private items: IProduct[] = [];

    getItems(): IProduct[] {
        return [...this.items];
    }

    has(id: string): boolean {
        return this.items.some(item => item.id === id);
    }

    add(product: IProduct): void {
        if (!this.has(product.id)) {
            this.items.push(product);
            this.events.emit('basket:changed');
        }
    }

    remove(id: string): void {
        if (!this.has(id)) return;
        this.items = this.items.filter(item => item.id !== id);
        this.events.emit('basket:changed');
    }

    clear(): void {
        this.items = [];
        this.events.emit('basket:changed');
    }

    getTotal(): number {
        return this.items.reduce((sum, item) => sum + (item.price ?? 0), 0);
    }

    getCount(): number {
        return this.items.length;
    }
}
