const { logError, db } = require("../util/helper");
const bcrypt = require('bcrypt');
const jwt =require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        let password = req.body.password;
        password = bcrypt.hashSync(password, 10);

        // កែតម្រូវទី ១ និង ២៖ ថែម Space ក្រោយ INTO និងថែម : មុខ name
        let sql = "INSERT INTO user (role_id, name, username, password, is_active, create_by) VALUES " +
                  "(:role_id, :name, :username, :password, :is_active, :create_by)";

        let data = await db.query(sql, {
            role_id: req.body.role_id,
            name: req.body.name,
            username: req.body.username,
            password: password,
            is_active: req.body.is_active,
            create_by: req.body.create_by,
        });

        res.json({
            message: "Create new account success!",
            data: data,
        });

    } catch (error) {
        logError("auth.register", error, res);
    }
};

exports.login = async (req, res) => {
    try {
        let { password, username } = req.body;

        // កែតម្រូវទី ៣៖ ដាក់ :username ដើម្បីឱ្យវាស្គាល់ Parameter
        let sql = "SELECT * FROM user WHERE username = :username"; 
        
        let [data] = await db.query(sql, {
            username: username,
        });

        if (data.length == 0) {
            return res.json({ // ថែម return
                error: {
                    username: "Username doesn't exist!"
                },
            });
        } else {
            let dbpas = data[0].password;
            let isCorrectPass = bcrypt.compareSync(password, dbpas); // true// fale

            if (!isCorrectPass) {
                return res.json({ // ថែម return
                    error: {
                        password: "password incorrect!",
                    }
                });
            } else {
                return res.json({ // ថែម return
                    message: "Login success",
                    profile: data[0],
                    Access_token:await getAccessToken(),
                });
            }
        }
        // កន្លែងនេះលុបចោល res.json ខាងក្រោមព្រោះយើងបាន return រួចហើយខាងលើ
        // បើទុកវានឹង Error: "Cannot set headers after they are sent to the client"
        
    } catch (error) {
        logError("auth.login", error, res);
    }
};

exports.profile = async (req, res) => {
    try {
        const [ data] = await db.query("SELECT * FROM user WHERE id = :id",{
            id : req.body.id,
        });
        res.json({
           profile:data .length >0 ? data[0]:null,
        })
       
    } catch (error) {
        logError("auth.profile", error, res); 
    }
};

const getAccessToken =async () =>{
  const keyToken = "Lew55656655666666";
  const data = {
    id: 1,
    name: "khann",
  };

  const Access_token = await jwt.sign({data: data},keyToken,{
    expiresIn:"180s",
  });
  return Access_token;
}


 exports.validate_token = () => {
  // call in middleware in route (role route, user route, teacher route)
  return (req, res, next) => {

    var authorization = req.headers.authorization; // token from client
    var token_from_client = null;

    if (authorization != null && authorization != "") {
      token_from_client = authorization.split(" "); // Bearer token
      token_from_client = token_from_client[1]; // get only access_token
    }

    if (token_from_client == null) {
      res.status(401).send({
        message: "Unauthorized",
      });
    } else {
      jwt.verify(
        token_from_client,
       "Lew55656655666666",
        (error, result) => {
          if (error) {
            res.status(401).send({
              message: "Unauthorized",
              error: error,
            });
          } else {
            req.user = result.data;              // write user property
            req.user_id = result.data.Id;        // write user property
            req.user_name = result.data.Username; // write user property
            next(); // continue controller
          }
        }
      );
    }
  };
};
