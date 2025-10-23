import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import {Provider} from 'react-redux'
import store from './store/store.ts'
import { ThemeProvider } from './components/Theme-Provider.tsx'
import { Toaster } from 'sonner'
 
createRoot(document.getElementById('root')!).render(

  <BrowserRouter>
  <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
  <Provider store={store} >
  <App />
  <Toaster/>
  </Provider>

  </ThemeProvider>
  </BrowserRouter>
)
