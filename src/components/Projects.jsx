/** @format */

// src/components/Projects.js
import React from 'react';
import '../styles/Projects.css';

const Projects = () => {
	const projects = [
		{
			id: 1,
			title: 'Wellness & Fitness Platform',
			category: 'Web Design',
			description: 'A comprehensive website redesign for a wellness platform offering virtual fitness classes and nutrition guides.',
			image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
		},
		{
			id: 2,
			title: 'Task Management App',
			category: 'Mobile App',
			description: 'A sleek task management mobile application designed for optimal productivity and team collaboration.',
			image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
		},
		{
			id: 3,
			title: 'Creative Agency Rebrand',
			category: 'Brand Identity',
			description: 'Complete rebranding for a digital creative agency, including visual identity system and website design.',
			image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
		},
		{
			id: 41,
			title: 'Wellness & Fitness Platform',
			category: 'Web Design',
			description: 'A comprehensive website redesign for a wellness platform offering virtual fitness classes and nutrition guides.',
			image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
		},
		{
			id: 23,
			title: 'Task Management App',
			category: 'Mobile App',
			description: 'A sleek task management mobile application designed for optimal productivity and team collaboration.',
			image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
		},
		{
			id: 33,
			title: 'Creative Agency Rebrand',
			category: 'Brand Identity',
			description: 'Complete rebranding for a digital creative agency, including visual identity system and website design.',
			image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
		},
		// Add more projects as needed
	];

	return (
		<section className='projects-section'>
			<div className='project-grid'>
				{projects.map(project => (
					<div key={project.id} className='project-card'>
						<img src={project.image} alt={project.title} className='project-image' />
						<div className='project-details'>
							<span className={`category-tag ${project.category.toLowerCase()}`}>{project.category}</span>
							<h3>{project.title}</h3>
							<p>{project.description}</p>
							<a href={`/project/${project.id}`} className='view-project-btn'>
								View Project →
							</a>
						</div>
					</div>
				))}
			</div>
			<button className='view-all-projects-btn'>View All Projects →</button>
		</section>
	);
};

export default Projects;
