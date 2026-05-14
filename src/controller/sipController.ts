// const {
//     addSIP,
//     fetchSIP,
//     getLatestNAV,
//     addTransaction,
//     fetchTransactions
// } = require("../models/sipModel");


// // CREATE SIP
// const createSIP = (req, res) => {

//     const data = req.body;

//     addSIP(data, (err) => {

//         if (err) {
//             return res.status(500).json({
//                 message: "Error creating SIP",
//                 error: err.message
//             });
//         }

//         res.status(201).json({
//             message: "SIP created successfully"
//         });
//     });
// };


// // GET SIP
// const getSIP = (req, res) => {

//     const sipId = req.params.sipId;

//     fetchSIP(sipId, (err, row) => {

//         if (err) {
//             return res.status(500).json(err.message);
//         }

//         res.status(200).json(row);
//     });
// };


// // PROCESS SIP
// const processSIP = (req, res) => {

//     const sipId = req.params.sipId;

//     fetchSIP(sipId, (err, sip) => {

//         if (err || !sip) {
//             return res.status(404).json({
//                 message: "SIP not found"
//             });
//         }

//         getLatestNAV(sip.fund_id, (err, nav) => {

//             if (err || !nav) {
//                 return res.status(404).json({
//                     message: "NAV not found"
//                 });
//             }

//             const units = sip.sip_amount / nav.nav_value;

//             const transactionData = {
//                 transaction_id: "TXN" + Date.now(),
//                 sip_id: sip.sip_id,
//                 fund_id: sip.fund_id,
//                 transaction_amount: sip.sip_amount,
//                 nav_at_purchase: nav.nav_value,
//                 units_allocated: units,
//                 transaction_date: new Date().toISOString().split("T")[0]
//             };

//             addTransaction(transactionData, (err) => {

//                 if (err) {
//                     return res.status(500).json({
//                         message: "Error processing SIP",
//                         error: err.message
//                     });
//                 }

//                 res.status(200).json({
//                     message: "SIP processed successfully",
//                     transaction: transactionData
//                 });
//             });
//         });
//     });
// };


// // GET TRANSACTIONS
// const getTransactions = (req, res) => {

//     const sipId = req.params.sipId;

//     fetchTransactions(sipId, (err, rows) => {

//         if (err) {
//             return res.status(500).json(err.message);
//         }

//         res.status(200).json(rows);
//     });
// };

// module.exports = {
//     createSIP,
//     getSIP,
//     processSIP,
//     getTransactions
// };



import { Request, Response } from "express";

const {
    addSIP,
    fetchSIP,
    getLatestNAV,
    addTransaction,
    fetchTransactions
} = require("../models/sipModel");



// CREATE SIP

const createSIP = (
    req: Request,
    res: Response
) => {

    const data = req.body;

    addSIP(data, (err: any) => {

        if (err) {

            return res.status(500).json({
                message: "Error creating SIP",
                error: err.message
            });
        }

        res.status(201).json({
            message: "SIP created successfully"
        });
    });
};



// GET SIP

const getSIP = (
    req: Request,
    res: Response
) => {

    const sipId =
        req.params.sipId;

    fetchSIP(
        sipId,

        (
            err: any,
            row: any
        ) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });
            }

            res.status(200).json(row);
        }
    );
};



// PROCESS SIP

const processSIP = (
    req: Request,
    res: Response
) => {

    const sipId =
        req.params.sipId;

    fetchSIP(

        sipId,

        (
            err: any,
            sip: any
        ) => {

            if (err || !sip) {

                return res.status(404).json({
                    message: "SIP not found"
                });
            }

            getLatestNAV(

                sip.fund_id,

                (
                    err: any,
                    nav: any
                ) => {

                    if (err || !nav) {

                        return res.status(404).json({
                            message: "NAV not found"
                        });
                    }

                    const units =
                        sip.sip_amount
                        /
                        nav.nav_value;

                    const transactionData = {

                        transaction_id:
                            "TXN" + Date.now(),

                        sip_id:
                            sip.sip_id,

                        fund_id:
                            sip.fund_id,

                        transaction_amount:
                            sip.sip_amount,

                        nav_at_purchase:
                            nav.nav_value,

                        units_allocated:
                            units,

                        transaction_date:
                            new Date()
                                .toISOString()
                                .split("T")[0]
                    };

                    addTransaction(

                        transactionData,

                        (err: any) => {

                            if (err) {

                                return res.status(500).json({
                                    message:
                                        "Error processing SIP",

                                    error:
                                        err.message
                                });
                            }

                            res.status(200).json({

                                message:
                                    "SIP processed successfully",

                                transaction:
                                    transactionData
                            });
                        }
                    );
                }
            );
        }
    );
};



// GET TRANSACTIONS

const getTransactions = (
    req: Request,
    res: Response
) => {

    const sipId =
        req.params.sipId;

    fetchTransactions(

        sipId,

        (
            err: any,
            rows: any
        ) => {

            if (err) {

                return res.status(500).json({
                    message:
                        err.message
                });
            }

            res.status(200).json(rows);
        }
    );
};



module.exports = {
    createSIP,
    getSIP,
    processSIP,
    getTransactions
};