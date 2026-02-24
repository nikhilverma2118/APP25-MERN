import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
const Banner=lazy(()=>import('./components2/Banner'))
const CategoryList=lazy(()=>import('./components2/CategoryList'))
const ProductCard=lazy(()=>import('./components2/ProductCard'))
const ProductList=lazy(()=>import('./components2/ProductList'))
const Card=lazy(()=>import('./components2/Card'))

const App2 = () => {
    return (
        <>
            <BrowserRouter>
                <Suspense fallback={<div>Loading....</div>}>
                    <Routes>
                        <Route path='/banner' element={<Banner/>} />
                        <Route path='/categorylist' element={<CategoryList/>} />
                        <Route path='/productlist' element={<ProductCard/>} />
                        <Route path='/productcard' element={<ProductList/>} />
                        <Route path='/card' element={<Card/>} />
                    </Routes>
                </Suspense>
            </BrowserRouter>
        </>
    )
}

export default App2
