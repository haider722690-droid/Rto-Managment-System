const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");


// 1️⃣ Apply Learner License
exports.applyLearner = async (req, res) => {
  try {
    const db = getDB();

    await db.collection("licenses").insertOne({
      userId: req.user.id,
      type: "learner",
      status: "pending",
      testPassed: false,
      createdAt: new Date()
    });

    res.json({ message: "Learner license applied" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// 2️⃣ Submit Test (Simple Logic)
exports.submitTest = async (req, res) => {
  try {
    const db = getDB();
    const { score } = req.body;

    const passed = score >= 6;

    await db.collection("licenses").updateOne(
      { userId: req.user.id, type: "learner" },
      { $set: { testPassed: passed } }
    );

    res.json({
      message: passed ? "Test Passed" : "Test Failed"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// 3️⃣ Apply Permanent License
exports.applyPermanent = async (req, res) => {
  try {
    const db = getDB();

    const learner = await db.collection("licenses").findOne({
      userId: req.user.id,
      type: "learner"
    });

    if (!learner || !learner.testPassed) {
      return res.status(400).json({
        message: "You must pass learner test first"
      });
    }

    await db.collection("licenses").insertOne({
      userId: req.user.id,
      type: "permanent",
      status: "pending",
      createdAt: new Date()
    });

    res.json({ message: "Permanent license applied" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// 4️⃣ Get My Licenses
exports.getMyLicenses = async (req, res) => {
  try {
    const db = getDB();

    const licenses = await db
      .collection("licenses")
      .find({ userId: req.user.id })
      .toArray();

    res.json(licenses);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// 5️⃣ Admin: Get All
exports.getAllLicenses = async (req, res) => {
  try {
    const db = getDB();

    const licenses = await db.collection("licenses").find().toArray();

    res.json(licenses);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// 6️⃣ Admin: Approve / Reject
exports.updateLicenseStatus = async (req, res) => {
  try {
    const db = getDB();
    const { status } = req.body;

    await db.collection("licenses").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { status } }
    );

    res.json({ message: "License status updated" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};