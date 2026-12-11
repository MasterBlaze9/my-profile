import { useTranslation } from 'react-i18next';
import { getSiteContent } from '../data/siteContent';

export const useContent = () => {
	const { i18n } = useTranslation();
	return getSiteContent(i18n.language.startsWith('pt') ? 'pt' : 'en');
};
