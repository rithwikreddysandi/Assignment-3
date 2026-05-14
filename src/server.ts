import express, { Request, Response } from "express";
import cors from "cors";

const client = require("./utility/pgManager");
const investorRoutes = require("./routes/investorRoutes");
const fundRoutes = require("./routes/fundRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/investors", investorRoutes);
app.use("/api/funds", fundRoutes);

app.post(
  "/api/investor/create",
  async (request: Request, response: Response) => {
    const {
      investor_id,
      first_name,
      middle_name,
      last_name,
      pancard_no,
      aadhaar_no,
      date_of_birth,
      gender,
      occupation,
      passport_no,
    } = request.body;

    try {
      const value = await client.query(
        `
        INSERT INTO investor(
          investor_id,
          first_name,
          middle_name,
          last_name,
          pancard_no,
          aadhaar_no,
          date_of_birth,
          gender,
          occupation,
          passport_no
        )
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
        `,
        [
          investor_id,
          first_name,
          middle_name,
          last_name,
          pancard_no,
          aadhaar_no,
          date_of_birth,
          gender,
          occupation,
          passport_no,
        ]
      );

      console.log(JSON.stringify(value));

      response.status(201).json({
        success: true,
        message: "Investor created successfully",
        data: value.rows,
      });
    } catch (error) {
      console.error("Error creating investor:", error);

      response.status(500).json({
        success: false,
        message: "Error creating investor",
      });
    }
  }
);

app.listen(4000, () => {
  console.log("Server started on port 4000");
});