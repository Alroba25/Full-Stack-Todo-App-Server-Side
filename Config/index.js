const { default: mongoose } = require("mongoose");

const connectDB = () => {
  mongoose
    .connect(
      "mongodb://mohamedadelar23_db_user:Afmma1228@ac-ekqnhwk-shard-00-00.am0ku6k.mongodb.net:27017,ac-ekqnhwk-shard-00-01.am0ku6k.mongodb.net:27017,ac-ekqnhwk-shard-00-02.am0ku6k.mongodb.net:27017/?ssl=true&replicaSet=atlas-kl6ufo-shard-0&authSource=admin&appName=Cluster1",
    )
    .then(console.log("Connected to MongoDB"))
    .catch((e) => console.log("Error in connection", e.message));
};

module.exports = connectDB;
