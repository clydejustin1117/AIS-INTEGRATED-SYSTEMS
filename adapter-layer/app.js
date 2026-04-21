import express from "express";
import 'dotenv/config.js';



import authRoutes from "./routes/AuthRoutes.js";
//intialize express app
const app = express();



app.use(express.json());
//this is used to log the req on the console
app.use((req, res, next) =>{
    console.log(req.path, req.method);
    next();
})

try {
    app.listen(process.env.PORT || 4000, () => {
        console.log(`Listening to port ${process.env.PORT || 4000}...`);    
    });
} catch(e){
    console.log(e);
}


app.use('/auth', authRoutes);
// app.get('/james', async (request, response) => {
//     response.status(200).json({message: 'Hello, James Reyes!'});
// });

