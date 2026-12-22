import './scss/styles.scss';
import { Api } from './components/base/Api';
import { ShopApi } from './components/api/ShopApi';
import { Catalog } from './components/models/Catalog';
import { Basket } from './components/models/Basket';
import { Buyer } from './components/models/Buyer';
import { API_URL } from './utils/constants';
import { apiProducts } from './utils/data';

const catalog = new Catalog();
const basket = new Basket();
const buyer = new Buyer();
const api = new Api(API_URL);
const shopApi = new ShopApi(api);

catalog.setItems(apiProducts.items);
const [first, second, unavailable] = catalog.getItems();
console.log('Тестовый каталог', catalog.getItems());
console.log('Поиск товара по ID', catalog.getById(first.id));
catalog.setSelected(second);
console.log('Товар для просмотра', catalog.getSelected());

basket.add(first);
basket.add(second);
console.log('Товары в корзине', basket.getItems());
console.log('Первый товар есть в корзине', basket.has(first.id));
console.log('Сумма корзины', basket.getTotal());
basket.add(first);
console.log('Количество после повторного добавления', basket.getCount());
basket.add(unavailable);
console.log('Количество после добавления товара без цены', basket.getCount());
console.log('Сумма с учётом товара без цены', basket.getTotal());
basket.remove(first.id);
console.log('Корзина после удаления первого товара', basket.getItems());
basket.clear();
console.log('Корзина после очистки', basket.getItems());

console.log('Начальные данные покупателя', buyer.getData());
console.log('Ошибки пустой формы', buyer.validate());
buyer.setData({ payment: 'card', address: 'Москва, ул. Примерная, 1' });
console.log('Ошибки после первого шага', buyer.validate());
buyer.setData({ email: 'buyer@example.com', phone: '+70000000000' });
buyer.setData({ address: 'Москва, ул. Примерная, 2' });
console.log('Данные после изменения адреса', buyer.getData());
console.log('Ошибки заполненной формы', buyer.validate());
buyer.clear();
console.log('Данные покупателя после очистки', buyer.getData());

shopApi.getProducts()
    .then(({ items }) => {
        catalog.setItems(items);
        console.log('Каталог с сервера', catalog.getItems());
        console.log('Выбранный товар после обновления каталога', catalog.getSelected());
    })
    .catch(error => console.error('Ошибка загрузки каталога', error));
