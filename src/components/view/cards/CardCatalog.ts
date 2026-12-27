import type { IEvents } from '../../base/Events';
import type { TCatalogCard, TProductId } from '../../../types';
import { Card } from './Card';

export class CardCatalog extends Card<TCatalogCard> {
    constructor(container: HTMLElement, events: IEvents, id: string) {
        super(container);
        container.addEventListener('click', () => events.emit<TProductId>('card:select', { id }));
    }
}
