import emailjs from '@emailjs/browser';
import { Mail, Mic } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { useTranslation } from 'react-i18next';
import { links } from '../../data/siteContent';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

// EmailJS public identifiers (safe to ship in the client by design).
const EMAILJS = { service: 'service_4mgxxnq', template: 'template_n0bfixj', publicKey: 'zTXj40-8zh1iI7oGX' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type FormState = { name: string; email: string; message: string };
type Status = 'idle' | 'sending' | 'sent' | 'error';

type FieldProps = { label: string; error?: string } & (
	| ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
	| ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
);

const Field = ({ label, error, multiline, ...props }: FieldProps) => (
	<label className="field-wrap">
		<span className="field-label">{label}</span>
		{multiline ? (
			<textarea className="field" rows={5} aria-invalid={!!error} {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
		) : (
			<input className="field" aria-invalid={!!error} {...(props as InputHTMLAttributes<HTMLInputElement>)} />
		)}
		{error && <span className="field-error">{error}</span>}
	</label>
);

export const Contact = () => {
	const { t } = useTranslation();
	const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
	const [errors, setErrors] = useState<Partial<FormState>>({});
	const [status, setStatus] = useState<Status>('idle');

	const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
		setForm({ ...form, [e.target.name]: e.target.value });

	const onSubmit = async (e: FormEvent) => {
		e.preventDefault();
		const next: Partial<FormState> = {};
		if (!form.name.trim()) next.name = t('site.contact.errors.name');
		if (!EMAIL_RE.test(form.email)) next.email = t('site.contact.errors.email');
		if (!form.message.trim()) next.message = t('site.contact.errors.message');
		setErrors(next);
		if (Object.keys(next).length) return;

		setStatus('sending');
		try {
			await emailjs.send(
				EMAILJS.service,
				EMAILJS.template,
				{ from_name: form.name, to_name: 'Rui Simões', from_email: form.email, to_email: links.email, message: form.message },
				{ publicKey: EMAILJS.publicKey },
			);
			setStatus('sent');
			setForm({ name: '', email: '', message: '' });
		} catch (error) {
			console.error(error);
			setStatus('error');
		}
	};

	return (
		<Section id="contact" eyebrow={t('site.contact.eyebrow')} title={t('site.contact.title')} intro={t('site.contact.intro')}>
			<div className="contact-grid">
				<Reveal className="contact-links">
					<a href={`mailto:${links.email}`} className="card contact-link">
						<Mail size={20} aria-hidden /> {links.email}
					</a>
					<a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="card contact-link">
						<LinkedinIcon /> LinkedIn
					</a>
					<a href={links.github} target="_blank" rel="noopener noreferrer" className="card contact-link">
						<GithubIcon /> GitHub
					</a>
					<a href={links.podcast} target="_blank" rel="noopener noreferrer" className="card contact-link">
						<Mic size={20} aria-hidden /> Podcast · Diário de Bordo do Rui
					</a>
				</Reveal>

				<Reveal as="form" delay={100} onSubmit={onSubmit} noValidate className="card contact-form">
					<div className="form-row">
						<Field label={t('site.contact.name')} name="name" value={form.name} onChange={onChange} placeholder={t('site.contact.namePlaceholder')} error={errors.name} autoComplete="name" />
						<Field label={t('site.contact.email')} type="email" name="email" value={form.email} onChange={onChange} placeholder={t('site.contact.emailPlaceholder')} error={errors.email} autoComplete="email" />
					</div>
					<Field multiline label={t('site.contact.message')} name="message" value={form.message} onChange={onChange} placeholder={t('site.contact.messagePlaceholder')} error={errors.message} />
					<div className="form-actions">
						<button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
							{status === 'sending' ? t('site.contact.sending') : t('site.contact.send')}
						</button>
						<p role="status" className={`form-status ${status}`}>
							{status === 'sent' && t('site.contact.sent')}
							{status === 'error' && t('site.contact.failed')}
						</p>
					</div>
				</Reveal>
			</div>
		</Section>
	);
};
