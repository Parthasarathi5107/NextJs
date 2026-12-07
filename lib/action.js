'use server'; //creates a server action that executes on the server
import { saveMeal } from './meals';
import { redirect } from 'next/navigation';

function isInvalidMeal (text) {
    return !text || text.trim() === '';
}

 export async function shareMeal(prevState,formData) {
 
   const meal = {
     title: formData.get('title'),
     summary: formData.get('summary'),
     instructions: formData.get('instructions'),
     creator: formData.get('name'),
     creator_email: formData.get('email'),
     image: formData.get('image')
   }

   if (isInvalidMeal(meal.title) || isInvalidMeal(meal.summary) || isInvalidMeal(meal.instructions) || isInvalidMeal(meal.creator) || isInvalidMeal(meal.creator_email) || !meal.creator_email.includes('@') || !meal.image || meal.image.size === 0) {
     return {
    message: 'Invalid input.'
   }
   }

   await saveMeal(meal);
   revalidatePath('/meals'); //revalidates the meals page to show the newly added meal
//    revalidatiePath('/', 'layout'); //revalidates all the pages in the layout
   redirect('/meals'); //redirects the user to the meals page after the meal is saved
 }