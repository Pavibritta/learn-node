import express from "express";
const app = express();
app.use(express.json());
const PORT = 5000;

// respond with "hello world" when a GET request is made to the homepage
app.get("/", (req, res) => {
  res.send("hello world");
});

app.post("/login", (req, res) => {
  const userdata = req.body;
  console.log(userdata);

  res.json({ message: `login received ${userdata.fullName}` });
});

app.listen(PORT, () => {
  console.log(`The server is running on Port http://localhost:${PORT}`);
});
