import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import MenuButton from "../../components/menu/MenuButton";
import Logo from "../../components/logo/Logo";
import UserProfile from "../../components/userProfile/UserProfile";

const supportEnabled = false;
const navigationItems = [
    { name: "Flatmates", href: "/flatmates", enabled: true },
    { name: "Flats", href: "/flats", enabled: true },
    { name: "Mates", href: "/mates", enabled: false },
    { name: "About", href: "/about", enabled: true },
];

const supportUsSpec = {
    name: "Support",
    href: "/support",
    className: "bg-green-300 hover:bg-green-400",
};

const Navigationbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    useEffect(() => {
        if (!menuOpen) return;
        function handleClickOutside(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [menuOpen]);

    const navigationItem = (item: {
        name: string;
        href: string;
        className?: string;
    }) => {
        const isActive = location.pathname === item.href;
        return (
            <a
                key={item.name}
                className={`inline-block py-2 px-3 rounded-full ${
                    isActive ? "bg-gray-200" : ""
                } ${item.className || "hover:bg-gray-200"}`}
                href={item.href}
            >
                <div className="flex items-center relative cursor-pointer whitespace-nowrap">
                    {item.name}
                </div>
            </a>
        );
    };

    const navigationItemsRow = () => {
        return (
            <div className="flex flex-1 justify-center space-x-5">
                {navigationItems
                    .filter((item) => item.enabled)
                    .map((item) => navigationItem(item))}
            </div>
        );
    };

    return (
        <nav className="w-full flex relative justify-between items-center mx-auto px-3 h-15 sm:px-20 sm:h-20">
            <Logo />
            <div className="hidden md:block">{navigationItemsRow()}</div>

            <div className="hidden md:block">
                <div className="flex items-center space-x-1">
                    {supportEnabled && navigationItem(supportUsSpec)}
                    <UserProfile />
                </div>
            </div>

            <div className="block md:hidden">
                <div className="flex justify-center ">
                    {supportEnabled && navigationItem(supportUsSpec)}
                </div>
            </div>

            <div className="block md:hidden">
                <div ref={menuRef} className="flex items-center relative">
                    <UserProfile />
                    <MenuButton
                        onClick={() => setMenuOpen((open) => !open)}
                        className="ml-2"
                        aria-label="Open menu"
                    />
                    {/* Dropdown menu */}
                    {menuOpen && (
                        <div className="absolute right-0 top-12 bg-white shadow-lg rounded-lg z-50 w-48">
                            <ul className="flex flex-col">
                                {navigationItems
                                    .filter((item) => item.enabled)
                                    .map((item) => (
                                        <li key={item.name}>
                                            <a
                                                href={item.href}
                                                className="block px-4 py-2 hover:bg-gray-100"
                                                onClick={() =>
                                                    setMenuOpen(false)
                                                }
                                            >
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navigationbar;
