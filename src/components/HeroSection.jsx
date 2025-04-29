/** @format */

// src/components/HeroSection.js
import React from 'react';
import {Link} from 'react-router-dom';
import profileImg from '../assets/profile.png';
import '../styles/HeroSection.css';

const HeroSection = () => {
	return (
		<section className='hero-section'>
			<div className='hero-container'>
				<div className='hero-image'>
					<img src={profileImg} alt='Ayush Dubey' height={200} />
				</div>
				<div className='hero-text'>
					<h2>Hello, I'm Ayush Dubey</h2>
					<p>A passionate designer and developer with a knack for creating beautiful, functional digital experiences.</p>
					<div className='hero-buttons'>
						<Link to='/projects'>
							{' '}
							<button className='btn-primary'>View My Work</button>
						</Link>
						<Link to='/contact'>
							<button className='btn-secondary'>Contact Me</button>
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
