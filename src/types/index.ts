export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

export type TPayment = 'card' | 'cash';

export interface IBuyer {
    payment: TPayment | null;
    address: string;
    email: string;
    phone: string;
}

export type TBuyerErrors = Partial<Record<keyof IBuyer, string>>;

export interface IProductList {
    total: number;
    items: IProduct[];
}

export interface IOrder extends IBuyer {
    payment: TPayment;
    items: IProduct['id'][];
    total: number;
}

export interface IOrderResult {
    id: string;
    total: number;
}

export type TOrderState =
    | { status: 'idle' | 'submitting' | 'failed' }
    | { status: 'success'; total: number };

export type TCard = Pick<IProduct, 'title' | 'price'>;
export type TCatalogCard = TCard & Pick<IProduct, 'category' | 'image'>;
export type TBasketCard = TCard & { index: number };

export interface IPreviewCard extends TCatalogCard {
    description: string;
    action: string;
    disabled: boolean;
}

export interface IFormState {
    disabled: boolean;
    errors: string;
}

export type TOrderForm = IFormState & Pick<IBuyer, 'payment' | 'address'>;
export type TContactsForm = IFormState & Pick<IBuyer, 'email' | 'phone'>;
export type TSubmitEvent = 'order:submit' | 'contacts:submit';
export type TInputField = Exclude<keyof IBuyer, 'payment'>;
export type TProductId = Pick<IProduct, 'id'>;

export interface IBasketView {
    items: HTMLElement[];
    total: number;
    disabled: boolean;
}

export interface IGallery {
    items: HTMLElement[];
    message: string;
}

export interface IHeader {
    count: number;
}
