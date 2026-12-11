import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { SiteProject } from '../../types/SiteContent';
import { GithubIcon } from '../ui/BrandIcons';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { useContent } from '../useContent';

const ProjectLinks = ({ project }: { project: SiteProject }) => {
	const { t } = useTranslation();
	return (
		<div className="project-links">
			{project.demo && (
				<a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
					{t('site.projects.demo')} <ArrowUpRight size={16} aria-hidden />
				</a>
			)}
			<a href={project.source} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
				<GithubIcon size={16} /> {t('site.projects.code')}
			</a>
		</div>
	);
};

const Tags = ({ tags }: { tags: string[] }) => (
	<ul className="tags">
		{tags.map((tag) => (
			<li key={tag} className="chip">
				{tag}
			</li>
		))}
	</ul>
);

const ProjectImage = ({ project }: { project: SiteProject }) => {
	const { t } = useTranslation();
	return (
		<div className="project-image">
			<img src={project.image} alt={t('site.projects.screenshot', { name: project.name })} loading="lazy" />
		</div>
	);
};

export const Projects = () => {
	const { t } = useTranslation();
	const projects = useContent().projects;
	const [featured, ...rest] = projects;
	const entryNo = (i: number) => String(projects.length - i).padStart(3, '0');

	return (
		<Section id="projects" eyebrow={t('site.projects.eyebrow')} title={t('site.projects.title')} intro={t('site.projects.intro')}>
			<Reveal as="article" className="card project-featured">
				<ProjectImage project={featured} />
				<div className="project-body">
					<p className="log-meta">
						<span>{t('site.projects.entry')} {entryNo(0)}</span>
						<span className="stamp">{t('site.projects.featured')}</span>
					</p>
					<h3 className="project-title project-title-lg">{featured.name}</h3>
					<p className="muted">{featured.description}</p>
					<Tags tags={featured.tags} />
					<ProjectLinks project={featured} />
				</div>
			</Reveal>

			<div className="project-grid">
				{rest.map((project, i) => (
					<Reveal as="article" key={project.name} delay={i * 90} className="card project-card">
						<ProjectImage project={project} />
						<div className="project-body">
							<p className="log-meta">
								<span>{t('site.projects.entry')} {entryNo(i + 1)}</span>
							</p>
							<h3 className="project-title">{project.name}</h3>
							<p className="muted grow">{project.description}</p>
							<Tags tags={project.tags} />
							<ProjectLinks project={project} />
						</div>
					</Reveal>
				))}
			</div>
		</Section>
	);
};
