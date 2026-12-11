import { useTranslation } from 'react-i18next';

/** A small hand-drawn style chart of the route Viseu → Lisboa. Positions are stylised, not to scale. */
export const RouteMap = () => {
	const { t } = useTranslation();
	return (
		<figure className="route-card" aria-label={t('site.hero.route')}>
			<figcaption className="route-head">
				<span>{t('site.hero.route')}</span>
				<span>N ↑</span>
			</figcaption>
			<svg viewBox="0 0 320 300" className="route-svg" role="img" aria-hidden="true">
				<defs>
					<pattern id="chart-grid" width="20" height="20" patternUnits="userSpaceOnUse">
						<path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity="0.08" />
					</pattern>
				</defs>
				<rect width="320" height="300" fill="url(#chart-grid)" />
				{/* coastline, loosely */}
				<path className="route-coast" d="M40 0 C 52 40, 30 70, 44 110 S 58 170, 36 210 S 50 260, 30 300" />
				<path className="route-line" d="M232 62 C 210 110, 180 120, 160 150 S 110 200, 82 226" />
				<circle className="route-port" cx="232" cy="62" r="6" />
				<circle className="route-port is-current" cx="82" cy="226" r="7" />
				<circle className="route-pulse" cx="82" cy="226" r="7" />
				<text x="220" y="52" textAnchor="end" className="route-label">Viseu</text>
				<text x="220" y="68" textAnchor="end" className="route-coord">40.66°N 7.91°W</text>
				<text x="98" y="236" className="route-label">Lisboa</text>
				<text x="98" y="252" className="route-coord">38.72°N 9.14°W</text>
				<text x="186" y="136" className="route-note">2020–24 · Deloitte</text>
				<text x="132" y="192" className="route-note">2026 · act digital</text>
			</svg>
			<div className="route-foot">
				<span>{t('site.hero.from')}: Viseu</span>
				<span>{t('site.hero.to')}: Lisboa</span>
			</div>
		</figure>
	);
};
