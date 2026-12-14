const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { MongoClient, ObjectId } = require('mongodb');

const BCRYPT_SALT_ROUNDS = 10;

let db = null;

function makeId(hexSeed) {
  if (hexSeed) return hexSeed;
  const chars = '0123456789abcdef';
  let out = '';
  for (let i = 0; i < 24; i++) out += chars[Math.floor(Math.random() * 16)];
  return out;
}

function createInMemoryDb() {
  const demoPasswordHash = bcrypt.hashSync('demo1234', BCRYPT_SALT_ROUNDS);
  const adminPasswordHash = bcrypt.hashSync('admin1234', BCRYPT_SALT_ROUNDS);

  const store = {
    stocks: [
      {
        _id: makeId('640000000000000000000001'),
        name: 'Envelope',
        quantity: 250,
        price: 2,
        cart: 0,
        image: 'assets/Envelop_store.jpg'
      },
      {
        _id: makeId('640000000000000000000002'),
        name: 'Stamp',
        quantity: 500,
        price: 1,
        cart: 0,
        image: 'assets/Stamp_store.png'
      }
    ],
    users: [
      {
        _id: makeId('640000000000000000000011'),
        username: 'demo',
        password: demoPasswordHash,
        role: 'user',
        address: 'Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545',
        firstName: 'Dominic',
        lastName: 'Frias',
        email: 'demo@mailagement.app'
      },
      {
        _id: makeId('640000000000000000000012'),
        username: 'admin',
        password: adminPasswordHash,
        role: 'admin',
        address: '10 Mailagement Hub Singapore 123456',
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@mailagement.app'
      }
    ],
    services: [
      {
        _id: makeId('640000000000000000000021'),
        username: 'demo',
        type: 'Mail',
        date: '10/12/2026',
        receiverName: 'Sariya Cho',
        receiverAddress: 'Blk 476 Yishun Avenue 12 #01-002 Singapore 364555',
        senderName: 'Dominic Frias',
        senderAddress: 'Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545',
        price: 5
      },
      {
        _id: makeId('640000000000000000000022'),
        username: 'demo',
        type: 'Purchase',
        date: '12/12/2026',
        items: ['Envelope', 'Stamp'],
        quantity: [2, 5],
        receiverName: 'Dominic Frias',
        receiverAddress: 'Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545',
        price: 9
      }
    ]
  };

  function matchesFilter(doc, filter) {
    if (!filter) return true;
    return Object.keys(filter).every((k) => {
      if (k === '_id') {
        return String(doc._id) === String(filter._id);
      }
      return doc[k] === filter[k];
    });
  }

  return {
    collection(name) {
      if (!store[name]) store[name] = [];
      const arr = store[name];
      return {
        find(filter = {}) {
          const matched = arr.filter((doc) => matchesFilter(doc, filter));
          return {
            toArray(cb) {
              if (cb) return cb(null, matched);
              return Promise.resolve(matched);
            }
          };
        },
        findOne(filter, optionsOrCb, maybeCb) {
          const cb = typeof optionsOrCb === 'function' ? optionsOrCb : maybeCb;
          const found = arr.find((doc) => matchesFilter(doc, filter)) || null;
          if (cb) return cb(null, found);
          return Promise.resolve(found);
        },
        insertOne(doc, cb) {
          const copy = { ...doc, _id: doc._id ? String(doc._id) : makeId() };
          arr.push(copy);
          const result = { acknowledged: true, insertedId: copy._id };
          if (cb) return cb(null, result);
          return Promise.resolve(result);
        },
        updateOne(filter, update, cb) {
          const idx = arr.findIndex((doc) => matchesFilter(doc, filter));
          let modified = 0;
          if (idx !== -1 && update && update.$set) {
            const safeSet = { ...update.$set };
            delete safeSet._id;
            arr[idx] = { ...arr[idx], ...safeSet };
            modified = 1;
          }
          const result = { acknowledged: true, matchedCount: idx !== -1 ? 1 : 0, modifiedCount: modified };
          if (cb) return cb(null, result);
          return Promise.resolve(result);
        },
        deleteOne(filter, cb) {
          const idx = arr.findIndex((doc) => matchesFilter(doc, filter));
          let deleted = 0;
          if (idx !== -1) {
            arr.splice(idx, 1);
            deleted = 1;
          }
          const result = { acknowledged: true, deletedCount: deleted };
          if (cb) return cb(null, result);
          return Promise.resolve(result);
        }
      };
    }
  };
}

