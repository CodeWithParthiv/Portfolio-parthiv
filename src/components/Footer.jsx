import { CV_URL, SOCIALS } from "../content";

const PAGES = ["About", "Projects", "Education", "Contact"];
const link = "inline-flex min-h-[2.5rem] items-center text-soft transition-colors hover:text-blue";

const Footer = () => (
  <footer className="wrap pb-10 pt-16">
    <div className="grid gap-10 sm:grid-cols-[2fr_1fr_1fr]">
      <div>
        <p className="text-xl font-semibold tracking-tight">Parthiv Majumdar</p>
        <p className="mt-2 max-w-xs text-soft">AI engineer and freelancer in Chennai, India.</p>
        <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-light mt-5">View CV</a>
      </div>
      <nav aria-label="Footer">
        <p className="font-semibold">Pages</p>
        <ul className="mt-2">
          {PAGES.map((page) => <li key={page}><a href={`/#${page.toLowerCase()}`} className={link}>{page}</a></li>)}
        </ul>
      </nav>
      <div>
        <p className="font-semibold">Elsewhere</p>
        <ul className="mt-2">
          {SOCIALS.map(({ name, url }) => (
            <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className={link}>{name}</a></li>
          ))}
        </ul>
      </div>
    </div>
    <p className="mt-12 border-t border-line pt-6 text-sm text-soft">© {new Date().getFullYear()} Parthiv Majumdar</p>
  </footer>
);

export default Footer;
