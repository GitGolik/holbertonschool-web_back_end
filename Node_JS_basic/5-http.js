const http = require('http');
const fs = require('fs');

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

const app = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');

  if (req.url === '/') {
    res.end('Hello Holberton School!');
  } else if (req.url === '/students') {
    const intro = 'This is the list of our students';

    getStudents(database)
      .then((summary) => {
        res.end(`${intro}\n${summary}`);
      })
      .catch((error) => {
        res.end(`${intro}\n${error.message}`);
      });
  } else {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

app.listen(1245);

module.exports = app;
