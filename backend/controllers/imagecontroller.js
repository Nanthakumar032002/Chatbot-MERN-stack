exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image uploaded" });
    }

    res.status(200).json({
      success: true,
      url: req.file.path,     
      public_id: req.file.filename,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


