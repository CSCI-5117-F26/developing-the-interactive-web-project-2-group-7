import nodemailer from 'nodemailer';
import { GMAIL_APP_PASSWORD, GMAIL_USER } from '$app/env/private';

// Send Plan-it emails (password reset) through a Gmail account (created one) using an App password
export const emailEnabled = Boolean(GMAIL_USER && GMAIL_APP_PASSWORD);

const transporter = emailEnabled
	? nodemailer.createTransport({
			service: 'gmail',
			auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD }
		})
	: null;

export async function sendEmail(message: { to: string; subject: string; text: string; html?: string }) {
	if (!transporter) {
		console.error('Email not sent: GMAIL_USER / GMAIL_APP_PASSWORD are not set');
		return;
	}
	await transporter.sendMail({ from: `Plan-it <${GMAIL_USER}>`, ...message });
}
