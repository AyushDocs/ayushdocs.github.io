/** @format */

import emailjs from '@emailjs/browser';
import React, {useState} from 'react';
import './../styles/contact.css';

const Contact = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	});

	const handleChange = e => {
		const {name, value} = e.target;
		setFormData(prevData => ({
			...prevData,
			[name]: value,
		}));
	};

	const handleSubmit = e => {
		e.preventDefault();
		emailjs
			.send(
				'ayush_profile',
				'emailjs_template_profile',
				{
					user_email: formData.email,
					message: formData.message,
					user_name: formData.name,
				},
				'OYVS88f1t935G1y1e'
			)
			.then(
				result => {
					setFormData({
						name: '',
						email: '',
						message: '',
					});
					alert('Message sent successfully!');
					console.log(result.text);
				},
				error => {
					alert('Failed to send the message. Please try again.');
					console.log(error);
				}
			);

		// Reset form fields
	};

	return (
		<section className='contact-section'>
			<h2>Contact Me</h2>
			<form onSubmit={handleSubmit} className='contact-form'>
				<input type='text' name='name' placeholder='Your Name' value={formData.name} onChange={handleChange} required />
				<input type='email' name='email' placeholder='Your Email' value={formData.email} onChange={handleChange} required />
				<textarea name='message' rows='5' placeholder='Your Message' value={formData.message} onChange={handleChange} required></textarea>
				<button type='submit'>Send Message</button>
			</form>
		</section>
	);
};

export default Contact;
