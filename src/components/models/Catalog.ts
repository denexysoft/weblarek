import type { IEvents } from '../base/Events';
import type { IProduct } from '../../types';

export class Catalog {
    constructor(private readonly events: IEvents) {}

    private items: IProduct[] = [];
    private selected: IProduct | null = null;
    private loadFailed = false;

    setItems(items: IProduct[]): void {
        this.items = [...items];
        this.selected = null;
        this.loadFailed = false;
        this.events.emit('catalog:changed');
    }

    setLoadError(): void {
        this.loadFailed = true;
        this.events.emit('catalog:changed');
    }

    hasLoadError(): boolean {
        return this.loadFailed;
    }

    getItems(): IProduct[] {
        return [...this.items];
    }

    getById(id: string): IProduct | undefined {
        return this.items.find(item => item.id === id);
    }

    setSelected(product: IProduct): void {
        this.selected = this.getById(product.id) ?? null;
        this.events.emit('product:changed');
    }

    getSelected(): IProduct | null {
        return this.selected;
    }
}
