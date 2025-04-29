/** @format */

// src/components/Blog.js
import React from 'react';
import './../styles/blog.css';

const Blog = () => {
	return (
		<section className='blog-section'>
			<h2>Latest Blog Posts</h2>
			<div className='blog-grid'>
				{Array.from({length: 3}).map((_, idx) => (
					<div key={idx} className='blog-card'>
						<h3>Blog Post Title {idx + 1}</h3>
						<p>A quick summary or excerpt from the post goes here to entice readers.</p>
						<a href='/#'>Read More →</a>
					</div>
				))}
			</div>
		</section>
	);
};

export default Blog;
