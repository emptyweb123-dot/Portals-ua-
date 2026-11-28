import { createRoot } from 'react-dom/client'
import App from './App'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Не вдалося запустити застосунок.')
}

createRoot(root).render(<App />)
