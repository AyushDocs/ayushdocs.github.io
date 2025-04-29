/** @format */

// src/components/About.js
import React from 'react';
import './../styles/about.css';

const About = () => {
	return (
		<section className='about-section'>
			<h2>About Me</h2>
			<div className='about-content'>
				<div className='about-photo'>
					<img src='https://source.unsplash.com/random/500x600/?portrait' alt='Ayush Dubey' />
				</div>
				<div className='about-text'>
					<p>I'm Ayush Dubey — a passionate designer & developer with over 5 years of experience crafting digital experiences.</p>
					<p>My expertise includes building scalable web applications using modern technologies like React, Node.js, and more.</p>
					<p>I love solving problems, collaborating with people, and turning ideas into reality.</p>
				</div>
			</div>
		</section>
	);
};

export default About;
