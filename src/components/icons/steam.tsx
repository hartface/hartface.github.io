import { siSteam } from "simple-icons";

export const SteamIcon = () => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="21"
			height="21"
			viewBox="0 0 24 24"
			className="text-secondaryDarker group-hover:text-secondary hover:text-secondary duration-200 mt-0.5"
		>
			<title>Steam Icon</title>
			<path fill="currentColor" d={siSteam.path} />
		</svg>
	);
};
