import { useState } from "react";
import { TextField, Button, Container, Typography, Box } from "@mui/material";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !feedback) {
      alert("All fields are required");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter a valid email (example@email.com)");
      return;
    }

    if (feedback.length < 15) {
      alert("Feedback must be at least 15 characters");
      return;
    }

    alert("Feedback submitted successfully");
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 5 }}>

        <Typography variant="h4" gutterBottom>
          Student Feedback Form
        </Typography>

        <form onSubmit={handleSubmit}>

          <TextField
            label="Name"
            placeholder="Enter name here"
            fullWidth
            margin="normal"
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Email"
            placeholder="example@email.com"
            fullWidth
            margin="normal"
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Feedback"
            placeholder="Write your feedback (minimum 15 characters)"
            multiline
            rows={4}
            fullWidth
            margin="normal"
            onChange={(e) => setFeedback(e.target.value)}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
          >
            Submit
          </Button>

        </form>

      </Box>
    </Container>
  );
}

export default App;