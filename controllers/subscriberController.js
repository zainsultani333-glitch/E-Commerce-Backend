import Subscriber from "../models/Subscriber.js";

export const subscribeUser = async (req, res) => {
  try {
    const { email } = req.body;

    // 1. Validate email
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // 2. Check if already exists
    const existing = await Subscriber.findOne({ email });

    if (existing) {
      return res.status(400).json({ message: "Email already subscribed" });
    }

    // 3. Save email
    const newSubscriber = new Subscriber({ email });
    await newSubscriber.save();

    res.status(201).json({
      success: true,
      message: "Subscribed successfully",
    });

  } catch (error) {
    console.error("Subscribe Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};