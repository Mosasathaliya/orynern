import { backendUrl } from './config';

async function getData() {
  const res = await fetch(backendUrl);
  // Recommendation: handle errors
  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error('Failed to fetch data');
  }
  return res.text();
}

export default async function Page() {
  const data = await getData();

  return <div dangerouslySetInnerHTML={{ __html: data }} />;
}