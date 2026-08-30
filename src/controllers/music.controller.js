const musicModel = require("../models/music.model");
const { uploadFile } = require("../service/storage.service");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");

async function createMusic(req, res) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Unauthorized Token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded);

    if (decoded.role !== "artist")
      return res
        .status(403)
        .json({ message: "You Don't have Access to create music" });

    const { title } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ message: "No file uploaded" });
    const result = await uploadFile(file.buffer.toString("base64"));

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: decoded.id,
    });
    return res.status(201).json({ musciCreated: music });
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "Unauthorized" });
  }
}

async function createAlbum(req, res) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Token Required" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "artist")
      return res
        .status(403)
        .json({ message: "You don't have access to create album" });

    const { title, musicIds } = req.body;

    const album = await albumModel.create({
      title,
      musics: musicIds,
      artist: decoded.id,
    });
    return res.status(201).json({ album: album });
  } catch (error) {
    console.log(error.message);
    return res.status(401).json({ message: "Unauthorized" });
  }
}

module.exports = { createMusic, createAlbum };
