const axios = require("axios");

const supabase = require("../config/supabase");

const processLead = async ({ name, email, message }) => {
  console.log("New Lead:");

  console.log({
    name,
    email,
    message,
  });

  // const { error } = await supabase
  //   .from("leads")
  //   .insert([
  //     {
  //       name,
  //       email,
  //       message,
  //     },
  //   ]);

  // if (error) {
  //   throw error;
  // }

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