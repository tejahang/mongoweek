const mongoose = require("mongoose");

const MONGO_URI = "mongodb://localhost:27017/mongoweek";
mongoose.connect(MONGO_URI, {
  useUnifiedTopology: true,
  useNewUrlParser: true,
});

const db = mongoose.connection;
db.on("error", function (err) {
  console.log("Error occured during connection " + err);
});

db.once("connected", function () {
  console.log(`Connected tpo ${MONGO_URI}`);
});

// creating the schema
const PersonScheme = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  Gender: { type: String, required: true },
  Salary: { type: Number, required: true },
});

// creating model named as modelname with collection named as personCollection
const person_doc = mongoose.model(
  "modelname",
  PersonScheme,
  "personCollection"
);

// creating a single document
const doc1 = new person_doc({
  name: "Jacky",
  age: 362,
  Gender: "Male",
  Salary: 3456,
});

// // // adding one document in the collection
doc1
  .save()
  .then((doc1) => {
    console.log("New article has been added into your database", doc1);
  })
  .catch((err) => {
    console.error(err);
  });

// multiple documents
manypersons = [
  { name: "Simon", age: 42, Gender: "Male", Salary: 3456 },
  { name: "Neesha", age: 23, Gender: "Female", Salary: 1000 },
  { name: "Mary", age: 27, Gender: "Female", Salary: 5402 },
  { name: "Mike", age: 40, Gender: "Male", Salary: 4519 },
];

person_doc
  .insertMany(manypersons)
  .then(function () {
    console.log("Data inserted"); // Success
  })
  .catch(function (error) {
    console.log(error); // Failure
  });

// // Task 3: Fetching the data use of find
person_doc
  .find({})
  .sort({ Salary: 1 }) // sort by Salary ascending
  .select("name Salary age") // select specific fields
  .limit(10) // limit results
  .exec()
  .then((docs) => {
    console.log("Showing multiple documents");
    docs.forEach((doc) => {
      console.log(`Name: ${doc.name}, Age: ${doc.age}, Salary: ${doc.Salary}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });

// // Task 4
var givenage = 30;

person_doc
  .find({ Gender: "Female", age: { $gte: givenage } })
  .sort({ Salary: 1 })
  .select("name Salary age")
  .limit(10)
  .exec()
  .then((docs) => {
    console.log("Showing age greater than 15", givenage);
    docs.forEach(function (Doc) {
      console.log(Doc.age, Doc.name);
    });
  })
  .catch((err) => {
    console.error(err);
  });

// Task 5
person_doc
  .countDocuments()
  .exec()
  .then((count) => {
    console.log("Total documents count : ", count);
  })
  .catch((err) => {
    console.error(err);
  });

// // Task 6
person_doc
  .deleteMany({ age: { $gte: 25 } })
  .exec()
  .then((docs) => {
    console.log("Deleted documents are:", docs);
  })
  .catch(function (error) {
    console.log(error);
  });

// // Task 7
person_doc
  .updateMany({ Gender: "Female" }, { Salary: 5555 })
  .exec()
  .then((docs) => {
    console.log("update");
    console.log(docs); //success
  })
  .catch(function (error) {
    console.log(error);
  });
