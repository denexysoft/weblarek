import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import type { IOrderResult } from '../../types';
import { formatPrice } from '../../utils/formatPrice';

export class Success extends Component<Pick<IOrderResult, 'total'>> {
    private readonly description: HTMLElement;
    private readonly button: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.description = ensureElement('.order-success__description', container);
        this.button = ensureElement<HTMLButtonElement>('.order-success__close', container);
        this.button.addEventListener('click', () => events.emit('success:close'));
    }

    set total(value: number) {
        this.description.textContent = `Списано ${formatPrice(value)}`;
    }
}
