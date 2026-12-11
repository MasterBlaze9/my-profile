import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

type RevealProps = {
	as?: ElementType;
	delay?: number;
	className?: string;
	children: ReactNode;
	[key: string]: unknown;
};

/** Fades its children in the first time they scroll into view. */
export const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children, ...rest }: RevealProps) => {
	const ref = useRef<HTMLElement>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.12 },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const style: CSSProperties = { transitionDelay: `${delay}ms` };

	return (
		<Tag ref={ref} className={`reveal${visible ? ' is-visible' : ''} ${className}`.trim()} style={style} {...rest}>
			{children}
		</Tag>
	);
};
