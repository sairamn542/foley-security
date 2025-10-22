import React from 'react'
import Marquee from '../Marq/Marq'
import Header from '../Header/Header'
import Section from '../Section/Section'
import About from '../AboutHome/About'
import StatsCounter from '../StatusCounter/StatusCounter'
import FAQ from '../Faqs/Faqs'
import Footer from '../Footer/Footer'
import Categories from '../Courses/Courses'
import SecurityBackend from '../SecurityBackend/SecurityBackend'
import Experts from '../Trainers/Experts'
import Testimonials from '../Testimonials/Testimonials'

function Home() {
    return (
        <div>
            {/* <Marquee />
            <Header /> */}
            <Section />
            <About />
            <Categories />
            <SecurityBackend />
            <StatsCounter />
            <Experts />
            <Testimonials />
            <FAQ />
            <Footer />
        </div>
    )
}

export default Home