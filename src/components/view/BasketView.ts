import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import type { IBasketView } from '../../types';
import { formatPrice } from '../../utils/formatPrice';

export class BasketView extends Component<IBasketView> {
    private readonly list: HTMLUListElement;
    private readonly price: HTMLElement;
    private readonly button: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.list = ensureElement<HTMLUListElement>('.basket__list', container);
        this.price = ensureElement('.basket__price', container);
        this.button = ensureElement<HTMLButtonElement>('.basket__button', container);
        this.button.disabled = true;
        this.button.addEventListener('click', () => events.emit('order:open'));
    }

    set items(nodes: HTMLElement[]) {
        this.list.replaceChildren(...nodes);
    }

    set total(value: number) {
        this.price.textContent = formatPrice(value);
    }

    set disabled(value: boolean) {
        this.button.disabled = value;
    }
}
