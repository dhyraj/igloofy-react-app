import MenuButton from "../../components/menu/MenuButton";
import Logo from "../../components/logo/Logo";
import UserProfile from "../../components/userProfile/UserProfile";

const navigationItems = [
    { name: "Flatmates", href: "/flatmates" },
    { name: "Flats", href: "/flats" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
];

const supportSpecs = {
    name: "Support",
    href: "/support",
    className: "bg-green-300 hover:bg-green-400",
};

const navigationItem = (item: {
    name: string;
    href: string;
    className?: string;
}) => {
    return (
        <a
            key={item.name}
            className={`inline-block py-2 px-3 ${
                item.className || " hover:bg-gray-200"
            } rounded-full`}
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
            {navigationItems.map((item) => navigationItem(item))}
        </div>
    );
};

const Navigationbar = () => {
    return (
        <nav className="w-full flex relative justify-between items-center mx-auto px-3 h-15 sm:px-20 sm:h-20">
            <Logo />
            <div className="hidden md:block">{navigationItemsRow()}</div>

            <div className="hidden md:block">
                <div className="flex items-center">
                    {navigationItem(supportSpecs)}
                    <UserProfile />
                </div>
            </div>

            <div className="block md:hidden">
                <div className="flex justify-center ">
                    {navigationItem(supportSpecs)}
                </div>
            </div>

            <div className="block md:hidden">
                <div className="flex items-center">
                    <UserProfile />
                    <MenuButton />
                </div>
            </div>
        </nav>
    );
};

export default Navigationbar;
