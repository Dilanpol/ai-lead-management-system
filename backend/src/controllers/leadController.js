const { processLead } = require("../services/leadService");

const createLead = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, email and message are required",
    });
  }

  if (!email.includes("@")) {
    return res.status(400).json({
      success: false,
      message: "Invalid email",
    });
  }

  try {
    await processLead({
      name,
      email,
      message,
    });

    return res.status(200).json({
      success: true,
      message: "Lead received",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }

}

module.exports = {
  createLead,
};