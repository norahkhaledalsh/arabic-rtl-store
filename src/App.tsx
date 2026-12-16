import { useState } from 'react'
import products from './data/products.json'
import { ProductCard } from './components/ProductCard'
import { normalizeArabic } from './lib/arabic'

function App() {
    const [query, setQuery] = useState('')
    const [category, setCategory] = useState('') // النص الفارغ = كل الفئات
    
    const categories = [...new Set(products.map(p => p.category))]

    const visible = products.filter(p => (category === '' || p.category === category) && normalizeArabic(p.name).includes(normalizeArabic(query)))
    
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
            <select aria-label="الفئة" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">كل الفئات</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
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
