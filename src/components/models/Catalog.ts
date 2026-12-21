import type { IProduct } from '../../types';

export class Catalog {
    private items: IProduct[] = [];
    private selectedId: string | null = null;

    setItems(items: IProduct[]): void {
        this.items = [...items];
        this.selectedId = null;
    }

    getItems(): IProduct[] {
        return [...this.items];
    }

    getById(id: string): IProduct | undefined {
        return this.items.find(item => item.id === id);
    }

    setSelected(product: IProduct): void {
        this.selectedId = product.id;
    }

    getSelected(): IProduct | undefined {
        return this.selectedId === null ? undefined : this.getById(this.selectedId);
    }
}
