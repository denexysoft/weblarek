import { Component } from '../base/Component';
import type { IGallery } from '../../types';

export class Gallery extends Component<IGallery> {
    constructor(container: HTMLElement) {
        super(container);
    }

    set items(nodes: HTMLElement[]) {
        this.container.replaceChildren(...nodes);
    }

    set message(value: string) {
        this.container.textContent = value;
    }
}
