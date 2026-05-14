import jwt from "jsonwebtoken";

const secretKey: string = "fjnfaefn124545415";

const signJwt = (payload: object): string | undefined => {

  try {

    const token = jwt.sign(payload, secretKey, {
      expiresIn: "15m"
    });

    return token;

  } catch (error) {

    console.log(error);
  }
};

const verifyJwt = (token: string): any => {

  try {

    const payload = jwt.verify(token, secretKey);

    return payload;

  } catch (error) {

    return {
      status: 401,
      message: "Invalid Token",
      error: 0
    };
  }
};

export {
  signJwt,
  verifyJwt
};