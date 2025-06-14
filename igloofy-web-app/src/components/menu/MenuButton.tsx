import React from "react";

interface MenuButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const MenuButton: React.FC<MenuButtonProps> = (props) => {
    return (
        <div className="inline relative">
            <button
                type="button"
                className={`inline-flex items-center relative pr-3 rounded-full ${
                    props.className ?? ""
                }`}
                {...props}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    role="presentation"
                    focusable="false"
                    style={{
                        display: "block",
                        fill: "none",
                        height: "30px",
                        width: "30px",
                        stroke: "var(--igloo-soft-black)",
                        strokeWidth: 3,
                        overflow: "visible",
                    }}
                >
                    <g fill="none" fillRule="nonzero">
                        <path d="m2 16h28"></path>
                        <path d="m2 24h28"></path>
                        <path d="m2 8h28"></path>
                    </g>
                </svg>
            </button>
        </div>
    );
};

export default MenuButton;
