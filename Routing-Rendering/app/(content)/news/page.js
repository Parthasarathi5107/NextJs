// "use client";

import NewsList from '@/components/news-list';
// import { useEffect, useState } from 'react';

//client side
// export default function NewsPage() {

//   const [error, setError] = useState();
//   const [isLoading, setIsLoading] = useState(false);
//   const [news, setNews] = useState();

// useEffect(() => {
//   async function fetchNews() {
//     setIsLoading(true);
//     const response = await fetch('http://localhost:8000/news');

//     if(!response.ok){
//       setError('Failed to fetch news.');
//       setIsLoading(false);
//     }

//     const news = await response.json();
//     setIsLoading(false);
//     setNews(news);
//   }

//   fetchNews();
// }, []);

// if(isLoading) {
//   return <p>Loading...</p>;
// }

// if(error) {
//   return <p>{error}</p>;
// }

// let newsContent;

// if(news) {
//   newsContent = <NewsList news={news} />
// }

//   return (
//     <>
//       <h1>News Page</h1>
//       {newsContent}
//     </>
//   );
// }

//server side
export default async function NewsPage() {

const response = await fetch('http://localhost:8000/news');

if(!response.ok) {
  throw new Error('Failed to fetch news.');
}

const news = await response.json();

  return (
    <>
      <h1>News Page</h1>
      <NewsList news={news} />
    </>
  );
}