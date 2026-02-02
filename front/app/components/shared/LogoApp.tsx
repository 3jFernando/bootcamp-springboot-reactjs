import Link from "next/link";

export const LogoApp = () => {
    return (
        <Link href="/">
            <img
                src="https://soluquim.mejoraysoluciones.com/images/logo-soluquim-color-gray-sm.webp"
                alt="Vercel logo"
                width={120}
            />
        </Link>
    );
}