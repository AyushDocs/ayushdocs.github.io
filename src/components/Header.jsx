/** @format */

import React from 'react';
import './../styles/header.css';

const Header = () => {
	return (
		<header className='header'>
			<div className='header-container'>
				<h1 className='site-title'>Ayush Dubey</h1>
				<nav className='header-nav'>
					<button className='btn-primary'>View My Work</button>
					<button className='btn-secondary'>Contact Me</button>
				</nav>
			</div>
		</header>
	);
};

export default Header;
