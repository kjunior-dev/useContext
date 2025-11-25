import Link from "next/link";

export function Navbar(){
    return(
        <nav>
            <ul className='flex gap-8 bg-black/80 p-4'>
                <li className='p-2 hover:bg-white hover:text-black rounded'>
                    <Link href="/">Home</Link>
                </li>
                <li className='p-2 hover:bg-white hover:text-black rounded'>
                    <Link href="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    )
}