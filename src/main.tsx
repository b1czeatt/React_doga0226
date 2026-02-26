import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AllChamp from './AllChamp'
import * as Sentry from "@sentry/react";
import AddChamp from './AddChamp'

Sentry.init({
  dsn: "https://380cb70b14d89bf7472cd5dded34b82c@o4510912041648128.ingest.de.sentry.io/4510951973519440",
  sendDefaultPii: true
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<AllChamp/>}/>
        <Route path='/add' element={<AddChamp/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
