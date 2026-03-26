const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

// 1️⃣ Apply Vehicle
exports.applyVehicle = async (req, res) => {
  try {
    const db = getDB();
    const { vehicleNumber, vehicleType, engineNumber, chassisNumber } = req.body;

    await db.collection("vehicles").insertOne({
      userId: req.user.id,
      vehicleNumber,
      vehicleType,
      engineNumber,
      chassisNumber,
      status: "pending",
      createdAt: new Date()
    });

    res.status(201).json({ message: "Vehicle application submitted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2️⃣ Get My Vehicles
exports.getMyVehicles = async (req, res) => {
  try {
    const db = getDB();

    const vehicles = await db
      .collection("vehicles")
      .find({ userId: req.user.id })
      .toArray();

    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3️⃣ Admin: Get All Vehicles
exports.getAllVehicles = async (req, res) => {
  try {
    const db = getDB();

    const vehicles = await db.collection("vehicles").find().toArray();

    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4️⃣ Admin: Approve / Reject
exports.updateVehicleStatus = async (req, res) => {
  try {
    const db = getDB();
    const { status } = req.body;

    await db.collection("vehicles").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { status } }
    );

    res.json({ message: "Vehicle status updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};