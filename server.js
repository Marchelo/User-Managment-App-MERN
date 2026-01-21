// http server
const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const bodyParser = require('body-parser'); // to parse incoming request bodies
const path = require('path'); // to work with file and directory paths
const connectDB = require('./server/database/connection');

const app = express();

dotenv.config({ path: 'config.env' }); // this will load env variables from config.env file
const PORT = process.env.PORT || 8080;

// morgan allows us to log req whenever we make request - log requests
app.use(morgan('tiny'));

// mongodb connection
connectDB();

// parse request to body-parser
app.use(bodyParser.urlencoded({ extended: true }));

// set view engine
app.set('view engine', 'ejs'); 
app.set('views', path.resolve(__dirname, 'views')); // inform express to set that our view engine is ejs

// load assets in https server
app.use('/css', express.static(path.resolve(__dirname, 'assets/css')));
app.use('/img', express.static(path.resolve(__dirname, 'assets/img')));
app.use('/js', express.static(path.resolve(__dirname, 'assets/js')));

// load routers
app.use('/', require('./server/routes/router'));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);  
});
