import type { IEvents } from '../../base/Events';
import type { TContactsForm } from '../../../types';
import { Form } from './Form';

export class ContactsForm extends Form<TContactsForm> {
    private readonly emailInput: HTMLInputElement;
    private readonly phoneInput: HTMLInputElement;

    constructor(container: HTMLFormElement, events: IEvents) {
        super(container, events, 'contacts:submit');
        this.emailInput = this.bindInput('email', events);
        this.phoneInput = this.bindInput('phone', events);
    }

    set email(value: string) {
        this.emailInput.value = value;
    }

    set phone(value: string) {
        this.phoneInput.value = value;
    }
}
