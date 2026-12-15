import products from './data/products.json'
import { ProductCard } from './components/ProductCard'

function App() {
  return (
    <main>
      <h1>متجر عربي</h1>
      <section>
          {products.map(p => <ProductCard key={p.id} product={p} numerals="arab" />)}
      </section>
    </main>
  )
}

export default App
