import { Code2, Headphones, Keyboard, Lightbulb, Minus, Monitor, Mouse, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { useReducer, useState } from 'react';
import CodeExample from '../components/CodeExample.jsx';
import { formatPrice, products } from '../data/products.js';
import { addItem, cartReducer, changeQuantity, removeItem } from '../utils/cart.js';

const productIcons = { keyboard: Keyboard, mouse: Mouse, headphones: Headphones, monitor: Monitor };
const stateExample = `const [cart, setCart] = useState([]);

const add = product => setCart(previous => addItem(previous, product));
const increase = productId => setCart(previous => changeQuantity(previous, productId, 1));
const decrease = productId => setCart(previous => changeQuantity(previous, productId, -1));
const remove = productId => setCart(previous => removeItem(previous, productId));
const clear = () => setCart([]);`;

const reducerExample = `const [cart, dispatch] = useReducer(cartReducer, []);

const add = product => dispatch({ type: 'ADD_ITEM', product });
const increase = productId => dispatch({ type: 'INCREASE_QUANTITY', productId });
const decrease = productId => dispatch({ type: 'DECREASE_QUANTITY', productId });
const remove = productId => dispatch({ type: 'REMOVE_ITEM', productId });
const clear = () => dispatch({ type: 'CLEAR_CART' });

function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD_ITEM': return addItem(cart, action.product);
    case 'INCREASE_QUANTITY': return changeQuantity(cart, action.productId, 1);
    case 'DECREASE_QUANTITY': return changeQuantity(cart, action.productId, -1);
    case 'REMOVE_ITEM': return removeItem(cart, action.productId);
    case 'CLEAR_CART': return [];
    default: return cart;
  }
}`;

function ProductIcon({ product }) {
  const Icon = productIcons[product.id];
  return <Icon aria-hidden="true" />;
}

function CartView({ cart, actions }) {
  // Totals are derived from the cart on every render, so they never get out of sync.
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-grid">
      <section className="cart-catalog" aria-label="Product catalog">
        <div className="panel-heading"><div><h2>Product catalog</h2><p>Add products and watch the cart update.</p></div></div>
        <div className="products-grid">
          {products.map(product => (
            <article className="card product-card" key={product.id}>
              <div className={`product-art well-${product.color}`}><ProductIcon product={product} /></div>
              <div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><strong>{formatPrice(product.price)}</strong></div>
              <button className="button button-soft" type="button" aria-label={`Add ${product.name} to cart`} onClick={() => actions.add(product)}><Plus size={17} /> Add to cart</button>
            </article>
          ))}
        </div>
      </section>
      <section className="card cart-panel" aria-label="Your cart">
        <header><h2><ShoppingCart size={20} /> Your cart</h2><button className="text-button" type="button" onClick={actions.clear} disabled={!cart.length}>Clear cart</button></header>
        {cart.length ? (
          <ul className="cart-items">
            {cart.map(item => (
              <li key={item.id}>
                <div className="cart-item-main"><span className={`icon-well well-${item.color}`}><ProductIcon product={item} /></span><div><strong>{item.name}</strong><small>{formatPrice(item.price)} each</small></div><button className="icon-button remove-button" type="button" onClick={() => actions.remove(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={17} /></button></div>
                <div className="cart-item-bottom">
                  <div className="stepper"><button type="button" onClick={() => actions.decrease(item.id)} disabled={item.quantity <= 1} aria-label={`Decrease ${item.name} quantity`}><Minus size={15} /></button><span aria-label={`Quantity: ${item.quantity}`}>{item.quantity}</span><button type="button" onClick={() => actions.increase(item.id)} aria-label={`Increase ${item.name} quantity`}><Plus size={15} /></button></div>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </div>
              </li>
            ))}
          </ul>
        ) : <div className="cart-empty"><span className="icon-well well-blue"><ShoppingCart size={23} /></span><strong>Your cart is empty</strong><p>Add a product to see your quantities and totals here.</p></div>}
        <div className="cart-totals" aria-live="polite"><div><span>Total quantity</span><strong>{totalQuantity}</strong></div><div><span>Total price</span><strong>{formatPrice(totalPrice)}</strong></div></div>
      </section>
    </div>
  );
}

function StateCart() {
  const [cart, setCart] = useState([]);

  // Functional updaters receive the pending cart, rather than closing over a render snapshot.
  const actions = {
    add: product => setCart(previous => addItem(previous, product)),
    increase: productId => setCart(previous => changeQuantity(previous, productId, 1)),
    decrease: productId => setCart(previous => changeQuantity(previous, productId, -1)),
    remove: productId => setCart(previous => removeItem(previous, productId)),
    clear: () => setCart([]),
  };

  return <CartView cart={cart} actions={actions} />;
}

function ReducerCart() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const actions = {
    add: product => dispatch({ type: 'ADD_ITEM', product }),
    increase: productId => dispatch({ type: 'INCREASE_QUANTITY', productId }),
    decrease: productId => dispatch({ type: 'DECREASE_QUANTITY', productId }),
    remove: productId => dispatch({ type: 'REMOVE_ITEM', productId }),
    clear: () => dispatch({ type: 'CLEAR_CART' }),
  };

  return <CartView cart={cart} actions={actions} />;
}

export default function ShoppingCartDemo() {
  const [mode, setMode] = useState('useState');

  return (
    <>
      <div className="page-heading"><div><p className="eyebrow section-kicker">Hands-on lab</p><h1>Shopping Cart Demo</h1><p>Same cart behavior, two different ways to manage React state.</p></div></div>
      <div className="card lab-mode">
        <div><span className="icon-well well-blue"><Code2 size={22} /></span><span><strong>Implementation mode</strong><small>Switch modes to compare. Each has its own cart while you’re in the lab.</small></span></div>
        <div className="segmented" role="group" aria-label="Implementation mode">
          {['useState', 'useReducer'].map(hook => <button type="button" key={hook} onClick={() => setMode(hook)} aria-pressed={mode === hook}><code>{hook}</code></button>)}
        </div>
      </div>
      <div hidden={mode !== 'useState'}><StateCart /></div>
      <div hidden={mode !== 'useReducer'}><ReducerCart /></div>
      <section className="card lesson-section lab-code">
        <h2>How {mode} updates this cart</h2>
        <p>{mode === 'useState' ? 'Each handler uses the setter. When the next cart depends on the previous cart, pass a functional updater.' : 'Each handler dispatches an action. The pure reducer decides the next cart from the current cart and that action.'} Both modes use the same immutable cart helpers.</p>
        <CodeExample key={mode} name={`${mode} cart`} code={mode === 'useState' ? stateExample : reducerExample} />
        <div className="real-world"><Lightbulb size={21} /><div><strong>Try it yourself</strong><p>Add the same product twice, decrease it back to one, and try removing it. Notice how total quantity and price always reflect the cart without being stored separately.</p></div></div>
      </section>
    </>
  );
}