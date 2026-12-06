const express = require('express');
const sittersRoutes = require('./routes/sitters');
const parentsRoutes = require('./routes/parents');

const app = express();

app.use(express.json());

app.use('/api/sitters', sittersRoutes);
app.use('/api/parents', parentsRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});