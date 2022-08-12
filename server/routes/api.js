const express = require('express');
const router = express.Router();

const bcrypt = require('bcryptjs');
const BCRYPT_SALT_ROUNDS = 12;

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

// update stock quantity
router.route('/quantity/:_id').put(function (req, res) {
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

//auth user????
router.route('/authuser').post(function (req, res2) {
    var username = req.body.username;
    var password = req.body.password;
    db.collection('users').findOne({ "username": username }, {
        password: 1, role: 1,
        _id: 0
    }, function (err, result) {
        if (result == null) res2.send([{ "auth": false }]);
        else {
            bcrypt.compare(password, result.password, function (err, res) {
                if (err || res == false) {
                    res2.send([{ "auth": false }]);
                } else {
                    res2.send([{ "auth": true, "role": result.role }]);
                }
            });
        }
    });
});

//get all users
router.route('/users').get(function (req, res) {
    db.collection('users').find().toArray(function (err, results) {
        if (err) return console.log(err);
        console.log(results);
        res.send(results);
    });
});

//get user
router.route('/users').post(function (req, res) {
    var username = req.body.username
    db.collection('users').findOne({"username": username}, 
    function(err, results) {
        if (err) throw err;
        console.log("Results?" + results.toString());
        res.send([results]);
    })
});

//create user
router.route('/reguser').post(function (req, res) {
    var username = req.body.username;
    var password = req.body.password;
    var address = req.body.address;
    var firstName = req.body.firstName;
    var lastName = req.body.lastName;
    var email = req.body.email;
    var role = req.body.role;
    bcrypt.hash(password, BCRYPT_SALT_ROUNDS, function (err, hash) {
        db.collection('users').insertOne({
            "username": username, "password": hash,
            "role": role, "address": address,
            "firstName": firstName, "lastName": lastName,
            "email": email
        }, (err, result) => {
            if (err) return console.log(err)
            console.log('user registered')
            res.send(result);
        });
    });
});

// update user
router.route('/users/:_id').put(function (req, res) {
    db.collection('users').updateOne({ "_id": ObjectId(req.params._id) }, {
        $set: req.body
    }, (err, results) => {
        res.send(results);
    });
});

// update role of user
router.route('/roles/:_id').put(function (req, res) {
    db.collection('users').updateOne({ "_id": ObjectId(req.params._id) }, {
        $set: req.body
    }, (err, results) => {
        res.send(results);
    });
});

// delete user
router.route('/users/:_id').delete(function (req, res) {
    db.collection('users').deleteOne({ "_id": ObjectId(req.params._id) }, (err,
        results) => {
        res.send(results);
    });
});

//get user history
router.route('/history').post(function (req, res) {
    var username = req.body.username
    var type = req.body.type
    db.collection('services').find({"username": username, "type": type}).toArray(function (err, results) {
        if (err) return console.log(err)
        console.log(results);
        res.send(results);
    })
});

// add service
router.route('/services').post(function (req, res) {
    db.collection('services').insertOne(req.body, (err, results) => {
        if (err) return console.log(err);
        console.log('saved to database');
        res.send(results);
    });
});

module.exports = router;