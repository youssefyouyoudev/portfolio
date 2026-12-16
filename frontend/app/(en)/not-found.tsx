import Link from "next/link";
import {Brand} from "@/components/layout/Navbar";
import {ThemeToggle} from "@/components/ui/ThemeToggle";
export default function NotFound(){
return <main className="yy-site" lang="en"><div className="yy-container"><header className="yy-nav-inner"><Link href="/"><Brand/></Link><ThemeToggle/></header><section className="yy-final"><div><p className="yy-eyebrow">404</p><h1>Page not found</h1><p>Explore the portfolio or get in touch.</p><Link className="yy-button" href="/">Go Home</Link> <Link className="yy-button" href="/projects">View Projects</Link> <Link className="yy-button" href="/contact">Contact Me</Link></div></section></div></main>
}