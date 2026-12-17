import {useState} from 'react';

export default function MeetingRecording({cid, kind = 'audio', title = 'Meeting recording'}) {
  const [loaded, setLoaded] = useState(false);
  const validCid = /^(?:Qm[1-9A-HJ-NP-Za-km-z]{44}|b[a-z2-7]{58,127})$/;
  if (!validCid.test(cid ?? '') || !['audio', 'video'].includes(kind)) {
    return <p>No valid public recording was provided.</p>;
  }
  const src = `https://ipfs.io/ipfs/${cid}`;
  const Player = kind;
  return (
    <section aria-label={title}>
      {loaded ? (
        <Player aria-label={title} controls preload="none" src={src} style={{maxWidth: '100%'}}>
          This browser does not support embedded media.
        </Player>
      ) : (
        <button className="button button--secondary" type="button" onClick={() => setLoaded(true)}>
          Load {title.toLowerCase()} from IPFS
        </button>
      )}
      <p><a href={src}>Open recording directly on IPFS</a></p>
    </section>
  );
}
