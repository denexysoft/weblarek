import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import type { IHeader } from '../../types';

export class Header extends Component<IHeader> {
    private readonly button: HTMLButtonElement;
    private readonly counter: HTMLElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.button = ensureElement<HTMLButtonElement>('.header__basket', container);
        this.counter = ensureElement('.header__basket-counter', container);
        this.button.addEventListener('click', () => events.emit('basket:open'));
    }

    set count(value: number) {
        this.counter.textContent = String(value);
    }
}
