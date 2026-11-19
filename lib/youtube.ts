// Greenway's YouTube Shorts (the weekly educational series), read from YouTube's public
// RSS feed so new Shorts show up on the site without any manual updates.
export const YOUTUBE_CHANNEL_ID='UCCQ9tJftzwtapZjM3hJU7_w';
export const YOUTUBE_CHANNEL_URL='https://youtube.com/@GreenwaysAthleticFieldServices';
// "UUSH" + channel id (minus "UC") is the channel's Shorts-only upload playlist.
const SHORTS_FEED=`https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${YOUTUBE_CHANNEL_ID.slice(2)}`;
const CHANNEL_FEED=`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

export type Short={id:string;title:string;description:string;published:string};

const decode=(s:string)=>s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const tag=(xml:string,name:string)=>decode(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1]?.trim()||'');

function parse(xml:string,shortsOnly:boolean):Short[]{
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(m=>m[1])
    .filter(e=>!shortsOnly||/href="https:\/\/www\.youtube\.com\/shorts\//.test(e))
    .map(e=>({id:tag(e,'yt:videoId'),title:tag(e,'title'),description:tag(e,'media:description'),published:tag(e,'published')}))
    .filter(s=>s.id&&s.title);
}

async function feed(url:string){
  const r=await fetch(url,{next:{revalidate:3600}});
  if(!r.ok)throw new Error(`YouTube feed ${r.status}`);
  return r.text();
}

export async function getShorts():Promise<Short[]>{
  try{const s=parse(await feed(SHORTS_FEED),false);if(s.length)return s}catch(e){console.error('[GREENWAY SHORTS FEED]',e)}
  // Fallback: the full channel feed, keeping only entries that link to /shorts/.
  try{return parse(await feed(CHANNEL_FEED),true)}catch(e){console.error('[GREENWAY CHANNEL FEED]',e);return []}
}
