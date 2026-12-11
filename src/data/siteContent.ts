import type { Language, SiteContent } from '../types/SiteContent';

const base = import.meta.env.BASE_URL;

export const links = {
	email: 'ruinunoss@gmail.com',
	github: 'https://github.com/MasterBlaze9',
	linkedin: 'https://www.linkedin.com/in/ruissimoes',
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
	languages: ['TypeScript', 'JavaScript', 'Java', 'Python', 'SQL', 'HTML', 'CSS'],
	frontend: ['React', 'React Native', 'Next.js', 'Redux', 'MUI', 'Tailwind', 'Micro Frontends', 'Design Systems'],
	backend: ['Spring', 'Node.js', 'Django', 'REST APIs', 'PostgreSQL', 'SQL Server', 'MongoDB'],
	tools: ['Git', 'Docker', 'OutSystems', 'Microsoft Dataverse', 'Microsoft Entra ID'],
};

const en: SiteContent = {
	name: 'Rui Simões',
	role: 'Full Stack Developer',
	location: 'Lisbon, Portugal',
	hero: {
		greeting: "Hi, I'm Rui.",
		tagline: 'I build web & mobile apps.',
		intro:
			'Full stack developer at act digital in Lisbon, originally from Viseu. I went from a laboratory bench to software, and today I build React front ends, from design systems to micro-frontends.',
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
		"I'm Rui, from Viseu and now in Lisbon. My first job was in a laboratory, running analyses. In 2020 I changed course: I started studying web and mobile development and joined Deloitte as a developer, both at the same time.",
		'Since then I have built OutSystems apps at Deloitte, a React Native app at Findmore, and today, at act digital, the front end of a financial crime platform, where I led the move to micro-frontends and built its design system. I care about clean, scalable code and interfaces everyone can use.',
	],
	interests: [
		{ title: 'Running', text: 'Clearing my head one kilometre at a time.' },
		{ title: 'Books', text: 'Always one on the go.' },
		{ title: 'Games & anime', text: 'Card games, video games and a good story arc.' },
	],
	timeline: [
		{ kind: 'work', date: 'Apr 2026 – now', title: 'Full Stack Developer', place: 'act digital · Lisbon', text: 'Core features of a financial crime (FinCrime) platform. Led the move from a monolith to micro-frontends and built a design system and shared component library.' },
		{ kind: 'work', date: 'Feb – Jun 2025', title: 'React Native Developer', place: 'Findmore Solutions · Viseu', text: 'A React Native app integrated with Microsoft services: Dataverse, Entra ID authentication and Power Apps.' },
		{ kind: 'work', date: '2020 – 2024', title: 'Developer', place: 'Deloitte Portugal · Viseu', text: 'Four years of OutSystems apps (Traditional, Reactive and Mobile) across many domains, in Scrum teams. Joined through the BrightStart programme, studying at the same time.' },
		{ kind: 'work', date: '2017 – 2020', title: 'Laboratory Technician', place: 'Fresenius Kabi (Labesfal) · ALS Portugal', text: 'Where it started: laboratory analyses, before switching to software.' },
		{ kind: 'study', date: 'Sep – Dec 2025', title: 'Full-Stack Programming Bootcamp', place: 'Code for All_', text: 'An intensive full-stack bootcamp.' },
		{ kind: 'study', date: '2022 – 2025', title: 'Bachelor’s in Computer Science', place: 'Polytechnic Institute of Viseu' },
		{ kind: 'study', date: '2020 – 2022', title: 'Higher Technical Course in Web and Mobile Development', place: 'Polytechnic Institute of Viseu' },
		{ kind: 'study', date: '2014 – 2017', title: 'Vocational Course in Laboratory Analysis', place: 'Escola Secundária de Tondela' },
	],
	stamps: [
		{ title: 'Associate Reactive Developer', issuer: 'OutSystems' },
		{ title: 'Full-Stack Programming Bootcamp', issuer: 'Code for All_', year: '2025' },
		{ title: 'Software Architecture: Domain-Driven Design', issuer: 'LinkedIn Learning' },
		{ title: 'Learning Docker', issuer: 'LinkedIn Learning' },
		{ title: 'Docker: Your First Project', issuer: 'LinkedIn Learning' },
	],
};

