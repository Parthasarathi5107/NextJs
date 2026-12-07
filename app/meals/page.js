import Link from 'next/link';
import classes from './page.module.css';
import MealsGrid from '@/components/meals/meals-grid';
import getMeals from '@/lib/meals';
import { Suspense } from 'react';

export const metadata = {
  title: 'All Meals',
  description: 'Browse and discover delicious meals shared by our food-loving community.',
};

function Meals() {
const meals = getMeals(); // Fetch meals from the database using the getMeals function

return <MealsGrid meals={meals} />
}

export default function MealsPage() {


  return (
    <>
    <header className={classes.header}>
      <h1>Delicious meals, created <span className={classes.highlight}>by you</span></h1>
      <p>Choose your favorite meal from our broad selection of available meals and enjoy a delicious lunch or dinner at home.</p>
      <p className={classes.cta}>
        <Link href="/meals/share">Share Your Favorite Recipe</Link>
      </p>
    </header>
    <main className={classes.main}>
      <Suspense fallback={<p className={classes.loading}>Loading Meals...</p>}>
        <Meals />
      </Suspense>
    </main>
    </>
  );
}