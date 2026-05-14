import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const client = new Pool({

    host: "aws-1-ap-south-1.pooler.supabase.com",

    port: 6543,

    user: "postgres.bvxokffxgkntuljpwqge",

    password: process.env.password,

    database: "postgres",

    maxUses: 4,

    ssl: {
        rejectUnauthorized: false
    }
});



async function run() {

    try {

        await client.connect();

        const res =
            await client.query(
                "SELECT * FROM investor;"
            );

        console.log(res.rows);

    } catch (err) {

        console.log(err);
    }
}

run();



export default client;