const pt: SiteContent = {
	name: 'Rui Simões',
	role: 'Full Stack Developer',
	location: 'Lisboa, Portugal',
	hero: {
		greeting: 'Olá, sou o Rui.',
		tagline: 'Construo apps web e mobile.',
		intro:
			'Full stack developer na act digital, em Lisboa, natural de Viseu. Passei da bancada de laboratório para o software e hoje construo frontends em React, de design systems a micro-frontends.',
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
		'Sou o Rui, de Viseu e agora em Lisboa. O meu primeiro trabalho foi num laboratório, a fazer análises. Em 2020 mudei de rumo: comecei a estudar desenvolvimento web e mobile e entrei na Deloitte como developer, as duas coisas ao mesmo tempo.',
		'Desde então desenvolvi apps OutSystems na Deloitte, uma app React Native na Findmore e hoje, na act digital, o frontend de uma plataforma de combate ao crime financeiro, onde liderei a passagem para micro-frontends e criei o design system. Gosto de código limpo e escalável e de interfaces que todos consigam usar.',
	],
	interests: [
		{ title: 'Corrida', text: 'Para arrumar as ideias, um quilómetro de cada vez.' },
		{ title: 'Livros', text: 'Há sempre um a meio.' },
		{ title: 'Jogos e anime', text: 'Jogos de cartas, videojogos e um bom arco narrativo.' },
	],
	timeline: [
		{ kind: 'work', date: 'abr 2026 – atual', title: 'Full Stack Developer', place: 'act digital · Lisboa', text: 'Funcionalidades centrais de uma plataforma de combate ao crime financeiro (FinCrime). Liderei a migração de monólito para micro-frontends e criei um design system e uma biblioteca de componentes partilhada.' },
		{ kind: 'work', date: 'fev – jun 2025', title: 'React Native Developer', place: 'Findmore Solutions · Viseu', text: 'Uma app React Native integrada com serviços Microsoft: Dataverse, autenticação Entra ID e Power Apps.' },
		{ kind: 'work', date: '2020 – 2024', title: 'Developer', place: 'Deloitte Portugal · Viseu', text: 'Quatro anos de apps OutSystems (Traditional, Reactive e Mobile) em vários domínios, em equipas Scrum. Entrei pelo programa BrightStart, a estudar ao mesmo tempo.' },
		{ kind: 'work', date: '2017 – 2020', title: 'Técnico de Laboratório', place: 'Fresenius Kabi (Labesfal) · ALS Portugal', text: 'Onde tudo começou: análises laboratoriais, antes de mudar para o software.' },
		{ kind: 'study', date: 'set – dez 2025', title: 'Bootcamp de Programação Full-Stack', place: 'Code for All_', text: 'Um bootcamp intensivo de desenvolvimento full-stack.' },
		{ kind: 'study', date: '2022 – 2025', title: 'Licenciatura em Engenharia Informática', place: 'Instituto Politécnico de Viseu' },
		{ kind: 'study', date: '2020 – 2022', title: 'CTeSP em Desenvolvimento Web e Dispositivos Móveis', place: 'Instituto Politécnico de Viseu' },
		{ kind: 'study', date: '2014 – 2017', title: 'Curso Profissional de Análises Laboratoriais', place: 'Escola Secundária de Tondela' },
	],
	stamps: [
		{ title: 'Associate Reactive Developer', issuer: 'OutSystems' },
		{ title: 'Full-Stack Programming Bootcamp', issuer: 'Code for All_', year: '2025' },
		{ title: 'Software Architecture: Domain-Driven Design', issuer: 'LinkedIn Learning' },
		{ title: 'Learning Docker', issuer: 'LinkedIn Learning' },
		{ title: 'Docker: Your First Project', issuer: 'LinkedIn Learning' },
	],
};

export const getSiteContent = (language: Language): SiteContent => (language === 'pt' ? pt : en);
