// Every /api/* request on Vercel runs the Express app from ../server: the same
// code local dev and Docker run, compiled to server/dist by the build command
// in vercel.json. Set SPOONACULAR_API_KEY in the Vercel project's environment.
import { app } from '../../server/dist/app.js';

export default app;
