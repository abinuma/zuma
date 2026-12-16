import { BrowserRouter, Route, Routes } from 'react-router-dom'

function FoundationPlaceholder() {
  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <h1 className="text-2xl font-semibold">Zuma Printing House</h1>
      <p className="mt-2 text-slate-600">Customer app foundation ready for feature development.</p>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<FoundationPlaceholder />} />
      </Routes>
    </BrowserRouter>
  )
}
