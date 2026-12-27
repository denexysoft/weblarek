import type { IEvents } from '../base/Events';
import type { IBuyer, TBuyerErrors } from '../../types';

const emptyBuyer: IBuyer = {
    payment: null,
    address: '',
    email: '',
    phone: '',
};

export class Buyer {
    constructor(private readonly events: IEvents) {}

    private data: IBuyer = { ...emptyBuyer };

    setData(fields: Partial<IBuyer>): void {
        const { payment, address, email, phone } = fields;

        if (payment !== undefined) this.data.payment = payment;
        if (address !== undefined) this.data.address = address;
        if (email !== undefined) this.data.email = email;
        if (phone !== undefined) this.data.phone = phone;
        this.events.emit('buyer:changed');
    }

    getData(): IBuyer {
        return { ...this.data };
    }

    clear(): void {
        this.data = { ...emptyBuyer };
        this.events.emit('buyer:changed');
    }

    validate(): TBuyerErrors {
        const errors: TBuyerErrors = {};
        const { payment, address, email, phone } = this.data;

        if (!payment) errors.payment = 'Выберите способ оплаты';
        if (!address.trim()) errors.address = 'Укажите адрес доставки';
        if (!email.trim()) errors.email = 'Укажите электронную почту';
        if (!phone.trim()) errors.phone = 'Укажите телефон';

        return errors;
    }
}
