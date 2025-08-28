import React from "react";
import {siteName, uavList} from "../../../constants";

export const Header: React.FC = () => {
    return (
        <header className="fixed top-0 left-0 z-50 flex h-28 w-full items-center justify-center px-4">
            <div className="flex w-[1000px] text-lg items-center justify-between">
                <div
                    id="header-left"
                    className="relative px-4 py-1 rounded-full"
                >
                    <a href="/">{siteName}</a>
                </div>
                <nav
                    id="header-right"
                    className="relative flex gap-4 px-4 py-1 rounded-full"
                >
                    {uavList.map((list) => (
                        <li key={list.id} className="list-none">
                            <a href={list.link}>{list.name}</a>
                        </li>
                    ))}
                </nav>
            </div>
        </header>
    );
};
