import type { TCatalogCard } from '../../../types';
import { categoryMap, CDN_URL } from '../../../utils/constants';
import { ensureElement } from '../../../utils/utils';
import { Card } from './Card';

export abstract class CardWithImage<T extends TCatalogCard> extends Card<T> {
    private readonly imageElement: HTMLImageElement;
    private readonly categoryElement: HTMLElement;

    protected constructor(container: HTMLElement) {
        super(container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', container);
        this.categoryElement = ensureElement('.card__category', container);
    }

    override set title(value: string) {
        super.title = value;
        this.imageElement.alt = value;
    }

    set image(path: string) {
        this.setImage(this.imageElement, CDN_URL + path);
    }

    set category(value: string) {
        this.categoryElement.textContent = value;
        this.categoryElement.classList.remove(...Object.values(categoryMap));
        const modifier = Object.entries(categoryMap).find(([name]) => name === value)?.[1];
        this.categoryElement.classList.add(modifier ?? categoryMap['другое']);
    }
}
