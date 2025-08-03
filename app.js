const express = require('express');
const app = express();
const path = require('path');

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// routes
const indexRouter = require('./routes/index');
app.use('/', indexRouter);

module.exports = app;
