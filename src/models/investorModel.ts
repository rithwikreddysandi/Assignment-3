import client from "../utility/pgManager";

export const invalidTokens: string[] = [];


// CREATE INVESTOR

const addInvestor = async (
    data: any
) => {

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
        mobile_no,
        address,
        city,
        state,
        pincode

    } = data;

    const query = `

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
            passport_no,
            mobile_no,
            address,
            city,
            state,
            pincode
        )

        VALUES(

            $1,$2,$3,$4,$5,
            $6,$7,$8,$9,$10,
            $11,$12,$13,$14,$15
        )
    `;

    return client.query(query, [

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
        mobile_no,
        address,
        city,
        state,
        pincode
    ]);
};



// FETCH SINGLE INVESTOR

const fetchInvestor = async (
    investorId: string
) => {

    const query = `

        SELECT *
        FROM investor
        WHERE investor_id = $1
    `;

    return client.query(
        query,
        [investorId]
    );
};



// FETCH HOLDINGS

const fetchHoldings = async (
    investorId: string
) => {

    const query = `

        SELECT

            mf.fund_name,
            ph.total_units,
            nh.nav_value,

            (
                ph.total_units
                *
                nh.nav_value
            ) AS current_value

        FROM portfolio_holdings ph

        JOIN portfolio p
        ON ph.portfolio_id = p.portfolio_id

        JOIN mutual_fund mf
        ON ph.fund_id = mf.fund_id

        JOIN nav_history nh
        ON mf.fund_id = nh.fund_id

        WHERE p.investor_id = $1

        AND nh.nav_date = (

            SELECT MAX(nav_date)

            FROM nav_history

            WHERE fund_id = mf.fund_id
        )
    `;

    return client.query(
        query,
        [investorId]
    );
};



// FETCH NETWORTH

const fetchNetWorth = async (
    investorId: string
) => {

    const query = `

        SELECT

            SUM(
                ph.total_units
                *
                nh.nav_value
            ) AS total_networth

        FROM portfolio_holdings ph

        JOIN portfolio p
        ON ph.portfolio_id = p.portfolio_id

        JOIN nav_history nh
        ON ph.fund_id = nh.fund_id

        WHERE p.investor_id = $1

        AND nh.nav_date = (

            SELECT MAX(nav_date)

            FROM nav_history

            WHERE fund_id = ph.fund_id
        )
    `;

    return client.query(
        query,
        [investorId]
    );
};



// FETCH TRANSACTIONS

const fetchTransactions = async (
    investorId: string
) => {

    const query = `

        SELECT

            it.transaction_id,
            mf.fund_name,
            sr.sip_id,
            it.transaction_amount,
            it.nav_at_purchase,
            it.units_allocated,
            it.transaction_date

        FROM investment_transaction it

        JOIN sip_registration sr
        ON it.sip_id = sr.sip_id

        JOIN portfolio p
        ON sr.portfolio_id = p.portfolio_id

        JOIN mutual_fund mf
        ON it.fund_id = mf.fund_id

        WHERE p.investor_id = $1

        ORDER BY it.transaction_date DESC
    `;

    return client.query(
        query,
        [investorId]
    );
};



// FETCH FUND NAV DETAILS

const fetchFundNAVDetails = async (
    investorId: string
) => {

    const query = `

        SELECT

            mf.fund_name,
            nh.nav_value,
            ph.total_units,

            (
                ph.total_units
                *
                nh.nav_value
            ) AS total_fund_value

        FROM portfolio_holdings ph

        JOIN portfolio p
        ON ph.portfolio_id = p.portfolio_id

        JOIN mutual_fund mf
        ON ph.fund_id = mf.fund_id

        JOIN nav_history nh
        ON ph.fund_id = nh.fund_id

        WHERE p.investor_id = $1

        AND nh.nav_date = (

            SELECT MAX(nav_date)

            FROM nav_history

            WHERE fund_id = ph.fund_id
        )
    `;

    return client.query(
        query,
        [investorId]
    );
};



// FETCH FULL PROFILE

const fetchInvestorProfile = async (
    investorId: string
) => {

    const query = `

        SELECT

            i.investor_id,
            i.first_name,
            i.middle_name,
            i.last_name,

            i.mobile_no,
            i.address,
            i.city,
            i.state,
            i.pincode,

            i.pancard_no,
            i.aadhaar_no,
            i.passport_no,
            i.date_of_birth,
            i.gender,
            i.occupation,

            u.email,

            p.portfolio_name,

            ib.account_no,
            ib.account_type,

            b.bank_name,
            b.ifsc_code,
            b.branch_name

        FROM investor i

        LEFT JOIN users u
        ON i.user_id = u.user_id

        LEFT JOIN portfolio p
        ON i.investor_id = p.investor_id

        LEFT JOIN investor_bank ib
        ON i.investor_id = ib.investor_id

        LEFT JOIN bank b
        ON ib.bank_id = b.bank_id

        WHERE i.investor_id = $1
    `;

    return client.query(
        query,
        [investorId]
    );
};



// LOGIN USER

const loginUser = async (
    email: string
) => {

    const query = `

        SELECT

            u.user_id,
            u.email,
            u.password,
            i.investor_id

        FROM users u

        LEFT JOIN investor i
        ON u.user_id = i.user_id

        WHERE u.email = $1
    `;

    return client.query(
        query,
        [email]
    );
};



module.exports = {

    addInvestor,
    fetchInvestor,
    fetchHoldings,
    fetchNetWorth,
    fetchTransactions,
    fetchInvestorProfile,
    fetchFundNAVDetails,
    invalidTokens,
    loginUser
};