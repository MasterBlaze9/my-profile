import { useTranslation } from 'react-i18next';

export const Footer = () => {
	const { t } = useTranslation();
	return (
		<footer className="footer">
			<div className="container footer-inner">
				<p>© {new Date().getFullYear()} Rui Simões</p>
				<a href="#top" className="nav-link">
					{t('site.footer.top')} ↑
				</a>
			</div>
		</footer>
	);
};
