import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { links } from '../../data/siteContent';

const sections = ['projects', 'skills', 'about', 'contact'] as const;

const LanguageToggle = () => {
	const { i18n, t } = useTranslation();
	const current = i18n.language.startsWith('pt') ? 'pt' : 'en';
	return (
		<div className="lang-toggle" role="group" aria-label={t('language')}>
			{(['en', 'pt'] as const).map((lng) => (
				<button
					key={lng}
					type="button"
					aria-pressed={current === lng}
					className={current === lng ? 'is-active' : ''}
					onClick={() => i18n.changeLanguage(lng)}
				>
					{lng.toUpperCase()}
				</button>
			))}
		</div>
	);
};

export const Navbar = () => {
	const { t } = useTranslation();
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const navItems = sections.map((id) => (
		<li key={id}>
			<a href={`#${id}`} className="nav-link" onClick={() => setOpen(false)}>
				{t(`site.nav.${id}`)}
			</a>
		</li>
	));

	return (
		<header className={`navbar${scrolled || open ? ' is-solid' : ''}`}>
			<nav className="container navbar-inner">
				<a href="#top" className="logo">
					Rui Simões<span>.</span>
				</a>

				<ul className="nav-desktop">
					{navItems}
					<li>
						<a href={links.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
							{t('site.nav.resume')}
						</a>
					</li>
					<li>
						<LanguageToggle />
					</li>
				</ul>

				<div className="nav-mobile-controls">
					<LanguageToggle />
					<button
						type="button"
						className="menu-btn"
						aria-label={open ? t('site.nav.closeMenu') : t('site.nav.openMenu')}
						aria-expanded={open}
						onClick={() => setOpen((v) => !v)}
					>
						{open ? <X size={22} /> : <Menu size={22} />}
					</button>
				</div>
			</nav>

			{open && (
				<ul className="nav-mobile container">
					{navItems}
					<li>
						<a href={links.resume} target="_blank" rel="noopener noreferrer" className="nav-link">
							{t('site.nav.resume')}
						</a>
					</li>
				</ul>
			)}
		</header>
	);
};
