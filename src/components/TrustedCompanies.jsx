/** @format */

// src/components/TrustedCompanies.js
import React from 'react';
import '../styles/TrustedCompanies.css';
const TrustedCompanies = () => {
	return (
		<section className='trusted-companies-section'>
			<div className='trusted-container'>
				<h2 className='trusted-heading'>Trusted by Companies Worldwide</h2>
				<div className='trusted-buttons'>
					<button className='trusted-button'>COMPANY</button>
					<button className='trusted-button'>BRAND</button>
					<button className='trusted-button'>STUDIO</button>
					<button className='trusted-button'>AGENCY</button>
					<button className='trusted-button'>PARTNER</button>
				</div>
			</div>
		</section>
	);
};

export default TrustedCompanies;
