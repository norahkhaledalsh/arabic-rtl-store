import { useState } from 'react'
import products from './data/products.json'
import { ProductCard } from './components/ProductCard'
import { normalizeArabic } from './lib/arabic'

function App() {
    const [query, setQuery] = useState('')
    
    const visible = products.filter(p => normalizeArabic(p.name).includes(normalizeArabic(query)))
    
    return (
            <main>
            <h1>متجر عربي</h1>
            <input
            type="search"
            aria-label="بحث عن منتج"
            placeholder="ابحث عن منتج"
            value={query}
            onChange={e => setQuery(e.target.value)}
            />
            <section>
            {visible.map(p => (
                               <ProductCard key={p.id} product={p} numerals="arab" />
                               ))}
            {visible.length === 0 && <p role="status">لا توجد منتجات مطابقة</p> }
      </section>
    </main>
  )
}

export default App
