import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/skills">Skills</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/hobbies">Hobbies</Link>
      <Link href="/education">Education</Link>
      <Link href="/achievements">Awards</Link>
      <Link href="/resume">Resume</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/gallery">Gallery</Link>
    </nav>
  );
}