import express from 'express';
import dotenv from 'dotenv';
import connectDB from '../chat/src/config/db.js';
import router from './src/routes/agent.route.js';
dotenv.config();

const app = express();
const port = process.env.PORT ; 

app.use(express.json());
app.use("/", router)


app.get('/', (req, res) => {
  res.send('Hello from the AGENT service!');
});

app.listen(port, () => {
  console.log(`AGENT service is running on port ${port}`);
  connectDB()
}); 

