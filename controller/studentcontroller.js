const db = require("../data/db");

exports.getStudents = (req, res) => {
  db.query("SELECT * FROM demo_kec", (err, results) => {
    if (err) {
      console.error("Error fetching students:", err.message);
      res.status(500).send({ error: "Internal Server Error" });
    }

    res.json(results);
  });
};

exports.addStudent = (req, res) => {
  if (!req.body) {
    return res.status(400).json({ error: "Request body is missing" });
  }

  const { id,name, dept } = req.body;

  if (!id || !name || !dept) {
    return res.status(400).json({ error: "id ,name and dept are required" });
  }

  const sql = "INSERT INTO demo_kec (id, name, dept) VALUES (?, ?, ?)";

  db.query(sql, [id, name, dept], (err, results) => {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ error: "Internal Server Error" });
    }

    res.status(201).json({
      message: "Student added successfully",
      id: results.insertId,
    });
  });
};


//put
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, dept } = req.body;

  // Validation
  if (!id) {
    return res.status(400).json({ error: "Student id is required" });
  }
  if (!name || !dept) {
    return res.status(400).json({ error: "name and dept are required" });
  }

  const query = "UPDATE demo_kec SET name = ?, dept = ? WHERE id = ?";

  // ⚠️ ORDER MUST MATCH SQL PLACEHOLDERS
  db.query(query, [name, dept, id], (err, results) => {
    if (err) {
      console.error("Error updating student:", err.message);
      return res.status(500).json({ error: "Internal Server Error" });
    }

    if (results.affectedRows === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json({
      message: "Student updated successfully",
    });
  });
};


//delete
exports.deleteStudent = (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM demo_kec WHERE id = ?";

  db.query(query, [id], (err, results) => { 
    if (err) {
      console.error("Error deleting student:", err.message);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  });
};


