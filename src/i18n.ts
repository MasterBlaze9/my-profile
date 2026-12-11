import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
	en: {
		translation: {
			site: {
				nav: { projects: 'Projects', skills: 'Skills', about: 'About', contact: 'Contact', resume: 'Resume', openMenu: 'Open menu', closeMenu: 'Close menu' },
				hero: { cta: 'See my work' },
				projects: { eyebrow: 'Selected work', title: 'Projects', intro: 'Things I have built on my own time, from full-stack platforms to a small Java game.', featured: 'Featured project', demo: 'Live demo', code: 'Code', screenshot: '{{name}} screenshot' },
				skills: { eyebrow: 'Toolbox', title: 'Skills' },
				about: { eyebrow: 'About me', title: 'A bit about me', journey: 'Journey' },
				contact: {
					eyebrow: 'Contact', title: "Let's talk", intro: "Have a role, a project or just a question? Send me a message and I'll get back to you.",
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
				hero: { cta: 'Ver projetos' },
				projects: { eyebrow: 'Trabalho', title: 'Projetos', intro: 'Coisas que construí no meu tempo livre, de plataformas full-stack a um pequeno jogo em Java.', featured: 'Projeto em destaque', demo: 'Ver demo', code: 'Código', screenshot: 'Captura de ecrã de {{name}}' },
				skills: { eyebrow: 'Ferramentas', title: 'Skills' },
				about: { eyebrow: 'Sobre mim', title: 'Um pouco sobre mim', journey: 'Percurso' },
				contact: {
					eyebrow: 'Contacto', title: 'Vamos falar', intro: 'Tens uma vaga, um projeto ou só uma pergunta? Envia-me uma mensagem e eu respondo.',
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
