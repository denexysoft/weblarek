import type { IEvents } from '../base/Events';
import type { TOrderState } from '../../types';

export class Order {
    private state: TOrderState = { status: 'idle' };

    constructor(private readonly events: IEvents) {}

    getState(): TOrderState {
        return { ...this.state };
    }

    setState(state: TOrderState): void {
        this.state = { ...state };
        this.events.emit('order:changed');
    }

    isSubmitting(): boolean {
        return this.state.status === 'submitting';
    }
}
