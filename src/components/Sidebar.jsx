/** @format */

import React from 'react';
import {Link} from 'react-router-dom';
import './../styles/sidebar.css';

const Sidebar = () => {
	return (
		<div className='sidebar'>
			<div className='sidebar-header'>
				<h2>Ayush Dubey</h2>
				<p>Designer & Developer</p>
			</div>
			<nav className='sidebar-nav'>
				<ul>
					<li>
						<Link to='/' className='nav-link'>
							Home
						</Link>
					</li>
					<li>
						<Link to='/projects' className='nav-link'>
							Projects
						</Link>
					</li>
					<li>
						<Link to='/about' className='nav-link'>
							About
						</Link>
					</li>
					<li>
						<Link to='/blog' className='nav-link'>
							Blog
						</Link>
					</li>
					<li>
						<Link to='/contact' className='nav-link'>
							Contact
						</Link>
					</li>
				</ul>
			</nav>
		</div>
	);
};

export default Sidebar;
