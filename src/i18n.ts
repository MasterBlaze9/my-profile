import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
	en: {
		translation: {
			site: {
				nav: { projects: 'Projects', skills: 'Skills', about: 'About', contact: 'Contact', resume: 'Resume', openMenu: 'Open menu', closeMenu: 'Close menu' },
				hero: { cta: 'Read the log', log: "Rui's Logbook", entry: 'Log entry', route: 'Route so far', from: 'Departure', to: 'Current port' },
				projects: { eyebrow: 'Log · 01', title: 'What I built', intro: 'Every project is an entry in the log: what I set out to build, what I used and where it ended up.', featured: 'Latest entry', entry: 'Entry', demo: 'Live demo', code: 'Code', screenshot: '{{name}} screenshot' },
				skills: { eyebrow: 'Log · 02', title: 'On board' },
				about: { eyebrow: 'Log · 03', title: 'The captain', journey: 'The route', work: 'Professional', study: 'Academic', stamps: 'Passport stamps', stampsIntro: 'Certifications and courses collected along the way.', certified: 'Certified', offDuty: 'Off duty', crew: 'Crew card', homePort: 'Home port', base: 'Based in', photoAlt: 'Portrait of Rui Simões', podcastTitle: 'Diário de Bordo do Rui', podcastText: 'My podcast, on Spotify. Same name, same spirit as this site.', listen: 'Listen on Spotify' },
				contact: {
					eyebrow: 'Log · 04', title: 'Send a signal', intro: "Have a role, a project or just a question? Send me a message and I'll get back to you.",
					name: 'Name', namePlaceholder: 'Your name', email: 'Email', emailPlaceholder: 'you@example.com', message: 'Message', messagePlaceholder: 'What would you like to talk about?',
					send: 'Send message', sending: 'Sending…', sent: "Thanks! I'll get back to you soon.", failed: 'Something went wrong. Please try again or email me.',
					errors: { name: 'Please tell me your name.', email: 'Please enter a valid email address.', message: 'Please write a short message.' },
				},
				footer: { top: 'Back to top' },
			},
			language: 'Language',
		},
	},
	pt: {
		translation: {
			site: {
				nav: { projects: 'Projetos', skills: 'Skills', about: 'Sobre mim', contact: 'Contacto', resume: 'CV', openMenu: 'Abrir menu', closeMenu: 'Fechar menu' },
				hero: { cta: 'Ler o diário', log: 'Diário de Bordo do Rui', entry: 'Entrada', route: 'Rota até agora', from: 'Partida', to: 'Porto atual' },
				projects: { eyebrow: 'Diário · 01', title: 'O que construí', intro: 'Cada projeto é uma entrada no diário: o que quis construir, com o quê e onde chegou.', featured: 'Última entrada', entry: 'Entrada', demo: 'Ver demo', code: 'Código', screenshot: 'Captura de ecrã de {{name}}' },
				skills: { eyebrow: 'Diário · 02', title: 'A bordo' },
				about: { eyebrow: 'Diário · 03', title: 'O capitão', journey: 'A rota', work: 'Profissional', study: 'Académico', stamps: 'Carimbos no passaporte', stampsIntro: 'Certificações e cursos recolhidos pelo caminho.', certified: 'Certificado', offDuty: 'Fora de serviço', crew: 'Ficha de tripulante', homePort: 'Porto de origem', base: 'Base', photoAlt: 'Retrato do Rui Simões', podcastTitle: 'Diário de Bordo do Rui', podcastText: 'O meu podcast, no Spotify. O mesmo nome e o mesmo espírito deste site.', listen: 'Ouvir no Spotify' },
				contact: {
					eyebrow: 'Diário · 04', title: 'Envia um sinal', intro: 'Tens uma vaga, um projeto ou só uma pergunta? Envia-me uma mensagem e eu respondo.',
					name: 'Nome', namePlaceholder: 'O teu nome', email: 'Email', emailPlaceholder: 'tu@exemplo.com', message: 'Mensagem', messagePlaceholder: 'Sobre o que queres falar?',
					send: 'Enviar mensagem', sending: 'A enviar…', sent: 'Obrigado! Respondo em breve.', failed: 'Algo correu mal. Tenta outra vez ou envia-me um email.',
					errors: { name: 'Diz-me o teu nome.', email: 'Introduz um email válido.', message: 'Escreve uma mensagem curta.' },
				},
				footer: { top: 'Voltar ao topo' },
			},
			language: 'Idioma',
		},
	},
} as const;

const LANGUAGE_KEY = 'portfolio-language';

const initialLanguage = (): 'en' | 'pt' => {
	const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(LANGUAGE_KEY) : null;
	if (saved === 'en' || saved === 'pt') return saved;
	return typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
};

i18n.on('languageChanged', (lng) => {
	document.documentElement.lang = lng;
	try {
		localStorage.setItem(LANGUAGE_KEY, lng);
	} catch {
		// storage can be unavailable (private mode); the choice just isn't remembered
	}
});

i18n.use(initReactI18next).init({
	resources,
	lng: initialLanguage(),
	fallbackLng: 'en',
	interpolation: { escapeValue: false },
});

export default i18n;
