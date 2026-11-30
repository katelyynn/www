import { api } from "~/trpc/server";
import { KathyRecord, KathyRecordList } from "~/app/_components/record/record";

import type { RecordItem } from "~/app/_components/record/record";
import { KathyCard } from "../_components/card/card";

export async function Mus() {
	const collection = await api.discogs.getMusicCollection(
		{ username: "longsocks", page: 1 },
	);

	if (!collection) {
		return <div className="alert">no data available</div>;
	}

	const cds = collection.collection.filter((record) => record.cd == true);
	const vinyls = collection.collection.filter((record) => record.cd == false);

	return (
		<>
			<KathyCard>
				<h3>my music collection</h3>
				<p>separated into vinyls and cds, collected over multiple years somehow.. the little boxes below some are notes written by me.</p>
			</KathyCard>
			<KathyCard>
				<h3>vinyls</h3>
				<p>rly flashy and big so they're cool to collect, but im scared of breaking them</p>
				<KathyRecordList>
					{vinyls.map((record: RecordItem, i: number) => (
						<KathyRecord
							key={i}
							id={record.id}
							title={record.title}
							year={record.year}
							avatar={record.avatar}
							formats={record.formats}
							artists={record.artists}
							cd={record.cd}
							notes={record.notes}
						/>
					))}
				</KathyRecordList>
			</KathyCard>
			<KathyCard>
				<h3>cds</h3>
				<p>my preferred format for collecting music, a lot less fragile and cooler</p>
				<KathyRecordList>
					{cds.map((record: RecordItem, i: number) => (
						<KathyRecord
							key={i}
							id={record.id}
							title={record.title}
							year={record.year}
							avatar={record.avatar}
							formats={record.formats}
							artists={record.artists}
							cd={record.cd}
							notes={record.notes}
						/>
					))}
				</KathyRecordList>
			</KathyCard>
		</>
	);
}
