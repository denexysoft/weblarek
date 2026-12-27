import { Component } from '../../base/Component';
import { ensureElement } from '../../../utils/utils';
import type { TCard } from '../../../types';
import { categoryMap, CDN_URL } from '../../../utils/constants';
import { formatPrice } from '../../../utils/formatPrice';

export abstract class Card<T extends TCard> extends Component<T> {
    private readonly titleElement: HTMLElement;
    private readonly priceElement: HTMLElement;
    private readonly imageElement: HTMLImageElement | null;
    private readonly categoryElement: HTMLElement | null;

    protected constructor(container: HTMLElement) {
        super(container);
        this.titleElement = ensureElement('.card__title', container);
        this.priceElement = ensureElement('.card__price', container);
        this.imageElement = container.querySelector('.card__image');
        this.categoryElement = container.querySelector('.card__category');
    }

    set title(value: string) {
        this.titleElement.textContent = value;
        if (this.imageElement) this.imageElement.alt = value;
    }

    set price(value: number | null) {
        this.priceElement.textContent = formatPrice(value);
    }

    set image(path: string) {
        if (this.imageElement) this.setImage(this.imageElement, CDN_URL + path);
    }

    set category(value: string) {
        if (!this.categoryElement) return;
        this.categoryElement.textContent = value;
        this.categoryElement.classList.remove(...Object.values(categoryMap));
        const modifier = Object.entries(categoryMap).find(([name]) => name === value)?.[1];
        this.categoryElement.classList.add(modifier ?? categoryMap['другое']);
    }
}
