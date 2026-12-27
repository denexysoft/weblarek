import type { IEvents } from '../../base/Events';
import type { TCatalogCard, TProductId } from '../../../types';
import { CardWithImage } from './CardWithImage';

export class CardCatalog extends CardWithImage<TCatalogCard> {
    constructor(container: HTMLElement, events: IEvents, id: string) {
        super(container);
        container.addEventListener('click', () => events.emit<TProductId>('card:select', { id }));
    }
}
