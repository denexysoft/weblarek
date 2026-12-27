import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';
import type { TBasketCard, TProductId } from '../../../types';
import { Card } from './Card';

export class CardBasket extends Card<TBasketCard> {
    private readonly position: HTMLElement;
    private readonly button: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents, id: string) {
        super(container);
        this.position = ensureElement('.basket__item-index', container);
        this.button = ensureElement<HTMLButtonElement>('.basket__item-delete', container);
        this.button.addEventListener('click', () => events.emit<TProductId>('basket:remove', { id }));
    }

    set index(value: number) {
        this.position.textContent = String(value);
    }
}
