import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
const Hero=lazy(()=>import('./components/Hero'))
const Skills=lazy(()=>import('./components/Skills'))
const Project=lazy(()=>import('./components/Project'))
const Experience=lazy(()=>import('./components/Experience'))
const Contact=lazy(()=>import('./components/Contact'))

const App1 = () => {
    return (
        <>
            <BrowserRouter>
                <Suspense fallback={<div>Loading....</div>} >
                    <Routes>
                        <Route path='/hero' element={<Hero/>} />
                        <Route path='/skills' element={<Skills/>} />
                        <Route path='/project' element={<Project/>} />
                        <Route path='/experience' element={<Experience/>} />
                        <Route path='/contact' element={<Contact/>} />
                    </Routes>
                </Suspense>
            </BrowserRouter>
        </>
    )
}

export default App1
