import { useEffect, useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CataloguePage from "./app/catalogue/page";   // the catalogue component
import { Link } from "react-router-dom";

type Product = { id: number; name: string; price_cents: number };
type Cart = Record<number, number>; // product id -> quantity

const money = (cents: number) => `S/ ${(cents / 100).toFixed(2)}`;
const HERO = "https://static.wixstatic.com/media/a1c099_2c6eff9097bc4d0685a9f6c30549c957~mv2.jpg";
const button = "rounded-full bg-peach px-6 py-3 text-sm font-medium hover:bg-rose disabled:opacity-50";
const title = "font-serif text-4xl sm:text-5xl";
const LINKS = [["#tienda", "Tienda"], ["#historia", "Nuestra historia"], ["#categorias", "Categorías"]];
const CATEGORIES = [["Arreglos", "bg-rose"], ["Papercrafts", "bg-sage"], ["Boxes", "bg-aqua"], ["Siray Piscos & Café", "bg-peach"]];

function Header({ count, openCart }: { count: number; openCart: () => void }) {
  return (
    <header className="sticky top-0 z-10 border-b border-aqua/40 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5">
        <a href="#" className="font-serif text-2xl">Luan Flower Studio</a>
        <nav className="hidden gap-8 text-sm md:flex">
          {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <button onClick={openCart} className="rounded-full bg-rose px-4 py-1">Carrito ({count})</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-aqua/20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <div className="space-y-6">
          <h1 className="font-serif text-5xl sm:text-6xl">Del capullo al brote</h1>
          <p className="max-w-md">Arreglos florales personalizados para cualquier ocasión.</p>
            <Link to="/catalogue" className={`${button} inline-block`}>
              Ver los bouquets
            </Link>
        </div>
        <img src={HERO} alt="Arreglo floral de Luan" className="h-96 w-full rounded-2xl object-cover" />
      </div>
    </section>
  );
}

function Sections() {
  return (
    <>
      <section id="historia" className="mx-auto max-w-3xl border-t border-aqua/40 px-6 py-20 text-center">
        <h2 className={title}>Nuestra historia</h2>
        <p className="mt-6">Somos apasionados por las flores. Diseñamos ramos que transmiten tus emociones, con flores frescas y de alta calidad.</p>
      </section>
      <section id="categorias" className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map(([name, color]) => (
          <div key={name} className={`${color} flex aspect-square items-center justify-center rounded-2xl p-8 text-center font-serif text-2xl`}>{name}</div>
        ))}
      </section>
    </>
  );
}

type DrawerProps = { products: Product[]; cart: Cart; setCart: (c: Cart) => void; close: () => void };

function CartDrawer({ products, cart, setCart, close }: DrawerProps) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const lines = products.filter((p) => cart[p.id]);
  const total = lines.reduce((sum, p) => sum + p.price_cents * cart[p.id], 0);
  const change = (id: number, by: number) => setCart({ ...cart, [id]: Math.max(0, Math.min(20, cart[id] + by)) });

  async function order(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const items = lines.map((p) => ({ product_id: p.id, quantity: cart[p.id] }));
    try {
      const r = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, items }),
      });
      if (!r.ok) throw new Error();
      const saved = await r.json();
      setCart({});
      setMessage(`Pedido de prueba #${saved.id} registrado: ${money(saved.total_cents)}`);
    } catch {
      setMessage("No se pudo enviar el pedido. Revisa tus datos e inténtalo de nuevo.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-20 bg-espresso/40" onClick={close}>
      <aside className="ml-auto h-full w-full max-w-md overflow-y-auto bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex justify-between">
          <h2 className="font-serif text-2xl">Tu carrito</h2>
          <button onClick={close}>Cerrar</button>
        </div>
        <p role="status">{message}</p>
        {lines.length === 0 ? <p>Tu carrito está vacío.</p> : (
          <>
            {lines.map((p) => (
              <div key={p.id} className="flex justify-between gap-3 border-b border-aqua/40 py-3">
                <span>{p.name}<br />{money(p.price_cents)} × {cart[p.id]}</span>
                <span className="flex items-center gap-2">
                  <button aria-label="Quitar uno" onClick={() => change(p.id, -1)} className="h-7 w-7 rounded-full border border-aqua">-</button>
                  <button aria-label="Agregar uno" onClick={() => change(p.id, 1)} className="h-7 w-7 rounded-full border border-aqua">+</button>
                </span>
              </div>
            ))}
            <p className="my-4 font-medium">Total: {money(total)}</p>
            <form onSubmit={order} className="space-y-3">
              {[["name", "Nombre", 2], ["phone", "Teléfono", 6], ["address", "Dirección", 5]].map(([name, label, min]) => (
                <input key={name} name={String(name)} placeholder={String(label)} aria-label={String(label)} required minLength={Number(min)} maxLength={name === "phone" ? 20 : 80} className="w-full rounded-lg border border-aqua p-2" />
              ))}
              <button disabled={sending} className={`${button} w-full`}>Hacer pedido de prueba</button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Cart>({});
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setProducts)
      .catch(() => setError("No pudimos cargar los productos. Revisa que el backend esté encendido."));
  }, []);

  const add = (id: number) => {
    setCart((c) => ({ ...c, [id]: Math.min((c[id] ?? 0) + 1, 20) }));
    setOpen(true);
  };

  return (
    <div className="scroll-smooth text-espresso">
      <Header count={Object.values(cart).reduce((a, b) => a + b, 0)} openCart={() => setOpen(true)} />
      <Hero />
      <section id="tienda" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className={`${title} mb-10`}>Lo más nuevo</h2>
        {error && <p role="alert">{error}</p>}
        <div className="grid gap-8 md:grid-cols-3">
          {products.map((p) => (
            <article key={p.id} className="flex flex-col gap-3 rounded-2xl border border-aqua/60 p-6">
              <h3 className="font-serif text-2xl">{p.name}</h3>
              <p>{money(p.price_cents)}</p>
              <button onClick={() => add(p.id)} className={`${button} mt-auto`}>Agregar al carrito</button>
            </article>
          ))}
        </div>
      </section>
      <Sections />
      <footer className="bg-espresso px-6 py-12 text-center text-sm leading-7 text-white">
        <p className="font-serif text-2xl">Luan Flower Studio</p>
        <p>Lima, Perú. +51 972 578 877</p>
        <p>luanflowerstudioventas@gmail.com</p>
        <p>Lun a vie: 7am a 10pm. Sáb: 8am a 7pm</p>
      </footer>
      {open && <CartDrawer products={products} cart={cart} setCart={setCart} close={() => setOpen(false)} />}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/catalogue" element={<CataloguePage />} />
    </Routes>
  </BrowserRouter>
);