import './scss/styles.scss';
import { Api } from './components/base/Api';
import { EventEmitter } from './components/base/Events';
import { ShopApi } from './components/api/ShopApi';
import { Catalog } from './components/models/Catalog';
import { Basket } from './components/models/Basket';
import { Buyer } from './components/models/Buyer';
import { Order } from './components/models/Order';
import { Header } from './components/view/Header';
import { Gallery } from './components/view/Gallery';
import { Modal } from './components/view/Modal';
import { BasketView } from './components/view/BasketView';
import { Success } from './components/view/Success';
import { CardCatalog } from './components/view/cards/CardCatalog';
import { CardPreview } from './components/view/cards/CardPreview';
import { CardBasket } from './components/view/cards/CardBasket';
import { OrderForm } from './components/view/forms/OrderForm';
import { ContactsForm } from './components/view/forms/ContactsForm';
import type { IBuyer, IOrderResult, TProductId } from './types';
import { API_URL } from './utils/constants';
import { cloneTemplate, ensureElement } from './utils/utils';

const events = new EventEmitter();
const catalog = new Catalog(events);
const basket = new Basket(events);
const buyer = new Buyer(events);
const order = new Order(events);
const shopApi = new ShopApi(new Api(API_URL));

const catalogTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const basketTemplate = ensureElement<HTMLTemplateElement>('#card-basket');
const header = new Header(ensureElement('.header'), events);
const gallery = new Gallery(ensureElement('.gallery'));
const modal = new Modal(ensureElement('#modal-container'), events);
const preview = new CardPreview(cloneTemplate('#card-preview'), events);
const basketView = new BasketView(cloneTemplate('#basket'), events);
const orderForm = new OrderForm(cloneTemplate<HTMLFormElement>('#order'), events);
const contacts = new ContactsForm(cloneTemplate<HTMLFormElement>('#contacts'), events);
const success = new Success(cloneTemplate('#success'), events);

function renderBasket(): void {
    const items = basket.getItems().map(({ id, title, price }, index) => {
        const card = new CardBasket(cloneTemplate(basketTemplate), events, id);
        return card.render({ title, price, index: index + 1 });
    });
    header.render({ count: basket.getCount() });
    basketView.render({ items, total: basket.getTotal(), disabled: !items.length });
}

function renderForms(): void {
    const { payment, address, email, phone } = buyer.getData();
    const errors = buyer.validate();
    const orderErrors = [errors.payment, errors.address].filter(Boolean).join('. ');
    const contactErrors = [errors.email, errors.phone].filter(Boolean).join('. ');
    const requestError = order.getState().status === 'failed'
        ? 'Не удалось оформить заказ. Попробуйте ещё раз.'
        : '';
    orderForm.render({ payment, address, errors: orderErrors, disabled: !!orderErrors });
    contacts.render({
        email,
        phone,
        errors: contactErrors || requestError,
        disabled: !!contactErrors || order.isSubmitting(),
    });
}

events.on('catalog:changed', () => {
    if (catalog.hasLoadError()) {
        gallery.render({ message: 'Не удалось загрузить каталог. Обновите страницу.' });
        return;
    }
    const items = catalog.getItems().map(({ id, title, price, image, category }) => {
        const card = new CardCatalog(cloneTemplate(catalogTemplate), events, id);
        return card.render({ title, price, image, category });
    });
    gallery.render({ items });
});

events.on<TProductId>('card:select', ({ id }) => {
    const product = catalog.getById(id);
    if (product) catalog.setSelected(product);
});

events.on('product:changed', () => {
    const product = catalog.getSelected();
    if (!product) return;
    const { id, title, price, image, category, description } = product;
    const disabled = price === null;
    const action = disabled ? 'Недоступно' : basket.has(id) ? 'Удалить из корзины' : 'Купить';
    modal.open(preview.render({ title, price, image, category, description, action, disabled }));
});

events.on('product:toggle', () => {
    const product = catalog.getSelected();
    if (!product || product.price === null || order.isSubmitting()) return;
    if (basket.has(product.id)) basket.remove(product.id);
    else basket.add(product);
    modal.close();
});

events.on('basket:changed', renderBasket);
events.on('basket:open', () => {
    renderBasket();
    modal.open(basketView.render());
});
events.on<TProductId>('basket:remove', ({ id }) => {
    if (!order.isSubmitting()) basket.remove(id);
});

events.on('order:open', () => {
    if (!basket.getCount() || order.isSubmitting()) return;
    renderForms();
    modal.open(orderForm.render());
});
events.on<Partial<IBuyer>>('form:change', fields => {
    if (order.getState().status === 'failed') order.setState({ status: 'idle' });
    buyer.setData(fields);
});
events.on('buyer:changed', renderForms);
events.on('order:submit', () => {
    const { payment, address } = buyer.validate();
    if (!payment && !address) modal.open(contacts.render());
});

events.on('order:changed', () => {
    const state = order.getState();
    if (state.status === 'success') {
        basket.clear();
        buyer.clear();
        modal.open(success.render({ total: state.total }));
    } else if (state.status !== 'idle') {
        renderForms();
    }
});

events.on('contacts:submit', async () => {
    const data = buyer.getData();
    if (order.isSubmitting() || !data.payment || !basket.getCount() || Object.keys(buyer.validate()).length) return;

    order.setState({ status: 'submitting' });
    let result: IOrderResult;
    try {
        result = await shopApi.createOrder({
            ...data,
            payment: data.payment,
            items: basket.getItems().map(item => item.id),
            total: basket.getTotal(),
        });
    } catch {
        order.setState({ status: 'failed' });
        return;
    }
    order.setState({ status: 'success', total: result.total });
});

events.on('modal:close', () => modal.close());
events.on('success:close', () => modal.close());

shopApi.getProducts()
    .then(
        ({ items }) => catalog.setItems(items),
        () => catalog.setLoadError()
    );
