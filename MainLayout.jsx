import React from 'react'
import Header from './src/Component/common/Header'
import { Outlet } from 'react-router-dom'
import Footer from './src/Component/common/Footer'

export default function MainLayout() {
    return (
        <div>
            <Header />

            <Outlet />

            <Footer />

        </div>
    )
}
