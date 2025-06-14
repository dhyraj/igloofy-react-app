const UserProfile = () => {
  return (
    <div className="block relative px-3 rounded-full">
      <button
        type="button"
        className="inline-block p-2 rounded-full relative transition-transform duration-200 hover:scale-110"
      >
        <div className="flex items-center h-5">
          <div className="_xpkakx ">
            <svg
              viewBox="0 0 500 500"
              xmlns="http://www.w3.org/2000/svg"
              role="presentation"
              focusable="false"
              style={{
                display: "block",
                height: "30px",
                width: "30px",
                fill: "currentcolor",
              }}
            >
              <path
                color="#2d2d2d"
                d="m248 448c58.7 0 111.3-26.6 146.5-68.2-18.8-35.4-55.6-59.8-98.5-59.8-2.4 0-4.8.4-7.1 1.1-12.9 4.2-26.6 6.9-40.9 6.9s-27.9-2.7-40.9-6.9c-2.3-.7-4.7-1.1-7.1-1.1-42.9 0-79.7 24.4-98.5 59.8 35.2 41.6 87.8 68.2 146.5 68.2zm0-344c-48.6 0-88 39.4-88 88s39.4 88 88 88 88-39.4 88-88-39.4-88-88-88zm0-96c137 0 248 111 248 248s-111 248-248 248-248-111-248-248 111-248 248-248z"
              ></path>
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
};

export default UserProfile;
