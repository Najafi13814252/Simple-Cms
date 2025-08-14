import { Icon } from "@iconify/react";

const Header = () => {
    return (
        <>
            <header className="flex justify-between items-center mb-12 text-gray-800">
                <div className="flex items-center gap-2">
                    <Icon className="text-5xl text-blue-500" icon="solar:user-circle-bold-duotone" />
                    <div className="flex flex-col gap-1">
                        <span className="text-lg">امیرحسین نجفی فرد</span>
                        <span className="text-sm text-gray-500">برنامه‌نویس فرانت‌اند</span>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <form className="bg-white p-2 rounded-xl">
                        <input className="outline-none w-64" type="text" placeholder="جست و جو کنید..."/>
                        <button className="text-white bg-blue-900 px-4 py-1 rounded-lg hover:bg-blue-950 duration-200 cursor-pointer">جست و جو</button>
                    </form>
                    <button className="button p-3">
                        <Icon className="text-xl" icon="solar:bell-outline" />
                    </button>
                    <button className="button p-3">
                        <Icon className="text-xl" icon="solar:sun-linear" />
                    </button>
                </div>
            </header>
        </>
    );
}

export default Header;