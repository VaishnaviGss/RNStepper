import { personInfo, addressInfo, accountInfo } from "./types";
export const updatePerson = (personDetails) => {
  console.log(personDetails);
  return {
    type: personInfo,
    payload: personDetails,
  };
};
export const updateAddress = (addressDetails) => {
  return {
    type: addressInfo,
    payload: addressDetails,
  };
};
export const updateAccount = (accountDetails) => {
  return {
    type: accountInfo,
    payload: accountDetails,
  };
};
