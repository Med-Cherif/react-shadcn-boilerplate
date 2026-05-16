import {
  LuRocket,
  LuPackage,
  LuLayoutDashboard,
  LuFolderInput,
  LuHopOff,
  LuWrench,
  LuPalette,
  LuType,
  LuRuler,
} from "react-icons/lu";
import type { NavLinksGroup } from "../types/nav.types";
import { pathnames } from "./pathnames.data";

export const navLinksGroups: NavLinksGroup[] = [
  {
    label: "Getting Started",
    links: [
      {
        label: "Introduction",
        href: "/getting-started/introduction",
        Icon: LuRocket,
      },
      {
        label: "Installation",
        href: "/getting-started/installation",
        Icon: LuRocket,
      },
      {
        label: "Project Structure",
        href: "/getting-started/project-structure",
        Icon: LuRocket,
      },
    ],
  },

  {
    label: "Components",
    links: [
      {
        label: "Button",
        href: pathnames.button,
        Icon: LuPackage,
      },
      {
        label: "Badge",
        href: "/components/badge",
        Icon: LuPackage,
      },
      {
        label: "Card",
        href: "/components/card",
        Icon: LuPackage,
      },
      {
        label: "Dialog",
        href: "/components/dialog",
        Icon: LuPackage,
      },
      {
        label: "Alert Dialog",
        href: "/components/alert-dialog",
        Icon: LuPackage,
      },
      {
        label: "Data Table",
        href: "/components/data-table",
        Icon: LuPackage,
      },
      {
        label: "Stepper",
        href: "/components/stepper",
        Icon: LuPackage,
      },
      {
        label: "Statistics",
        href: "/components/statistics",
        Icon: LuPackage,
      },
    ],
  },

  {
    label: "Forms",
    links: [
      {
        label: "Input",
        href: "/forms/input",
        Icon: LuFolderInput,
      },
      {
        label: "Select",
        href: "/forms/select",
        Icon: LuFolderInput,
      },
      {
        label: "Checkbox",
        href: "/forms/checkbox",
        Icon: LuFolderInput,
      },
      {
        label: "Radio",
        href: "/forms/radio",
        Icon: LuFolderInput,
      },
      {
        label: "Textarea",
        href: "/forms/textarea",
        Icon: LuFolderInput,
      },
      {
        label: "Form Validation",
        href: "/forms/validation",
        Icon: LuFolderInput,
      },
    ],
  },

  {
    label: "Layout",
    links: [
      {
        label: "Container",
        href: "/layout/container",
        Icon: LuLayoutDashboard,
      },
      {
        label: "Grid",
        href: "/layout/grid",
        Icon: LuLayoutDashboard,
      },
      {
        label: "Stack",
        href: "/layout/stack",
        Icon: LuLayoutDashboard,
      },
      {
        label: "Sidebar Layout",
        href: "/layout/sidebar",
        Icon: LuLayoutDashboard,
      },
    ],
  },

  {
    label: "Hooks",
    links: [
      {
        label: "useToggle",
        href: "/hooks/use-toggle",
        Icon: LuHopOff,
      },
      {
        label: "useDebounce",
        href: "/hooks/use-debounce",
        Icon: LuHopOff,
      },
      {
        label: "useLocalStorage",
        href: "/hooks/use-local-storage",
        Icon: LuHopOff,
      },
      {
        label: "useOutsideClick",
        href: "/hooks/use-outside-click",
        Icon: LuHopOff,
      },
    ],
  },

  {
    label: "Utilities",
    links: [
      {
        label: "Class Names",
        href: "/utils/class-names",
        Icon: LuWrench,
      },
      {
        label: "Debounce",
        href: "/utils/debounce",
        Icon: LuWrench,
      },
      {
        label: "Format Date",
        href: "/utils/format-date",
        Icon: LuWrench,
      },
      {
        label: "Storage",
        href: "/utils/storage",
        Icon: LuWrench,
      },
    ],
  },

  {
    label: "Design System",
    links: [
      {
        label: "Colors",
        href: "/design/colors",
        Icon: LuPalette,
      },
      {
        label: "Typography",
        href: "/design/typography",
        Icon: LuType,
      },
      {
        label: "Spacing",
        href: "/design/spacing",
        Icon: LuRuler,
      },
    ],
  },
];
