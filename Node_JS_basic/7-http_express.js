const express = require('express');
const fs = require('fs');

const app = express();
const database = process.argv[2];

function getStudents(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf8', (err, data) => {
      if (err) {
        reject(new Error('Cannot load the database'));
        return;
      }

      const lines = data.split('\n').filter((line) => line.trim() !== '');
      const students = lines.slice(1);
      const fields = new Map();

      students.forEach((line) => {
        const [firstname, , , field] = line.split(',');

        if (!fields.has(field)) {
          fields.set(field, []);
        }

        fields.get(field).push(firstname);
      });

      let result = `Number of students: ${students.length}`;

      fields.forEach((names, field) => {
        result += `\nNumber of students in ${field}: ${names.length}. `;
        result += `List: ${names.join(', ')}`;
      });

      resolve(result);
    });
  });
}

app.get('/', (req, res) => {
  res.type('text/plain').send('Hello Holberton School!');
});

app.get('/students', (req, res) => {
  const intro = 'This is the list of our students';

  getStudents(database)
    .then((summary) => {
      res.type('text/plain').send(`${intro}\n${summary}`);
    })
    .catch((error) => {
      res.type('text/plain').send(`${intro}\n${error.message}`);
    });
});

app.listen(1245);

module.exports = app;
