import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type SectionProps = {
	id: string;
	eyebrow: string;
	title: string;
	intro?: string;
	children: ReactNode;
};

export const Section = ({ id, eyebrow, title, intro, children }: SectionProps) => (
	<section id={id} className="section">
		<Reveal>
			<p className="eyebrow">{eyebrow}</p>
			<h2 className="section-title">{title}</h2>
			{intro && <p className="section-intro">{intro}</p>}
		</Reveal>
		<div className="section-body">{children}</div>
	</section>
);
