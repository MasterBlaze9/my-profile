import { useTranslation } from 'react-i18next';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { useContent } from '../useContent';

export const About = () => {
	const { t } = useTranslation();
	const { about, interests, timeline } = useContent();

	return (
		<Section id="about" eyebrow={t('site.about.eyebrow')} title={t('site.about.title')}>
			<div className="about-grid">
				<Reveal>
					<div className="about-text">
						{about.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
					<h3 className="eyebrow interests-title">{t('site.about.offDuty')}</h3>
					<ul className="interests">
						{interests.map((item) => (
							<li key={item.title} className="card interest">
								<p className="card-title">{item.title}</p>
								<p className="muted small">{item.text}</p>
							</li>
						))}
					</ul>
				</Reveal>

				<Reveal delay={120}>
					<h3 className="eyebrow">{t('site.about.journey')}</h3>
					<ol className="timeline">
						{timeline.map((item) => (
							<li key={item.title}>
								<span aria-hidden className="timeline-dot" />
								<p className="timeline-date">{item.date}</p>
								<p className="timeline-title">{item.title}</p>
								<p className="muted">{item.place}</p>
								<p className="muted small timeline-text">{item.text}</p>
							</li>
						))}
					</ol>
				</Reveal>
			</div>
		</Section>
	);
};
