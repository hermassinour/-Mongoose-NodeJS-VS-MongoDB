require('dotenv').config();
const mongoose = require('mongoose');

mongoose.set('strictQuery', false);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

// Define Person schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

// Create Person model
const Person = mongoose.model('Person', personSchema);

// Function to create and save a person
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'John Doe',
    age: 25,
    favoriteFoods: ['pizza', 'pasta']
  });

  person.save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function to create many people
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function to find people by name
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function to find one by food
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function to find by ID
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function to find, edit, then save
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    person.favoriteFoods.push('hamburger');
    person.save((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
  });
};

// Function to find and update
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate({ name: personName }, { age: 20 }, { new: true }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function to remove by ID
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function to remove many people
const removeManyPeople = (done) => {
  Person.remove({ name: 'Mary' }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// Function for query chain
const queryChain = (done) => {
  Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 })
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
};

// Export functions if needed
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};

// Demo: test the createAndSavePerson function
createAndSavePerson((err, data) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Person created:', data);
  }
  mongoose.connection.close();
});

// Example: Create many people
/*
const people = [
  { name: 'Alice', age: 30, favoriteFoods: ['pizza'] },
  { name: 'Bob', age: 25, favoriteFoods: ['burger'] }
];
createManyPeople(people, (err, data) => {
  if (err) console.error('Error:', err);
  else console.log('People created:', data);
  mongoose.connection.close();
});
*/