import { useTranslation } from 'react-i18next';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { useContent } from '../useContent';

export const Skills = () => {
	const { t } = useTranslation();
	const { skills } = useContent();

	return (
		<Section id="skills" eyebrow={t('site.skills.eyebrow')} title={t('site.skills.title')}>
			<div className="skills-grid">
				{skills.map((group, i) => (
					<Reveal key={group.title} delay={i * 80} className="card skills-card">
						<h3 className="card-title">{group.title}</h3>
						<ul className="skills-list">
							{group.items.map((skill) => (
								<li key={skill} className="skill">
									{skill}
								</li>
							))}
						</ul>
					</Reveal>
				))}
			</div>
		</Section>
	);
};
