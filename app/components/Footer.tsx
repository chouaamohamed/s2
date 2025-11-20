import Link from "next/link";
import {type ReactNode} from "react"

type FooterProps={
    href : string
    children : ReactNode
}

function Footer(props: FooterProps){
    return (
        <li className="text-white hover:text-red-500">
            <Link href={props.href}>{props.children}</Link>
        </li>
    )
}

export default function Page() {
  return (
        <nav className="bg-gray-500 dark:bg-gray-900">
        <ul>
            
            <Footer href="A">A</Footer>
            <Footer href="B">B</Footer>
            <p className="text-white">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Necessitatibus expedita, quod deserunt ab ratione consequatur provident repellendus ad porro cumque nihil aperiam quae nobis numquam dolorum nostrum sint accusamus libero!</p>
        </ul>
        </nav>
  )
}