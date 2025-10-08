import express from "express";

import Movie from "../models/Movie.js";

const router = express.Router();

router.get("/api/movies", async (req, res) => {
  try {
    const {
      name,
      genre,
      director,
      leadActor,
      leadActress,
      rating,
      imageUrl,
      yearOfRelease,
      limit,
    } = req.query;

    const allowedQueries = [
      "name",
      "genre",
      "director",
      "leadActor",
      "leadActress",
      "rating",
      "imageUrl",
      "yearOfRelease",
      "limit",
    ];
    const unknownQuery = Object.keys(req.query).filter(
      (q) => !allowedQueries.includes(q)
    );

    if (unknownQuery.length > 0) {
      return res
        .status(400)
        .json({ message: `Unknown query params: ${unknownQuery.join(", ")}` });
    }

    let totalPosts = await Movie.countDocuments();

    if (limit) {
      const limitToNumber = Number(limit);
      if (isNaN(limitToNumber) || limit < 1 || limit > totalPosts) {
        return res.status(400).json({ message: "invalid limit value" });
      }
    }

    const filter = {};

    if (name) filter.role = name;
    if (genre) filter.genre = genre;
    if (director) filter.director = director;
    if (leadActor) filter.leadActor = leadActor;
    if (leadActress) filter.leadActress = leadActress;
    if (rating) filter.rating = rating;
    if (imageUrl) filter.imageUrl = imageUrl;
    if (yearOfRelease) filter.yearOfRelease = yearOfRelease;

    const movies = await Movie.find(filter).limit(Number(limit));

    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/api/movies/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (movie) {
      res.status(200).json(movie);
    } else {
      res.status(404).json({
        message: `sorry movie with ${req.params.id} not found`,
      });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/api/movies", async (req, res) => {
  const {
    name,
    genre,
    director,
    leadActor,
    leadActress,
    rating,
    imageUrl,
    yearOfRelease,
  } = req.body;

  if (
    !name ||
    !genre ||
    !director ||
    !leadActor ||
    !leadActress ||
    !rating ||
    !imageUrl ||
    !yearOfRelease
  ) {
    return res.status(400).json({
      message:
        "name, genre, director, leadActor, leadActress, rating, imageUrl, yearOfRelease are mandatory",
    });
  } else {
    await Movie.create({
      name,
      genre,
      director,
      leadActor,
      leadActress,
      rating,
      imageUrl,
      yearOfRelease,
    });
    res.status(201).json({ message: "new movie created" });
  }
});

router.put("/api/movies/:id", async (req, res) => {
  try {
    const {
      name,
      genre,
      director,
      leadActor,
      leadActress,
      rating,
      imageUrl,
      yearOfRelease,
    } = req.body;

    const updateData = {};

    if (name) {
      updateData.name = name;
    }
    if (genre) {
      updateData.genre = genre;
    }
    if (director) {
      updateData.director = director;
    }
    if (leadActor) {
      updateData.leadActor = leadActor;
    }
    if (leadActress) {
      updateData.leadActress = leadActress;
    }
    if (rating) {
      updateData.rating = rating;
    }
    if (imageUrl) {
      updateData.imageUrl = imageUrl;
    }
    if (yearOfRelease) {
      updateData.yearOfRelease = yearOfRelease;
    }
    await Movie.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res
      .status(200)
      .json({ message: `movie with id - ${req.params.id} has been edited` });
  } catch (err) {
    res.status(500).json({ message: `something went wrong while editing` });
  }
});

router.delete("/api/movies/:id", async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: `movie with id-${req.params.id} deleted` });
  } catch (err) {
    res.status(500).json({ message: ` sorry the id is wrong ${err.message}` });
  }
});

export default router;