const memoryDb = createInMemoryDb();
db = memoryDb;

if (process.env.MONGODB_URI) {
  MongoClient.connect(
    process.env.MONGODB_URI,
    { useNewUrlParser: true, useUnifiedTopology: true },
    (err, client) => {
      if (err) {
        console.warn('MongoDB unavailable, using in-memory demo store:', err.message);
        return;
      }
      db = client.db(process.env.MONGODB_DB || 'Mailagement');
      console.log('Connected to MongoDB');
    }
  );
} else {
  console.log('Mailagement running with seeded in-memory demo datastore');
}

function toIdFilter(id) {
  if (db === memoryDb) return { _id: String(id) };
  try {
    return { _id: new ObjectId(id) };
  } catch (e) {
    return { _id: String(id) };
  }
}

router.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Mailagement API works' });
});

router.route('/stocks').get((req, res) => {
  db.collection('stocks').find().toArray((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/stocks').post((req, res) => {
  db.collection('stocks').insertOne(req.body, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/stocks/:_id').put((req, res) => {
  db.collection('stocks').updateOne(toIdFilter(req.params._id), { $set: req.body }, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/quantity/:_id').put((req, res) => {
  db.collection('stocks').updateOne(toIdFilter(req.params._id), { $set: req.body }, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/stocks/:_id').delete((req, res) => {
  db.collection('stocks').deleteOne(toIdFilter(req.params._id), (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/authuser').post((req, res2) => {
  const { username, password } = req.body;
  db.collection('users').findOne(
    { username },
    { projection: { password: 1, role: 1, _id: 0 } },
    (err, result) => {
      if (err || result == null) return res2.send([{ auth: false }]);
      bcrypt.compare(password || '', result.password, (compareErr, match) => {
        if (compareErr || !match) {
          return res2.send([{ auth: false }]);
        }
        return res2.send([{ auth: true, role: result.role }]);
      });
    }
  );
});

router.route('/users').get((req, res) => {
  db.collection('users').find().toArray((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/users').post((req, res) => {
  const username = req.body.username;
  db.collection('users').findOne({ username }, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results) return res.send([]);
    res.send([results]);
  });
});

router.route('/reguser').post((req, res) => {
  const { username, password, address, firstName, lastName, email, role } = req.body;
  bcrypt.hash(password || '', BCRYPT_SALT_ROUNDS, (err, hash) => {
    if (err) return res.status(500).json({ error: err.message });
    db.collection('users').insertOne(
      { username, password: hash, role: role || 'user', address, firstName, lastName, email },
      (insertErr, result) => {
        if (insertErr) return res.status(500).json({ error: insertErr.message });
        res.send(result);
      }
    );
  });
});

router.route('/users/:_id').put((req, res) => {
  db.collection('users').updateOne(toIdFilter(req.params._id), { $set: req.body }, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/roles/:_id').put((req, res) => {
  db.collection('users').updateOne(toIdFilter(req.params._id), { $set: req.body }, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/users/:_id').delete((req, res) => {
  db.collection('users').deleteOne(toIdFilter(req.params._id), (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/history').post((req, res) => {
  const { username, type } = req.body;
  db.collection('services').find({ username, type }).toArray((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

router.route('/services').post((req, res) => {
  db.collection('services').insertOne(req.body, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(results);
  });
});

module.exports = router;
