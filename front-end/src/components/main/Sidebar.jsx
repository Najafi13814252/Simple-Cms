import { useState } from "react";
import { Icon } from "@iconify/react";
import { NavLink } from "react-router";


const SideBar = () => {

    const [menus] = useState([
        { id: 1, title: 'صفحه اصلی', icon: 'solar:home-smile-outline', source: '/' },
        { id: 2, title: 'محصولات', icon: 'solar:cart-large-linear', source: '/products' },
        { id: 3, title: 'کامنت‌ها', icon: 'solar:letter-linear', source: '/comments' },
        { id: 4, title: 'کاربران', icon: 'solar:users-group-two-rounded-outline', source: '/users' },
        { id: 5, title: 'سفارشات', icon: 'solar:cart-5-outline', source: '/orders' },
        { id: 6, title: 'تخفیف‌ها', icon: 'solar:ticket-sale-outline', source: '/discounts' }
    ])

    return (
        <>
            <div className="bg-blue-900 w-fit h-screen text-white fixed">
                <h3 className="py-2 px-4 text-xl">به داشبورد خود خوش‌آمدید</h3>
                <hr className="text-gray-500" />
                <aside>
                    <ul className="flex flex-col gap-3">
                        {menus.map(menu => (
                            <li key={menu.id}>
                                <NavLink
                                    to={menu.source}
                                    className={({ isActive }) =>
                                        `flex items-center gap-2 hover:bg-blue-950 px-4 py-3 text-lg duration-200 cursor-pointer 
                                        ${isActive ? "bg-blue-950" : ""}`
                                    }>
                                    <Icon className="text-2xl" icon={menu.icon} />
                                    <span>{menu.title}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </aside>
            </div >
        </>
    );
}

export default SideBar;