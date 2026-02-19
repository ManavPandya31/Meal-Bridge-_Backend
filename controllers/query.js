const Contact = require('../models/contact.js');
const EmailLog = require('../models/emaillog');
const sendMail = require('./sendmail.js');

// GET: Fetch all user queries
const getAllQueries = async (req, res) => {
  try {
    const query = await Contact.find().sort({ createdAt: -1 });
    res.json(query);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
};


// POST: Send reply email to user
const replyToQuery = async (req, res) => {
  const { id, message } = req.body;

  if (!id || !message) {
    return res.status(400).json({ error: 'Query ID and reply message required' });
  }

  try {
    // Find exact query by _id
    const userQuery = await Contact.findById(id);

    if (!userQuery) {
      return res.status(404).json({ error: 'User query not found' });
    }

    const { name, email, message: userMessage } = userQuery;

    // Compose full email
    const fullMessage = `
      <p>Hi <strong>${name}</strong>,</p>
      <p>You asked:</p>
      <blockquote style="border-left: 3px solid #ccc; padding-left: 10px;">
        ${userMessage}
      </blockquote>
      <p>Here’s our reply:</p>
      <p>${message}</p>
      <p>— MealBridge Team</p>
    `;

    const result = await sendMail(email, 'Reply from MealBridge', fullMessage);

    if (result.success) {
      // Log it
      await EmailLog.create({
        name,
        email,
        userMessage,
        replyMessage: message,
      });

      res.json({ success: true });
    } else {
      res.status(500).json({ error: 'Failed to send email' });
    }
  } catch (error) {
    console.error('Error sending reply:', error.message);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// DELETE query by ID
const deleteQuery = async (req, res) => {
  try {
    const result = await Contact.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: "Query not found" });
    res.status(200).json({ message: "Query deleted successfully" });
  } catch (err) {
    console.error("Error deleting query:", err);
    res.status(500).json({ message: "Server error" });
  }
};



module.exports = {
  getAllQueries,
  replyToQuery,
  deleteQuery,
};

