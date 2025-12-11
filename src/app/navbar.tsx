import Link from "next/link";

export default function Navbar (){
    return(
        <nav className="bg-white bg-opacity-20 shadow-md px-4 py-4 flex justify-between items-center font-bold">
            <div className="flex items-center">
                <Link href="/" className="text-blue-500 hover:text-blue-600 mr-4">
                    <img src="/logo.png" alt="logo" className="w-15 h-10" />
                </Link>
                <Link href="/" className="hover:text-blue-600 mr-4">
                    Home
                </Link>
                <Link href="/posts" className="hover:text-blue-600">
                    Posts
                </Link>
            </div>
        </nav>
    )
}