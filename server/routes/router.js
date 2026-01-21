const express = require('express');

const route = express.Router();

const services = require('../services/render');
const controller = require('../controller/controller');

// @description Root Route
// @method GET /
route.get('/', services.homeRoutes); // calling homeRoutes function from services/render.js

// @description Add Users
// @method GET /add-user
route.get('/add-user', services.add_user);

// @description Update Users
// @method GET /update-user
route.get('/update-user', services.update_user);

// API
route.post('/api/users', controller.create);
route.get('/api/users', controller.find);
route.put('/api/users/:id', controller.update);
route.delete('/api/users/:id', controller.delete);



module.exports = route; // exporting route constant to use in server.js