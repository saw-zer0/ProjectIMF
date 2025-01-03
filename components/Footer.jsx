import Link from 'next/link'


export default function Footer() {
    return (
        <footer className="bg-[#aedefc] py-6 mt-12">
            <div className="container mx-auto px-4 text-center text-white">
                <p className="text-sm sm:text-base">&copy; 2023 Baby Formula Co. All rights reserved.</p>
                <div className="mt-2 text-sm sm:text-base">
                    <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
                    {' | '}
                    <Link href="/terms" className="hover:underline">Terms of Service</Link>
                </div>
            </div>
        </footer>
    )
}

