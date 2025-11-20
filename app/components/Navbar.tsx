import Link from "next/link";
import {type ReactNode} from "react"

type NavLinkProps={
    href : string
    children : ReactNode
}

function NavLink(props: NavLinkProps){
    return (
        <li className="text-white hover:text-red-500 flex items-center justify-center">
            <Link href={props.href}>{props.children}</Link>
        </li>
    )
}

export default function Page() {
  return (
        <nav className="bg-linear-to-r from-gray-500 to-zinc-300">
        <ul>
            <NavLink href="./CV">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <NavLink href="#contact2">Contact2</NavLink>
        </ul>
        </nav>
  )
}