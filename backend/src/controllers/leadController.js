const { processLead } = require("../services/leadService");

const createLead = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, email and message are required",
    });
  }

  const result = await processLead({
    name,
    email,
    message,
  });

  return res.status(200).json({
    success: true,
    message: "Lead received",
  });
};

module.exports = {
  createLead,
};