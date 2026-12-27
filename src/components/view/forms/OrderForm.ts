import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';
import type { IBuyer, TOrderForm, TPayment } from '../../../types';
import { Form } from './Form';

export class OrderForm extends Form<TOrderForm> {
    private readonly card: HTMLButtonElement;
    private readonly cash: HTMLButtonElement;
    private readonly addressInput: HTMLInputElement;

    constructor(container: HTMLFormElement, events: IEvents) {
        super(container, events, 'order:submit');
        this.addressInput = this.bindInput('address', events);
        this.card = ensureElement<HTMLButtonElement>('[name="card"]', container);
        this.cash = ensureElement<HTMLButtonElement>('[name="cash"]', container);
        const choose = (payment: TPayment) => events.emit<Partial<IBuyer>>('form:change', { payment });
        this.card.addEventListener('click', () => choose('card'));
        this.cash.addEventListener('click', () => choose('cash'));
    }

    set payment(value: TPayment | null) {
        for (const button of [this.card, this.cash]) {
            const active = button.name === value;
            button.classList.toggle('button_alt-active', active);
        }
    }

    set address(value: string) {
        this.addressInput.value = value;
    }
}
