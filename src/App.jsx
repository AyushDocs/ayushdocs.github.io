/** @format */

import React from 'react';
import {Route, BrowserRouter as Router, Routes} from 'react-router-dom';

import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Projects from './components/Projects';
import Sidebar from './components/Sidebar';
import TrustedCompanies from './components/TrustedCompanies';

import './styles/App.css';

function App() {
	return (
		<Router>
			<div className='app-layout'>
				<Header className='header' />
				<Sidebar className='sidebar' />
				<main className='main-content'>
					<Routes>
						<Route
							path='/'
							element={
								<>
									<HeroSection />
									<TrustedCompanies />
								</>
							}
						/>
						<Route path='/projects' element={<Projects />} />
						<Route path='/about' element={<About />} />
						<Route path='/blog' element={<Blog />} />
						<Route path='/contact' element={<Contact />} />
					</Routes>
				</main>
				<Footer className='footer' />
			</div>
		</Router>
	);
}

export default App;
