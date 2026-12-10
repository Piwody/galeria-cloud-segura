function LogoFlor({ size, color }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 30 30"
            fill="none"
            aria-hidden="true"
            style={{ color: color }}
        >
            <path
                d="M15 15C10.5 9.5 12 2.75 15 2C18 2.75 19.5 9.5 15 15ZM15 15C18.8375 9.025 25.725 8.3625 27.3625 10.9875C27.575 14.0625 21.625 17.575 15 15ZM15 15C21.875 16.8 24.625 23.15 22.6375 25.5125C19.775 26.675 14.5875 22.1 15 15ZM15 15C15.4125 22.1 10.225 26.675 7.3625 25.5125C5.375 23.15 8.125 16.8 15 15ZM15 15C8.375 17.575 2.425 14.0625 2.6375 10.9875C4.275 8.3625 11.1625 9.025 15 15Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M15 17C16.1046 17 17 16.1046 17 15C17 13.8954 16.1046 13 15 13C13.8954 13 13 13.8954 13 15C13 16.1046 13.8954 17 15 17Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="2"
            />
        </svg>
    );
}

export default LogoFlor;
