import { ArrowUpRight, Briefcase, GraduationCap, Mic } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { links } from '../../data/siteContent';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { useContent } from '../useContent';

const lanes = [
	{ kind: 'work', Icon: Briefcase },
	{ kind: 'study', Icon: GraduationCap },
] as const;

export const About = () => {
	const { t } = useTranslation();
	const { about, interests, timeline, stamps, name, role } = useContent();

	return (
		<Section id="about" eyebrow={t('site.about.eyebrow')} title={t('site.about.title')}>
			<div className="about-grid">
				<Reveal>
					<div className="crew-card">
						<img src={links.photo} alt={t('site.about.photoAlt')} className="crew-photo" width={160} height={160} loading="lazy" />
						<dl className="crew-data">
							<p className="log-meta">
								<span>{t('site.about.crew')}</span>
							</p>
							<p className="crew-name">{name}</p>
							<p className="muted">{role}</p>
							<div className="crew-rows">
								<div>
									<dt>{t('site.about.homePort')}</dt>
									<dd>Viseu</dd>
								</div>
								<div>
									<dt>{t('site.about.base')}</dt>
									<dd>Lisboa</dd>
								</div>
							</div>
						</dl>
					</div>

					<div className="about-text">
						{about.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
				</Reveal>

				<Reveal delay={120}>
					<h3 className="eyebrow">{t('site.about.offDuty')}</h3>
					<ul className="interests">
						{interests.map((item) => (
							<li key={item.title} className="card interest">
								<p className="card-title">{item.title}</p>
								<p className="muted small">{item.text}</p>
							</li>
						))}
					</ul>

					<a href={links.podcast} target="_blank" rel="noopener noreferrer" className="card podcast">
						<span className="podcast-icon" aria-hidden>
							<Mic size={22} />
						</span>
						<span className="podcast-body">
							<span className="card-title">{t('site.about.podcastTitle')}</span>
							<span className="muted small">{t('site.about.podcastText')}</span>
						</span>
						<span className="podcast-cta">
							{t('site.about.listen')} <ArrowUpRight size={16} aria-hidden />
						</span>
					</a>
				</Reveal>

			</div>

			<Reveal className="route">
				<h3 className="eyebrow">{t('site.about.journey')}</h3>
				<div className="route-lanes">
					{lanes.map((lane) => (
						<div key={lane.kind} className={`lane lane-${lane.kind}`}>
							<p className="lane-title">
								<lane.Icon size={18} aria-hidden /> {t(`site.about.${lane.kind}`)}
							</p>
							<ol className="timeline">
								{timeline
									.filter((item) => item.kind === lane.kind)
									.map((item) => (
										<li key={item.title}>
											<span aria-hidden className="timeline-dot" />
											<p className="timeline-date">{item.date}</p>
											<p className="timeline-title">{item.title}</p>
											<p className="muted">{item.place}</p>
											{item.text && <p className="muted small timeline-text">{item.text}</p>}
										</li>
									))}
							</ol>
						</div>
					))}
				</div>
			</Reveal>

			<Reveal className="stamps-wrap">
				<h3 className="eyebrow">{t('site.about.stamps')}</h3>
				<p className="muted stamps-intro">{t('site.about.stampsIntro')}</p>
				<ul className="stamps">
					{stamps.map((stamp) => (
						<li key={stamp.title} className="stamp-cert">
							<span className="stamp-label">
								{t('site.about.certified')}
								{stamp.year && ` · ${stamp.year}`}
							</span>
							<span className="stamp-title">{stamp.title}</span>
							{stamp.issuer && <span className="stamp-issuer">{stamp.issuer}</span>}
						</li>
					))}
				</ul>
			</Reveal>
		</Section>
	);
};
