import React from 'react'
import BrandSlider from './BrandSlider'
import Feature from './Feature'

export default function About() {
    return (
        <>
            <section className="section-padding">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-12 col-xl-6">
                            <h3 className="fw-bold">Our Story</h3>
                            <p>At Shopingo, we began with a simple vision — to make online shopping more accessible, affordable, and enjoyable for everyone. What started as a small idea has grown into a vibrant platform where quality meets convenience. Our journey began with a belief that customers deserve not just products, but a complete shopping experience that’s fast, user-friendly, and reliable.</p>
                            <p>From the very beginning, we’ve focused on understanding what shoppers truly need. Whether it’s the latest fashion, everyday essentials, or exclusive deals, Shopingo is committed to bringing you the best, all in one place. We work closely with trusted suppliers and brands to ensure quality and value in every product.</p>
                            <p>As a customer-first brand, we’ve built Shopingo to be more than just a store. It’s a space where technology, trust, and trend come together. With features like smart filtering, secure payment options, easy returns, and fast delivery, we aim to provide a seamless shopping experience you can rely on.</p>
                            <p>Our team continues to innovate and improve, all with one goal in mind — making shopping online simple, satisfying, and smart.</p>
                        </div>
                        <div className="col-12 col-xl-6">
                            <img src="/assets/img/banner5.jpg" className="img-fluid h-100" alt="" />
                        </div>
                    </div>

                    <Feature />

                    <BrandSlider />
                </div>
            </section>
        </>
    )
}
