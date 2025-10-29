import './styles/App.css'

import { ProductList } from '@/widgets/ProductList/ui/ProductList.tsx'
import { ProductOptions } from '@/widgets/ProductOptions'

function App() {
    return (
        <div className="app">
            <ProductOptions />
            <ProductList />
        </div>
    )
}

export default App
