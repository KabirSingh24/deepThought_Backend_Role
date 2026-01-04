const express = require("express");
const { ObjectId } = require("mongodb");
const { getDB } = require("../db");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const db = getDB();

    const event = {
      type: "event",
      uid: 18,
      name: req.body.name,
      tagline: req.body.tagline,
      schedule: req.body.schedule,
      description: req.body.description,
      files: {
        image: req.body.image || ""
      },
      moderator: req.body.moderator,
      category: req.body.category,
      sub_category: req.body.sub_category,
      rigor_rank: req.body.rigor_rank,
      attendees: []
    };

    const result = await db.collection("events").insertOne(event);

    res.json({
      _id: result.insertedId,
      ...event
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const db = getDB();
    const { id, type, limit = 5, page = 1 } = req.query;

    if (id) {
      const event = await db
        .collection("events")
        .findOne({ _id: new ObjectId(id) });

      return res.json(event);
    }

    if (type === "latest") {
      const events = await db
        .collection("events")
        .find({ type: "event" })
        .sort({ schedule: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit))
        .toArray();

      return res.json(events);
    }

    res.status(400).json({
      error: "Invalid query parameters"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  const db = getDB();
  await db.collection("events").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: req.body }
  );

  const updated = await db
    .collection("events")
    .findOne({ _id: new ObjectId(req.params.id) });

  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  const db = getDB();
  await db.collection("events").deleteOne({
    _id: new ObjectId(req.params.id)
  });

  res.json({ message: "Event deleted" });
});

module.exports = router;
