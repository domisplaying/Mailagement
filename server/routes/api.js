const express = require('express');
const router = express.Router();

// declare axios for making http requests
const axios = require('axios');
const API = 'https://jsonplaceholder.typicode.com';

// get API listing
router.get('/', (req, res) => {
    res.send('api works');
});
const MongoClient = require('mongodb').MongoClient;
const ObjectId = require('mongodb').ObjectId;
var db;
MongoClient.connect('mongodb+srv://test1:testone1@fwebcluster.8dhmji6.mongodb.net/Mailagement?retryWrites=true&w=majority', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}, (err, database) => {
    if (err) return console.log(err);
    db = database.db('Mailagement');
});

//get stock
router.route('/stocks').get(function (req, res) {
    db.collection('stocks').find().toArray(function (err, results) {
        if (err) return console.log(err);
        console.log(results);
        res.send(results);
    });
});

//get specific stock
router.route('/stocks/:_id').get(function (req, res) {
    db.collection('stocks').find({"_id": ObjectId(req.params._id) }).toArray(function (err, results) {
        if (err) return console.log(err);
        console.log(results);
        res.send(results);
    });
});

// create new stock
router.route('/stocks').post(function (req, res) {
    db.collection('stocks').insertOne(req.body, (err, results) => {
        if (err) return console.log(err);
        console.log('saved to database');
        res.send(results);
    });
});

// update stock
router.route('/stocks/:_id').put(function (req, res) {
    db.collection('stocks').updateOne({ "_id": ObjectId(req.params._id) }, {
        $set: req.body
    }, (err, results) => {
        res.send(results);
    });
});

// delete stock
router.route('/stocks/:_id').delete(function (req, res) {
    db.collection('stocks').deleteOne({ "_id": ObjectId(req.params._id) }, (err,
        results) => {
        res.send(results);
    });
});

module.exports = router;