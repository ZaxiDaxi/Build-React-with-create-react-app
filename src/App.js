import './App.css';

const receiptItems = [
  {
    name: 'Iced Latte',
    quantity: 2,
    price: 4.5,
  },
  {
    name: 'Blueberry Muffin',
    quantity: 1,
    price: 3.25,
  },
  {
    name: 'Avocado Toast',
    quantity: 1,
    price: 8.75,
  },
  {
    name: 'Orange Juice',
    quantity: 2,
    price: 3.5,
  },
];

const subtotal = receiptItems.reduce(
  (total, item) => total + item.quantity * item.price,
  0
);
const tax = subtotal * 0.07;
const total = subtotal + tax;

function formatCurrency(amount) {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

function App() {
  return (
    <div className="app">
      <main className="receipt" aria-label="Cafe receipt">
        <header className="receipt-header">
          <p className="receipt-eyebrow">Customer Receipt</p>
          <h1>Panha Cafe</h1>
          <p>Boungkork</p>
          <p>Phnom Penh, Cambodia</p>
        </header>

        <section className="receipt-meta" aria-label="Receipt details">
          <div>
            <span>Receipt No.</span>
            <strong>PC-1048</strong>
          </div>
          <div>
            <span>Date</span>
            <strong>June 16, 2026</strong>
          </div>
          <div>
            <span>Cashier</span>
            <strong>Nina</strong>
          </div>
        </section>

        <section className="receipt-items" aria-label="Purchased items">
          <div className="receipt-row receipt-row-heading">
            <span>Item</span>
            <span>Qty</span>
            <span>Price</span>
          </div>

          {receiptItems.map((item) => (
            <div className="receipt-row" key={item.name}>
              <span>{item.name}</span>
              <span>{item.quantity}</span>
              <span>{formatCurrency(item.quantity * item.price)}</span>
            </div>
          ))}
        </section>

        <section className="receipt-summary" aria-label="Payment summary">
          <div>
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div>
            <span>Tax 7%</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="receipt-total">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </section>

        <footer className="receipt-footer">
          <p>Paid by credit card</p>
          <p>Thank you for your purchase.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
