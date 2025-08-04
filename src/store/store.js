import { createStore } from "redux";
import userRock from "../images/userRock.png";
import userScissors from "../images/userScissors.png";
import userPaper from "../images/userPaper.png";
import compRock from "../images/compRock.png";
import compScissors from "../images/compScissors.png";
import compPaper from "../images/compPaper.png";
const reducer = (state, action) => {
  const win = { 0: 2, 1: 0, 2: 1 };
  const userOpts = [userRock, userPaper, userScissors];
  const compOpts = [compRock, compPaper, compScissors];
  switch (action.type) {
    case "userRock":
      const rand = Math.round(Math.random() * 2);
      return rand === 2
        ? {
            ...state,
            userOpts: userOpts[0],
            userScore: state.userScore + 1,
            isDrow: false,
            compOpts: compOpts[rand],
          }
        : rand === 1
        ? {
            ...state,
            userOpts: userOpts[0],
            compOpts: compOpts[rand],
            isDrow: false,
            compScore: state.compScore + 1,
          }
        : {
            ...state,
            userOpts: userOpts[0],
            compOpts: compOpts[rand],
            isDrow: true,
          };
    case "userPaper":
      const randPaper = Math.round(Math.random() * 2);
      return randPaper === 0
        ? {
            ...state,
            userOpts: userOpts[1],
            userScore: state.userScore + 1,
            compOpts: compOpts[randPaper],
            isDrow: false,
          }
        : randPaper === 2
        ? {
            ...state,
            userOpts: userOpts[1],
            compOpts: compOpts[randPaper],
            compScore: state.compScore + 1,
            isDrow: false,
          }
        : {
            ...state,
            userOpts: userOpts[1],
            compOpts: compOpts[randPaper],
            isDrow: true,
          };
    case "userScissors":
      const randSc = Math.round(Math.random() * 2);
      return randSc === 1
        ? {
            ...state,
            userOpts: userOpts[2],
            userScore: state.userScore + 1,
            compOpts: compOpts[randSc],
            isDrow: false,
          }
        : randSc === 0
        ? {
            ...state,
            userOpts: userOpts[2],
            compOpts: compOpts[randSc],
            compScore: state.compScore + 1,
            isDrow: false,
          }
        : {
            ...state,
            userOpts: userOpts[2],
            compOpts: compOpts[randSc],
            isDrow: true,
          };

    //   case "play":
    //     return state
    case "reset":
      return {
        userOpts: userOpts[0],
        userScore: 0,
        compOpts: compOpts[0],
        compScore: 0,
        isDrow: false,
      };
    default:
      return {
        userOpts: userOpts[0],
        userScore: state.userScore,
        compOpts: compOpts[0],
        compScore: state.compScore,
        isDrow: false,
      };
  }
};

export const store = createStore(reducer, {
  userOpts: userRock,
  userScore: 0,
  compOpts: compRock,
  compScore: 0,
  isDrow: false,
});
