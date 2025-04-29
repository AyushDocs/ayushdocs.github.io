/** @format */

import React from 'react';
import './../styles/footer.css';

const Footer = () => {
	return (
		<footer className='footer'>
			<p>&copy; {new Date().getFullYear()} Ayush Dubey. All rights reserved.</p>
			<div className='social-links'>
				<a href='https://x.com/ayush_d2006' target='_blank' rel='noopener noreferrer'>
					<i className='fab fa-x'></i>
				</a>
				<a href='https://www.instagram.com/ayush_d2006/'>
					<i className='fab fa-instagram'></i>
				</a>
				<a href='https://www.linkedin.com/in/ayushdubeyad/' target='_blank' rel='noopener noreferrer'>
					<i className='fab fa-linkedin'></i>
				</a>
			</div>
		</footer>
	);
};

export default Footer;
