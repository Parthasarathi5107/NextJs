import classes from './loading.module.css';

export default function MealsLoadingPage() {
  return (
    <main>
      <p className={classes.loading}>
        Loading Meals...
      </p>
    </main>
  );
}  