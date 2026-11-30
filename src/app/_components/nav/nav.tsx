"use client";

import React from "react";
import styles from "./nav.module.css";

import { usePathname } from "next/navigation";
import { KathyClicky } from "../clicky/clicky";
import { Badge } from "../badge/badge";
import {
	IconBriefcaseFilled,
	IconClefStaff,
	IconCrop,
	IconHeart,
	IconHeartFilled,
	IconMeteorFilled,
	IconNotebook,
} from "@tabler/icons-react";

import Link from "next/link";

export const KathyNav = () => {
	const route = usePathname();

	const links = {
		lastfm: "dressupdarling",
		discogs: "longsocks",
		github: "katelyynn",
		aoty: "clairedoll",
		anilist: "rizukyun",
		rym: "kateshapedbox",
		modrinth: "kate",
		rec: "miku",
		twitter: "yuzusister"
	};

	return (
		<>
			<div className={styles.side}>
				<nav className={styles.nav}>
					<h2>explore</h2>
					<h4>main pages</h4>
					<ul>
						<NavItem link="/">
							me!
						</NavItem>
						<NavItem link="/work">
							projects
						</NavItem>
						<NavItem link="/mus">
							music
						</NavItem>
						<NavItem link="/diary">
							diary
						</NavItem>
						<NavItem link="/sponsor">
							sponsor
						</NavItem>
					</ul>
					<h4>tools</h4>
					<ul>
						<NavItem link="/crop">
							crop
						</NavItem>
					</ul>
				</nav>
				<nav className={`${styles.nav}`}>
					<h2>socials</h2>
					<h4>music ♪</h4>
					<ul>
						<NavItem
							link={`https://last.fm/user/${links.lastfm}`}
							external
						>
							last.fm
						</NavItem>
						<NavItem
							link={`https://www.discogs.com/user/${links.discogs}/collection`}
							external
						>
							discogs
						</NavItem>
						<NavItem
							link={`https://record.club/${links.rec}`}
							external
						>
							record.club
						</NavItem>
					</ul>
					<h4>coding</h4>
					<ul>
						<NavItem
							link={`https://github.com/${links.github}`}
							external
						>
							github
						</NavItem>
						<NavItem
							link={`https://modrinth.com/user/${links.modrinth}`}
							external
						>
							modrinth
						</NavItem>
					</ul>
					<h4>media</h4>
					<ul>
						<NavItem
							link={`https://anilist.co/user/${links.anilist}`}
							external
						>
							anilist
						</NavItem>
					</ul>
					<h4>etc.</h4>
					<ul>
						<NavItem
							link={`https://twitter.com/${links.twitter}`}
							external
						>
							tweet tweet
						</NavItem>
					</ul>
				</nav>
				<nav className={`${styles.nav}`}>
					<h2>badges</h2>
					<div className="badges">
						<Badge
							url="https://yuzu.pet/8831.png"
							src="/8831.png"
							alt="yuzu.pet (here!)"
						/>
						<Badge
							url="https://paige.moe"
							src="https://paige.moe/88x31.gif"
							alt="paige!!"
						/>
						<Badge
							url="https://nin0.dev"
							src="https://files.nin0.dev/88x31.png"
							alt="nina!!"
						/>
						<Badge src="/sm.jpg" alt="sm" />
						<Badge src="/darwin.gif" alt="sm" />
						<Badge src="/apple.gif" alt="sm" />
					</div>
					<div className={styles.badgePlaceholder}>
						<span className={styles.badgeTop}>+ yours!</span>
						if we talk we can trade badges :3
					</div>
				</nav>
			</div>
		</>
	);
};

interface NavItemProps {
	link: string;
	external?: boolean;
	children: React.ReactNode;
}

function NavItem({
	link,
	external = false,
	children,
}: NavItemProps) {
	if (external) {
		return (
			<li className={styles.item}>
				<a className={styles.link} href={link}>
					{children}
				</a>
			</li>
		);
	}

	return (
		<li className={styles.item}>
			<Link className={styles.link} href={link}>
				{children}
			</Link>
		</li>
	);
}

/*

<nav className={`card side ${styles.nav}`}>
			<h2>social:</h2>
			<KathyClicky cloak="tab" colour="social" link="https://last.fm/user/clairedoll" elem="a">
				last.fm <i>@clairedoll</i>
			</KathyClicky>
			<KathyClicky cloak="tab" colour="social" link="https://www.discogs.com/user/longsocks/collection" elem="a">
				discogs <i>@longsocks</i>
			</KathyClicky>
			<KathyClicky cloak="tab" colour="social" link="https://github.com/katelyynn" elem="a">
				github <i>@katelyynn</i>
			</KathyClicky>
			<KathyClicky cloak="tab" colour="social" link="https://www.albumoftheyear.org/user/clairedoll/" elem="a">
				aoty <i>@clairedoll</i>
			</KathyClicky>
			<KathyClicky cloak="tab" colour="social" link="https://anilist.co/user/rizukyun/" elem="a">
				anilist <i>@rizukyun</i>
			</KathyClicky>
			<KathyClicky cloak="tab" colour="social" link="https://rateyourmusic.com/~kateshapedbox" elem="a">
				rym <i>@kateshapedbox</i>
			</KathyClicky>
			<h2>badges:</h2>
			<div className="badges">
				<Badge url="https://katelyn.moe/8831.png" src="/8831.png" alt="katelyn.moe - add my badge!!" />
				<Badge url="https://hazey.moe" src="https://hazey.moe/banner.png" alt="hazey my lovely wife" />
				<Badge url="https://kyu.re" iframe="https://kyu.re/button.min.html" alt="kyure" />
				<img src='/sm.jpg' alt='sm' />
				<img src='/darwin.gif' alt='darwin' />
				<img src='/apple.gif' alt='apple' />
			</div>
			<div className={styles.extra}>
				made with love by me, 2025
			</div>
		</nav> */
