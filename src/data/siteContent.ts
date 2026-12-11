import type { Language, SiteContent } from '../types/SiteContent';

const base = import.meta.env.BASE_URL;

export const links = {
	email: 'ruinunoss@gmail.com',
	github: 'https://github.com/MasterBlaze9',
	linkedin: 'https://www.linkedin.com/in/rui-sim%C3%B5es-0001441b7/',
	resume: `${base}Resume.pdf`,
	photo: `${base}rui.webp`,
	podcast: 'https://open.spotify.com/show/5qrJIU6xOkt6yhxnkNLQi7',
};

const projectMeta = {
	jobTracker: {
		name: 'Job Tracker',
		tags: ['Next.js', 'TypeScript', 'MongoDB', 'Better Auth', 'Tailwind'],
		image: `${base}projects/job-tracker.png`,
		source: 'https://github.com/MasterBlaze9/job-application-tracker',
		demo: 'https://job-application-tracker-rho-one.vercel.app/',
	},
	techHaven: {
		name: 'Tech Haven',
		tags: ['Python', 'Django', 'PostgreSQL', 'MongoDB'],
		image: `${base}projects/tech-haven.png`,
		source: 'https://github.com/MasterBlaze9/Tech-Haven',
	},
	localCompass: {
		name: 'Local Compass',
		tags: ['Java', 'Spring Boot', 'PostgreSQL', 'JavaScript'],
		image: `${base}projects/local-compass.png`,
		source: 'https://github.com/MasterBlaze9/localCompass',
	},
	wizardBattle: {
		name: 'Wizard Battle',
		tags: ['Java', 'SimpleGraphics', 'Apache Ant'],
		image: `${base}projects/wizard-battle.png`,
		source: 'https://github.com/MasterBlaze9/wizzard-battle',
	},
};

const skillGroups = {
	languages: ['TypeScript', 'JavaScript', 'Java', 'Python', 'HTML', 'CSS'],
	frontend: ['React', 'React Native', 'Next.js', 'Tailwind'],
	backend: ['Spring Boot', 'Node.js', 'Django', 'PostgreSQL', 'SQL Server', 'MongoDB'],
	tools: ['OutSystems', 'Git', 'Microsoft Dataverse', 'Power Apps'],
};

const en: SiteContent = {
	name: 'Rui Simões',
	role: 'Software Engineer',
	location: 'Lisbon, Portugal',
	hero: {
		greeting: "Hi, I'm Rui.",
		tagline: 'I build web & mobile apps.',
		intro:
			'Software engineer in Lisbon, originally from Viseu. Four years building low-code apps at Deloitte, now focused on frontend with React and TypeScript.',
	},
	projects: [
		{
			...projectMeta.jobTracker,
			description:
				'A Kanban-style tracker for job applications. Boards, columns and drag-and-drop cards keep every application in view, behind user accounts.',
		},
		{
			...projectMeta.techHaven,
			description:
				'A manufacturing platform that runs a supply chain end to end: component orders, live warehouse stock and production lines, on PostgreSQL and MongoDB.',
		},
		{
			...projectMeta.localCompass,
			description: 'A community web app where neighbours share events, posts and reports.',
		},
		{
			...projectMeta.wizardBattle,
			description: 'A two-player Java duel: wizards cast spells, grab power-ups and fight until one is left.',
		},
	],
	skills: [
		{ title: 'Languages', items: skillGroups.languages },
		{ title: 'Frontend & mobile', items: skillGroups.frontend },
		{ title: 'Backend & data', items: skillGroups.backend },
		{ title: 'Platforms & tools', items: skillGroups.tools },
	],
	about: [
		"I'm Rui, a software engineer from Viseu, now living in Lisbon. I like engineering done well, new ideas and learning by building.",
		'I spent four years at Deloitte, through the BrightStart programme, building OutSystems apps for very different clients. Today my focus is frontend, with React and TypeScript, while staying comfortable on the backend.',
	],
	interests: [
		{ title: 'Running', text: 'Clearing my head one kilometre at a time.' },
		{ title: 'Books', text: 'Always one on the go.' },
		{ title: 'Games & anime', text: 'Card games, video games and a good story arc.' },
	],
	timeline: [
		{ kind: 'work', date: '2025', title: 'React Native Developer', place: 'Findmore Solutions', text: 'A React Native app integrated with Microsoft services: Dataverse, authentication and Power Apps.' },
		{ kind: 'work', date: '2020 – 2024', title: 'Low-code Developer', place: 'Deloitte · BrightStart', text: 'Traditional, Reactive and Mobile OutSystems apps across many domains, in Scrum teams.' },
		{ kind: 'study', date: '2020 – 2025', title: 'Computer Science', place: 'ESTGV', text: 'Higher Technical Course (CTeSP) in Web and Mobile Development, then a Bachelor’s degree, studied alongside work. Finished in 2025.' },
	],
};

