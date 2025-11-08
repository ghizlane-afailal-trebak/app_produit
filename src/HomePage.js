import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div>
            {/* Navigation Bar */}
            <nav className="bg-gray-800 p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="text-white text-lg font-bold">LightEvents</div>
                    <div className="space-x-4">
                        <Link to="/" className="text-white hover:text-gray-300">Home</Link>
                        <Link to="/services" className="text-white hover:text-gray-300">Services</Link>
                        <Link to="/events" className="text-white hover:text-gray-300">Events</Link>
                        <Link to="/about" className="text-white hover:text-gray-300">About Us</Link>
                        <Link to="/login" className="text-white hover:text-gray-300">Login</Link>
                        <Link to="/signup" className="text-white hover:text-gray-300">Sign Up</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="bg-cover bg-center h-96" style={{ backgroundImage: "url('/path/to/hero-image.jpg')" }}>
                <div className="flex items-center justify-center h-full bg-black bg-opacity-50">
                    <div className="text-center text-white">
                        <h1 className="text-4xl font-bold">Planifiez Votre Événement Parfait</h1>
                        <p className="mt-2 text-lg">Nous vous aidons à créer des souvenirs inoubliables.</p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-10">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold">Nos Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                        {/* Exemple de service */}
                        <div className="border rounded-lg p-4">
                            <img src="/path/to/service-image.jpg" alt="Service" className="w-full h-40 object-cover rounded-t-lg" />
                            <h3 className="text-xl font-semibold mt-2">Food</h3>
                            <p className="mt-1">Délicieux plats pour tous vos événements.</p>
                        </div>
                        <div className="border rounded-lg p-4">
                            <img src="/path/to/service-image.jpg" alt="Service" className="w-full h-40 object-cover rounded-t-lg" />
                            <h3 className="text-xl font-semibold mt-2">Location</h3>
                            <p className="mt-1">Des lieux magnifiques pour vos célébrations.</p>
                        </div>
                        <div className="border rounded-lg p-4">
                            <img src="/path/to/service-image.jpg" alt="Service" className="w-full h-40 object-cover rounded-t-lg" />
                            <h3 className="text-xl font-semibold mt-2">Decoration</h3>
                            <p className="mt-1">Décorations personnalisées pour chaque occasion.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Avis Clients Section */}
            <section className="bg-gray-100 py-10">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold">Avis Clients</h2>
                    <div className="mt-6">
                        <p className="italic">"Un service exceptionnel! Je recommande vivement LightEvents!"</p>
                        <p className="mt-2 font-semibold">- Client Satisfait</p>
                    </div>
                </div>
            </section>

            {/* Événements Récents Section */}
            <section className="py-10">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold">Événements Récents</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                        {/* Exemple d'événement */}
                        <div className="border rounded-lg p-4">
                            <h3 className="text-xl font-semibold">Mariage de John & Jane</h3>
                            <p className="mt-1">Date: 12 Décembre 2023</p>
                        </div>
                        <div className="border rounded-lg p-4">
                            <h3 className="text-xl font-semibold">Anniversaire de Marie</h3>
                            <p className="mt-1">Date: 5 Janvier 2024</p>
                        </div>
                        <div className="border rounded-lg p-4">
                            <h3 className="text-xl font-semibold">Conférence Tech 2023</h3>
                            <p className="mt-1">Date: 20 Février 2024</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-4">
                <div className="container mx-auto text-center">
                    <p>Contactez-nous : info@lightevents.com</p>
                    <p>Suivez-nous sur les réseaux sociaux</p>
                    <div className="flex justify-center space-x-4 mt-2">
                        <a href="#" className="hover:text-gray-300">Facebook</a>
                        <a href="#" className="hover:text-gray-300">Twitter</a>
                        <a href="#" className="hover:text-gray-300">Instagram</a>
                    </div>
                    <p className="mt-2">Politique de confidentialité</p>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;