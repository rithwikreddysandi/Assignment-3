import { Request, Response } from "express";

const {
  addFund,
  fetchFunds,
  insertNAV
} = require("../models/fundModel");



const createFund = (
  req: Request,
  res: Response
) => {

  const data = req.body;

  addFund(data, function (err: any) {

    if (err) {
      return res.status(500).json({
        message: "Error creating fund",
        error: err.message
      });
    }

    res.status(201).json({
      message: "Fund created successfully"
    });

  });
};



const getFunds = async (
  req: Request,
  res: Response
) => {

  try {

    const rows = await fetchFunds();

    res.status(200).json(rows);

  } catch (err: any) {

    res.status(500).json({
      message: err.message
    });

  }
};



const updateNAV = async (
  req: Request,
  res: Response
) => {

  try {

    const fundId = req.params.fundId;

    const data = {
      fund_id: fundId,
      nav_value: req.body.nav_value,
      nav_date: req.body.nav_date
    };

    await insertNAV(data);

    res.status(200).json({
      message: "NAV Updated"
    });

  } catch (err: any) {

    res.status(500).json({
      message: err.message
    });

  }
};



module.exports = {
  createFund,
  getFunds,
  updateNAV
};