const pt: SiteContent = {
	name: 'Rui Simões',
	role: 'Software Engineer',
	location: 'Lisboa, Portugal',
	hero: {
		greeting: 'Olá, sou o Rui.',
		tagline: 'Construo apps web e mobile.',
		intro:
			'Software engineer em Lisboa, natural de Viseu. Quatro anos a desenvolver apps low-code na Deloitte, agora focado em frontend com React e TypeScript.',
	},
	projects: [
		{
			...projectMeta.jobTracker,
			description:
				'Um tracker de candidaturas a emprego em estilo Kanban. Quadros, colunas e cartões com drag-and-drop mantêm todas as candidaturas à vista, com contas de utilizador.',
		},
		{
			...projectMeta.techHaven,
			description:
				'Uma plataforma de produção que gere a cadeia de abastecimento de ponta a ponta: encomendas de componentes, stock em armazém em tempo real e linhas de produção, com PostgreSQL e MongoDB.',
		},
		{
			...projectMeta.localCompass,
			description: 'Uma app web comunitária onde vizinhos partilham eventos, publicações e ocorrências.',
		},
		{
			...projectMeta.wizardBattle,
			description: 'Um duelo para dois jogadores em Java: feiticeiros lançam feitiços, apanham power-ups e lutam até restar um.',
		},
	],
	skills: [
		{ title: 'Linguagens', items: skillGroups.languages },
		{ title: 'Frontend e mobile', items: skillGroups.frontend },
		{ title: 'Backend e dados', items: skillGroups.backend },
		{ title: 'Plataformas e ferramentas', items: skillGroups.tools },
	],
	about: [
		'Sou o Rui, software engineer natural de Viseu e a viver em Lisboa. Gosto de engenharia bem feita, de ideias novas e de aprender a construir.',
		'Passei quatro anos na Deloitte, através do programa BrightStart, a desenvolver apps OutSystems para clientes muito diferentes. Hoje o meu foco é frontend, com React e TypeScript, sem perder o à-vontade no backend.',
	],
	interests: [
		{ title: 'Corrida', text: 'Para arrumar as ideias, um quilómetro de cada vez.' },
		{ title: 'Livros', text: 'Há sempre um a meio.' },
		{ title: 'Jogos e anime', text: 'Jogos de cartas, videojogos e um bom arco narrativo.' },
	],
	timeline: [
		{ kind: 'work', date: '2025', title: 'React Native Developer', place: 'Findmore Solutions', text: 'Uma app React Native integrada com serviços Microsoft: Dataverse, autenticação e Power Apps.' },
		{ kind: 'work', date: '2020 – 2024', title: 'Low-code Developer', place: 'Deloitte · BrightStart', text: 'Apps OutSystems Traditional, Reactive e Mobile em vários domínios, em equipas Scrum.' },
		{ kind: 'study', date: '2020 – 2025', title: 'Engenharia Informática', place: 'ESTGV', text: 'CTeSP em Desenvolvimento Web e Mobile, seguido de Licenciatura, em paralelo com o trabalho. Concluído em 2025.' },
	],
};

export const getSiteContent = (language: Language): SiteContent => (language === 'pt' ? pt : en);
