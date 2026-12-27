import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';
import type { IPreviewCard } from '../../../types';
import { Card } from './Card';

export class CardPreview extends Card<IPreviewCard> {
    private readonly text: HTMLElement;
    private readonly button: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.text = ensureElement('.card__text', container);
        this.button = ensureElement<HTMLButtonElement>('.card__button', container);
        this.button.addEventListener('click', () => events.emit('product:toggle'));
    }

    set description(value: string) {
        this.text.textContent = value;
    }

    set action(value: string) {
        this.button.textContent = value;
    }

    set disabled(value: boolean) {
        this.button.disabled = value;
    }
}
