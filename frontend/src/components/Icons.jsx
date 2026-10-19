const Svg = ({ children, className = "h-5 w-5", ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

export const NoteIcon = (props) => (
  <Svg {...props}>
    <path d="M6.75 3.75h7.5l3 3v13.5h-10.5z" />
    <path d="M14.25 3.75v3h3" />
    <path d="M9.75 11h4.5M9.75 14.5h4.5M9.75 18h2.75" />
  </Svg>
);

export const SearchIcon = (props) => (
  <Svg {...props}>
    <circle cx="10.75" cy="10.75" r="6.25" />
    <path d="m15.5 15.5 4.25 4.25" />
  </Svg>
);

export const PlusIcon = (props) => (
  <Svg {...props}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export const PencilIcon = (props) => (
  <Svg {...props}>
    <path d="M4 20h4L18.5 9.5a2.12 2.12 0 0 0-3-3L5 17v3z" />
    <path d="m13.5 8.5 3 3" />
  </Svg>
);

export const TrashIcon = (props) => (
  <Svg {...props}>
    <path d="M4 7h16" />
    <path d="M9 7V4.75h6V7" />
    <path d="m6.5 7 .9 12.25h9.2L17.5 7" />
    <path d="M10 11v4.5M14 11v4.5" />
  </Svg>
);

export const LogoutIcon = (props) => (
  <Svg {...props}>
    <path d="M15 4.75h3.25v14.5H15" />
    <path d="m10 8-4 4 4 4" />
    <path d="M6 12h9.5" />
  </Svg>
);

export const MenuIcon = (props) => (
  <Svg {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const CloseIcon = (props) => (
  <Svg {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
);

export const MailIcon = (props) => (
  <Svg {...props}>
    <rect x="3.25" y="5.25" width="17.5" height="13.5" rx="2.25" />
    <path d="m4.5 7 7.5 5.5L19.5 7" />
  </Svg>
);

export const LockIcon = (props) => (
  <Svg {...props}>
    <rect x="4.75" y="10.25" width="14.5" height="9.5" rx="2.25" />
    <path d="M8.25 10.25V8a3.75 3.75 0 0 1 7.5 0v2.25" />
    <path d="M12 14.25v1.75" />
  </Svg>
);

export const UserIcon = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="8.25" r="3.5" />
    <path d="M5.25 19.25a6.75 6.75 0 0 1 13.5 0" />
  </Svg>
);

export const EyeIcon = (props) => (
  <Svg {...props}>
    <path d="M2.75 12S6.25 6.25 12 6.25 21.25 12 21.25 12 17.75 17.75 12 17.75 2.75 12 2.75 12Z" />
    <circle cx="12" cy="12" r="2.75" />
  </Svg>
);

export const EyeOffIcon = (props) => (
  <Svg {...props}>
    <path d="M4.5 4.5 19.5 19.5" />
    <path d="M9.9 5.05A9.6 9.6 0 0 1 12 4.75c5.75 0 9.25 5.75 9.25 5.75a15.6 15.6 0 0 1-2.55 3.15" />
    <path d="M6.2 7.15A15.9 15.9 0 0 0 2.75 12s3.5 5.75 9.25 5.75c1.2 0 2.3-.25 3.3-.65" />
    <path d="M10.35 10.35a2.75 2.75 0 0 0 3.8 3.8" />
  </Svg>
);

export const AlertIcon = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.75v5M12 16.25h.01" />
  </Svg>
);

export const CheckIcon = (props) => (
  <Svg {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const ArrowRightIcon = (props) => (
  <Svg {...props}>
    <path d="M4.5 12h15" />
    <path d="m14 6.5 5.5 5.5-5.5 5.5" />
  </Svg>
);

export const SparkleIcon = (props) => (
  <Svg {...props}>
    <path d="M12 3.5c.55 4.55 2.95 6.95 7.5 7.5-4.55.55-6.95 2.95-7.5 7.5-.55-4.55-2.95-6.95-7.5-7.5 4.55-.55 6.95-2.95 7.5-7.5Z" />
    <path d="M18.5 16.5c.25 2 1.25 3 3.25 3.25-2 .25-3 1.25-3.25 3.25-.25-2-1.25-3-3.25-3.25 2-.25 3-1.25 3.25-3.25Z" />
  </Svg>
);

export const LoaderIcon = ({ className = "h-4 w-4 animate-spin", ...props }) => (
  <Svg className={className} {...props}>
    <path d="M12 3.25a8.75 8.75 0 1 0 8.75 8.75" />
  </Svg>
);
