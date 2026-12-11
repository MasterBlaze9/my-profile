import { ArrowDown, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { links } from '../../data/siteContent';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { useContent } from '../useContent';

export const Hero = () => {
	const { t } = useTranslation();
	const content = useContent();

	return (
		<section id="top" className="hero">
			<div aria-hidden className="hero-glow" />
			<div aria-hidden className="hero-grid" />

			<div className="container hero-inner">
				<p className="eyebrow hero-in">
					{content.role} · {content.location}
				</p>
				<h1 className="hero-title hero-in" style={{ animationDelay: '80ms' }}>
					{content.hero.greeting}
					<br />
					<span className="text-gradient">{content.hero.tagline}</span>
				</h1>
				<p className="hero-intro hero-in" style={{ animationDelay: '160ms' }}>
					{content.hero.intro}
				</p>

				<div className="hero-actions hero-in" style={{ animationDelay: '240ms' }}>
					<a href="#projects" className="btn btn-primary">
						{t('site.hero.cta')} <ArrowDown size={18} aria-hidden />
					</a>
					<a href={links.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
						<FileText size={18} aria-hidden /> {t('site.nav.resume')}
					</a>
					<a href={links.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
						<GithubIcon />
					</a>
					<a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
						<LinkedinIcon />
					</a>
				</div>
			</div>
		</section>
	);
};
