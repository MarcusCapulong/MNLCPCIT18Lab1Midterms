const express = require('express');
const app = express();


let students = [
    { id: 1, firstname: 'Merak', lastname: 'Jabari', course: 'BSIT', year_level: 2, section: 'A', gender: 'Male' },
    { id: 2, firstname: 'Mizar', lastname: 'Mallory', course: 'BSCS', year_level: 3, section: 'B', gender: 'Male' },
    { id: 3, firstname: 'Mirzam', lastname: 'Jensen', course: 'BSIS', year_level: 1, section: 'A', gender: 'Female' }
];

const studentRoutes = require('./routes/student');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorhandler');

app.use(express.json());
app.use(logger);

app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Express');
});

app.use((req, res) => {
    res.status(404).json({
        message: 'Route Not Found'
    });
});     
  
 

app.use(errorHandler);




app.listen(3000, () => {
  console.log('Server running in port 3000');
});