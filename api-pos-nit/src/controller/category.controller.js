const { db, isEmpty, logError } = require("../util/helper");

// 1. FUNCTION សម្រាប់ GET (បានកែឱ្យត្រឹមត្រូវវិញ)
exports.getList = async (req, res) => {
  try {
    // គ្រាន់តែ SELECT ទិន្នន័យប៉ុណ្ណោះ
    const [list] = await db.query("SELECT * FROM category"); 
    res.json({
      list: list,
    });
  } catch (error) {
    logError("category.getList", error, res);
  }
};

// 2. FUNCTION សម្រាប់ CREATE (បានកែឱ្យទទួលទិន្នន័យពេញលេញពី req.body)
exports.create = async (req, res) => {
  try {
    // យកទិន្នន័យទាំងអស់ពី request body
    const { Name, Description, Status, Parentid } = req.body; 

    // ពិនិត្យមើលថា Name មានឬអត់
    if (isEmpty(Name)) {
      return res.status(400).json({ message: "Name is required" });
    }

    const sql = "INSERT INTO category(Name, Description, Status, Parentid) VALUES(:Name, :Description, :Status, :Parentid)";
    const [result] = await db.query(sql, { 
      Name: Name,
      Description: Description || null, // បើ Description មិនមាន ដាក់ null
      Status: Status || 0,             // បើ Status មិនមាន ដាក់ 0
      Parentid: Parentid || null,      // បើ Parentid មិនមាន ដាក់ null
    });

    res.json({
      message: "Category created successfully",
      data: result,
    });
  } catch (error) {
    logError("category.create", error, res);
  }
};

// 3. FUNCTION សម្រាប់ UPDATE (បានកែបន្តិចសម្រាប់ consistency)
exports.update = async (req, res) => {
  try {
    // យក Id ពី req.body ដូចដែលអ្នកបានកំណត់
    const { Id, Name, Description, Status, Parentid } = req.body; 

    if (isEmpty(Id) || isEmpty(Name)) { // ពិនិត្យ Id និង Name
      return res.status(400).json({ message: "ID and Name are required" });
    }

    const sql = "UPDATE category SET Name = :Name, Description = :Description, Status = :Status, Parentid = :Parentid WHERE Id = :Id";
    const [result] = await db.query(sql, { 
      Id: Id,
      Name: Name,
      Description: Description || null,
      Status: Status || 0,
      Parentid: Parentid || null,
    });

    res.json({
      message: "Category updated successfully",
      data: result,
    });
  } catch (error) {
    logError("category.update", error, res);
  }
};

// 4. FUNCTION សម្រាប់ DELETE (បានកែបន្តិចសម្រាប់ consistency)
exports.remove = async (req, res) => {
  try {
    const { Id } = req.body; // យក Id ពី body (ត្រូវនឹង Id ក្នុង database)
    if (isEmpty(Id)) {
      return res.status(400).json({ message: "ID is required" });
    }

    const sql = "DELETE FROM category WHERE Id = :Id"; // ត្រូវប្រើ Id មិនមែន category_id
    const [result] = await db.query(sql, { Id: Id });

    res.json({
      message: "Category removed successfully",
      data: result,
    });
  } catch (error) {
    logError("category.remove", error, res);
  }
};