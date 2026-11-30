import { KathyCard, KathyCardList } from "~/app/_components/card/card";
import { KathyQuote } from "~/app/_components/quote/quote";

import { Mus } from "~/app/music";
import { StatusAPI } from "./_components/status/status_api";
import { Suspense } from "react";

export default async function Home() {
	return (
		<KathyCardList>
			<KathyCard>
				<h3>hello!</h3>
				<p>
					hihi im <b>yuzu/katelyn</b>!! i am a self-taught programmer nerd thingy focusing on web dev.
					{' '}i enjoy interacting with music and hope to make my own music app and site someday.
				</p>
				<p>
					im probably known most from <a href="https://bleh.yuzu.pet" target="_blank">
						bleh, my last.fm extension
					</a>. its a passion project and my own interpretation (using what i can){' '}
					to redesign last.fm into what i think it should be.
				</p>
				<p>
					i developed this site myself with inspiration from older blogging sites,{' '}
					i feel we all lost the art of old technology and the look of it all..
				</p>
				<p>
					i try my best and thats the most you should expect from
					people i thinks.. everyone should be kind!!!!!!
				</p>
				<p>
					my socials and stuff are all on the side »
				</p>
				<KathyQuote
					who={{
						avatar: "/avatars/stella.png",
						name: "hazel, my lifelong angel (sis) ♡",
						link: "https://yuzu.pet",
					}}
				>
					kathy, katie, kate, katelyn<br />wateva it is im gonna marry
					her
				</KathyQuote>
			</KathyCard>
			<KathyCard classname="music">
				<h3>listening</h3>
				<p>recent songs i scrobbled..</p>
				<Suspense>
					<Mus />
				</Suspense>
				<a className="more" href="https://last.fm/user/dressupdarling" target="_blank">
					hey! im on last.fm
				</a>
			</KathyCard>
			<KathyCard classname="status">
				<h3>i’m thinking...</h3>
				<Suspense>
					<StatusAPI />
				</Suspense>
				<p>the above is from my <a href="https://status.cafe" target="_blank">status.cafe</a>, it updates without changing the site o.O</p>
			</KathyCard>
		</KathyCardList>
	);
}
