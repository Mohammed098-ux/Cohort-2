// 1. Application Layer (This page)
// 2. Routing Layer 
// 3. Controllers layer
// 4. Model Layer (schema)


// API for pet Shelter Business Logic

const express = require('express');
const cors = require('cors');
const petRoutes = require('./routes/petRoutes'); 

const app = express();
app.use(express.json());
app.use(cors());



app.use('/pets',petRoutes);



app.listen(3000, () => {
    console.log("Server is running on port 3000");
});