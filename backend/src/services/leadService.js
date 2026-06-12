const axios = require("axios");

const processLead = async ({ name, email, message }) => {
  console.log("New Lead:");

  console.log({
    name,
    email,
    message,
  });

  const response = await axios.post(
    process.env.N8N_WEBHOOK_URL,
    {
      name,
      email,
      message,
    }
  );

  console.log("Webhook Status:", response.status);

  return {
    success: true,
  };
};

module.exports = {
  processLead,
};