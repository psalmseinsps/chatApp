// middlewares/authMiddleware.js
import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    // 1. Extract the token from the "Authorization: Bearer <token>" header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).send({
        message: "Access denied. No token provided.",
        success: false,
      });
    }

    // Splitting on a space produces ["Bearer", "<token>"]; index 1 is the token
    const token = authHeader.split(" ")[1];

    // 2. Verify and decode the token using the server's SECRET_KEY
    const decodedToken = jwt.verify(token, process.env.SECRET_KEY);

    // 3. Attach the decoded userId to req.body for downstream routes/middlewares
    req.body = req.body || {};
    req.body.userId = decodedToken.userId;

    // 4. Forward control to the next middleware or protected route handler
    next();
  } catch (error) {
    return res.status(401).send({
      message: error.message || "Invalid or expired token",
      success: false,
    });
  }
};

export default authMiddleware;