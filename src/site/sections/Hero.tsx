import { ArrowDown, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { links } from '../../data/siteContent';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { RouteMap } from '../ui/RouteMap';
import { useContent } from '../useContent';

export const Hero = () => {
	const { t } = useTranslation();
	const content = useContent();
	const today = new Date().toISOString().slice(0, 10);

	return (
		<section id="top" className="hero">
			<div className="container hero-inner">
				<div className="hero-copy">
					<p className="log-meta hero-in">
						<span>{t('site.hero.log')}</span>
						<span>{t('site.hero.entry')} · {today}</span>
					</p>
					<h1 className="hero-title hero-in" style={{ animationDelay: '80ms' }}>
						{content.hero.greeting}
						<br />
						<em>{content.hero.tagline}</em>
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
				<div className="hero-in hero-map" style={{ animationDelay: '320ms' }}>
					<RouteMap />
				</div>
			</div>
		</section>
	);
};
