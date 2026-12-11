import { About } from './site/sections/About';
import { Contact } from './site/sections/Contact';
import { Footer } from './site/sections/Footer';
import { Hero } from './site/sections/Hero';
import { Navbar } from './site/sections/Navbar';
import { Projects } from './site/sections/Projects';
import { Skills } from './site/sections/Skills';

export default function App() {
	return (
		<>
			<Navbar />
			<main>
				<Hero />
				<Projects />
				<Skills />
				<About />
				<Contact />
			</main>
			<Footer />
		</>
	);
}
