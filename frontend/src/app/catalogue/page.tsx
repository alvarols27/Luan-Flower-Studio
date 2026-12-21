import React, { useState, useMemo } from 'react';

// --- Types ---
type Category =
  | 'All Products'
  | 'Arreglos'
  | 'Boxes'
  | 'Mini Ramos Corporativos'
  | 'Papercrafts'
  | 'Sinay';

interface Product {
  id: string;
  name: string;
  price: number;
  badge: string;
  category: Category;
  imageUrl: string;
}

// --- Data ---
const CATEGORIES: Category[] = [
  'All Products',
  'Arreglos',
  'Boxes',
  'Mini Ramos Corporativos',
  'Papercrafts',
  'Sinay',
];

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Jarrón de Primavera',
    price: 160.0,
    badge: 'Ellas',
    category: 'Arreglos',
    imageUrl: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '2',
    name: 'Collar de Caricias',
    price: 60.0,
    badge: 'Especial',
    category: 'Arreglos',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '3',
    name: 'Crepúsculo Coral',
    price: 200.0,
    badge: 'Ellas',
    category: 'Arreglos',
    imageUrl: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '4',
    name: 'Brisa de Encanto',
    price: 210.0,
    badge: 'Ellas',
    category: 'Arreglos',
    imageUrl: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '5',
    name: 'Ramo Rosa Clásico',
    price: 140.0,
    badge: 'Ellas',
    category: 'Arreglos',
    imageUrl: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '6',
    name: 'Cesta Verano Rojo',
    price: 185.0,
    badge: 'Ellas',
    category: 'Arreglos',
    imageUrl: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '7',
    name: 'Box Dulce Amor',
    price: 195.0,
    badge: 'Ellas',
    category: 'Boxes',
    imageUrl: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '8',
    name: 'Ternura de Bebé',
    price: 175.0,
    badge: 'Bebé',
    category: 'Boxes',
    imageUrl: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=600&q=80',
  },
];

const MIN_PRICE = 60;
const MAX_PRICE = 210;

export default function ArreglosPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Arreglos');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [isPriceOpen, setIsPriceOpen] = useState<boolean>(true);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Products' || product.category === selectedCategory;
      const matchesPrice = product.price <= maxPrice;
      return matchesCategory && matchesPrice;
    });
  }, [selectedCategory, maxPrice]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans antialiased">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-6">
        {/* Breadcrumb */}
        <nav className="text-[11px] text-neutral-400 mb-8 flex items-center gap-2">
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <span>&gt;</span>
          <span className="text-neutral-200">{selectedCategory}</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar */}
          <aside className="w-full md:w-[200px] flex-shrink-0 space-y-10">
            {/* Browse by */}
            <div>
              <h2 className="text-sm font-normal pb-3 mb-4 border-b border-neutral-800">
                Browse by
              </h2>
              <ul className="space-y-2.5 text-[12px]">
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <li key={category}>
                      <button
                        onClick={() => setSelectedCategory(category)}
                        className={`text-left w-full transition-colors ${
                          isActive
                            ? 'text-white font-medium'
                            : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Filter by */}
            <div>
              <h2 className="text-sm font-normal pb-3 mb-4 border-b border-neutral-800">
                Filter by
              </h2>

              <div className="border-b border-neutral-800 pb-5">
                <button
                  onClick={() => setIsPriceOpen(!isPriceOpen)}
                  className="flex items-center justify-between w-full text-[12px] text-neutral-200 mb-4"
                >
                  <span>Price</span>
                  <span className="text-base leading-none text-neutral-400">
                    {isPriceOpen ? '−' : '+'}
                  </span>
                </button>

                {isPriceOpen && (
                  <div className="space-y-2">
                    <input
                      type="range"
                      min={MIN_PRICE}
                      max={MAX_PRICE}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full h-[2px] bg-neutral-700 appearance-none cursor-pointer accent-white"
                    />
                    <div className="flex justify-between text-[11px] text-neutral-400 pt-1">
                      <span>PEN {MIN_PRICE}</span>
                      <span>PEN {maxPrice}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Hero Banner */}
            <div className="w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-8">
              <img
                src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1400&q=80"
                alt="Florist hands arranging flowers"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Category Title & Description */}
            <div className="mb-10 max-w-2xl">
              <h1 className="text-4xl md:text-[42px] font-serif font-light tracking-tight mb-3">
                {selectedCategory}
              </h1>
              <p className="text-[12px] leading-relaxed text-neutral-300">
                En Luan Flower Studio, creamos arreglos florales personalizados que se
                adaptan a cualquier ocasión y presupuesto. Nuestro equipo de expertos
                floristas está aquí para ayudarlo a elegir las flores perfectas para
                expresar sus emociones.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
              {filteredProducts.map((product) => (
                <article key={product.id} className="group cursor-pointer">
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-neutral-900 mb-3">
                    {/* Top-left Pill Badge */}
                    <span className="absolute top-3 left-3 z-10 bg-[#7a7e5a]/90 text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                      {product.badge}
                    </span>

                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="text-[14px] font-normal text-white leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-neutral-400 mt-1">
                    PEN {product.price.toFixed(2)}
                  </p>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-16 text-center text-neutral-500 text-sm">
                No products match your current filters.
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
