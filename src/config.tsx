import { GithubIcon } from "@/components/icons/github";
import { EmailIcon } from "@/components/icons/email";
import { BlenderIcon } from "@/components/icons/blender";
import { SteamIcon } from "@/components/icons/steam";
import type React from "react";

export type Image = {
	src: string;
	alt?: string;
	caption?: string;
};

export type Social = {
	platform: string;
	link: string;
	icon: React.ReactNode;
};

export type Category = {
	title: string;
	page: string | undefined;
	href: string;
};

export type Meta = {
	title: string;
	description: string;
	image: Image;
};

export type SiteConfig = {
	meta: Meta;
	name: string;
	headshot: string;
	title: string;
	description: string;
	socials: Array<Social>;
	categories: Array<Category>;
};

export const CONFIG: SiteConfig = {
	meta: {
		title: "Hartface",
		description: "This is my corner of the internet.",
		image: {
			src: "/pfp.jpg",
			alt: "Hartface",
		},
	},
	name: "Hartface",
	headshot: "/pfp.jpg",
	title: "Add-on developer & a programmer",
	description: `Blender add-on developer, trusted by thousands of Blender users. Welcome to my little corner of the internet.`,
	socials: [
		{
			platform: "Blender",
			link: "https://extensions.blender.org/author/79342/",
			icon: <BlenderIcon />,
		},
		{
			platform: "GitHub",
			link: "https://github.com/hartface",
			icon: <GithubIcon />,
		},
		{
			platform: "Steam",
			link: "https://steamcommunity.com/id/hartface/",
			icon: <SteamIcon />,
		},
		{
			platform: "Email",
			link: "mailto:hartfacedev@gmail.com",
			icon: <EmailIcon />,
		}
	],
	categories: [
		{
			title: "All",
			page: undefined,
			href: "/posts",
		},
		{
			title: "Changelog",
			page: "changelog",
			href: "/posts/changelog",
		},
	]
};
