import { IconType } from "react-icons";
import {
  MdAddBusiness,
  MdBarChart,
  MdDashboard,
  MdList,
} from "react-icons/md";
import { MdCorporateFare } from "react-icons/md";
import { GiTeamUpgrade } from "react-icons/gi";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoIosSettings,
  IoMdArrowDropdown,
  IoMdArrowDropright,
} from "react-icons/io";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SiGoogledataproc } from "react-icons/si";
import { MdGppGood } from "react-icons/md";
import { LiaFileContractSolid } from "react-icons/lia";

const iconSize = 22;

type NavItems = {
  id: number;
  label: string;
  href?: string;
  icon: React.ReactElement<IconType>;
  children?: NavItems[];
};

const navLinks: NavItems[] = [
  {
    id: 1,
    label: "Dashboard",
    href: "/founder/dashboard",
    icon: <MdDashboard size={iconSize} />,
  },
  {
    id: 21,
    label: "My Startups",
    href: "/founder/dashboard/my-startups",
    icon: <MdCorporateFare size={iconSize} />,
    children: [
      {
        id: 211,
        label: "View Startups",
        href: "/founder/dashboard/startups/views", // List of all startups
        icon: <MdList size={iconSize} />,
      },
      {
        id: 212,
        label: "Add New Idea",
        href: "/founder/dashboard/startups/idea", // Page to create a new startup idea
        icon: <MdAddBusiness size={iconSize} />,
      },
    ],
  },
  {
    id: 22,
    label: "Contract ",
    icon: <LiaFileContractSolid size={iconSize} />,
    children: [
      {
        id: 2112,
        label: "Add New Contract",
        href: "/founder/dashboard/contracts/new", // Page to create a new startup idea
        icon: <MdAddBusiness size={iconSize} />,
      },
      {
        id: 2111,
        label: "View Contracts",
        href: "/founder/dashboard/contracts/view",
        icon: <MdList size={iconSize} />,
      },
    ],
  },
  {
    id: 7,
    label: "Team Insights",
    href: '/founder/dashboard/team-insights',
    icon: <MdBarChart size={iconSize} />,
  },
  {
    id: 4,
    label: "Received Applications",
    href: "/founder/dashboard/applications",
    icon: <GiTeamUpgrade size={iconSize} />,
  },
  {
    id: 5,
    label: "Submit Verification",
    href: "/founder/dashboard/verification",
    icon: <MdGppGood size={iconSize} />,
  },
  {
    id: 6,
    label: "Settings",
    href: "/founder/dashboard/settings",
    icon: <IoIosSettings size={iconSize} />,
  },
];

interface ToggleCollapseProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const DashboardSidebar = ({ open, setOpen }: ToggleCollapseProps) => {
  const path = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [dropdownStates, setDropdownStates] = useState<Record<number, boolean>>(
    {}
  );

  const dropDownMenuHandler = (id: number) => {
    console.log(dropdownStates);
    setDropdownStates((prev) => ({
      [id]: !prev[id],
    }));
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
    setDropdownStates({});
    setOpen(!isCollapsed);
  };

  return (
    <div
      className={`${
        isCollapsed ? "w-20 z-50" : "w-72"
      } max-h-screenx bg-background shadow-md z-50 px-2 py-4 transition-all duration-1000 overflow-y-auto overflow-x-hidden`}
    >
      <div className="relative mb-6 flex ml-2">
        <Link
          href="/"
          className={cn("text-2xl font-extrabold flex items-center gap-2")}
        >
          <div className="rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 p-2">
            <SiGoogledataproc size={iconSize} className="text-white" />
          </div>
          <div>
            {!isCollapsed ? (
              <span className="bg-gradient-to-r from-rose-500 to-rose-600 bg-clip-text text-transparent ">
                Talent Bridge
              </span>
            ) : (
              <></>
            )}
          </div>
        </Link>

        <button
          onClick={toggleSidebar}
          className="absolute top-2/4 -right-[20px] -translate-y-1/2 h-[26px] w-[26px] bg-primary text-primary-foreground rounded-full text-center"
        >
          {isCollapsed ? <IoIosArrowForward /> : <IoIosArrowBack />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-grow">
        <ul className="space-y-4">
          {navLinks?.map((item: NavItems) => (
            <li key={item.id}>
              {item.children ? (
                <div className="flex flex-col">
                  <button
                    onClick={() => dropDownMenuHandler(item.id)}
                    className={`flex items-center py-3 px-3 gap-x-5 transition-all  duration-100 rounded-md  text-slate-600`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-5">
                        {item.icon}
                        <span
                          className={`mr-2 text-md font-normal ${
                            isCollapsed
                              ? "w-0 opacity-0 whitespace-nowrap"
                              : "w-auto opacity-100 transition-all 100 whitespace-nowrap"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      {dropdownStates[item.id] ? (
                        <IoMdArrowDropdown className="ml-1" />
                      ) : (
                        <IoMdArrowDropright className="ml-1" />
                      )}
                    </div>
                  </button>
                  {dropdownStates[item.id] && (
                    <div>
                      <ul className="space-y-2 transition-all  duration-100">
                        {item.children.map((subItem) => (
                          <li
                            key={subItem.id}
                            className="pl-11 transition-all  duration-100"
                          >
                            <Link
                              href={subItem.href || ""}
                              className={`${
                                path === subItem.href
                                  ? "bg-primary text-white"
                                  : "text-slate-600"
                              } block items-center py-2 px-3 mx-2 transition-color  duration-100 rounded-md hover:bg-primary hover:text-white`}
                            >
                              {/* Keeps icon centered */}
                              <span
                                className={`text-md font-normal ${
                                  isCollapsed
                                    ? "w-0 opacity-0 whitespace-nowrap"
                                    : "w-auto opacity-100 transition-all 100 whitespace-nowrap"
                                }`}
                              >
                                {subItem.label}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <Link
                    href={item.href || ""}
                    className={`${
                      path === item.href
                        ? "bg-primary text-white"
                        : "text-slate-600"
                    } flex items-center py-3 px-3 gap-x-5 transition-color  duration-300 rounded-md hover:bg-primary hover:text-white`}
                  >
                    <div className="flex items-center justify-center">
                      {item.icon}
                    </div>
                    {/* Keeps icon centered */}
                    <span
                      className={`text-md font-normal ${
                        isCollapsed
                          ? "w-0 opacity-0 whitespace-nowrap"
                          : "w-auto opacity-100 transition-all 600 whitespace-nowrap"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default DashboardSidebar;
