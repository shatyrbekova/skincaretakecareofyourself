import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Link e router che mantengono la lingua nell'URL.
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
