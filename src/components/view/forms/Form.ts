import { Component } from '../../base/Component';
import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';
import type { IBuyer, IFormState, TInputField, TSubmitEvent } from '../../../types';

export abstract class Form<T extends IFormState> extends Component<T> {
    private readonly submitButton: HTMLButtonElement;
    private readonly errorElement: HTMLElement;

    protected constructor(container: HTMLFormElement, events: IEvents, submitEvent: TSubmitEvent) {
        super(container);
        this.submitButton = ensureElement<HTMLButtonElement>('[type="submit"]', container);
        this.errorElement = ensureElement('.form__errors', container);
        container.addEventListener('submit', event => {
            event.preventDefault();
            events.emit(submitEvent);
        });
    }

    protected bindInput(field: TInputField, events: IEvents): HTMLInputElement {
        const input = ensureElement<HTMLInputElement>(`[name="${field}"]`, this.container);
        input.addEventListener('input', () => {
            events.emit<Partial<IBuyer>>('form:change', { [field]: input.value });
        });
        return input;
    }

    set disabled(value: boolean) {
        this.submitButton.disabled = value;
    }

    set errors(value: string) {
        this.errorElement.textContent = value;
    }
}
