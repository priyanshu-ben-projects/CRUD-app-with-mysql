import express from 'express';
import path from 'path';
import { faker } from '@faker-js/faker';
import { fileURLToPath } from 'url';
import mysql from 'mysql2';
import methodOverride from "method-override";
import dotenv from "dotenv";
dotenv.config();


const port = process.env.PORT || 3000;



const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


const user = {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
};


const q = `
INSERT INTO user (id, name, email, password)
VALUES (?,?,?,?)
`;

const show = "select*from user";

app.use(methodOverride("_method"));
app.set("view engine", "ejs")
app.use(express.static(path.join(__dirname, 'public')))
app.set('views', (path.join(__dirname, 'views')))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});


app.get("/", (req, res) => {

    try {
        connection.query(show, (err, result) => {
            if (err) {
                console.log(err);
                return;
            };
            res.render("home.ejs", { result });
        })
    } catch (err) {
        console.log(err);
    }
})

app.get("/users/add", (req, res) => {
    res.render("form.ejs");
})

app.post("/users", (req, res) => {

    const values = [
        req.body.id,
        req.body.name,
        req.body.email,
        req.body.password,
    ];

    try {
        connection.query(q, values, (err, result) => {
            if (err) {
                console.log(err);
                res.redirect("/users/add")
                return;
            };
            res.redirect("/")
        })
    } catch (err) {
        console.log(err);
    }
});


app.get("/user/:id/edit", (req, res) => {
    const { id } = req.params;
    connection.query(`select * from user where id = ?`, [id], (err, user) => {
        if (err || user.length === 0) {
            return res.status(404).send("User not found");
        }

        res.render("edit.ejs", { user: user[0] });


    })
})

app.delete("/user/:id", (req, res) => {
    const q = "DELETE FROM user WHERE id = ?";

    connection.query(q, [req.params.id], (err, result) => {
        if (err) {
            console.log(err);
        }
        res.redirect("/")
    });
});


app.patch("/user/edit/:id", (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;

    let q;
    let values;

    if (password && password.trim() !== "") {
        q = `UPDATE user    
                   SET name = ?, email = ?, password = ? 
                   WHERE id = ?`;

        values = [
            req.body.name,
            req.body.email,
            req.body.password,
            req.params.id
        ];
    } else {
        q = `UPDATE user 
                   SET name = ?, email = ? 
                   WHERE id = ?`;

        values = [
            req.body.name,
            req.body.email,
            req.params.id
        ];

    }

    connection.query(q, values, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Error updating user");
        }
        res.redirect("/");
    });
});
