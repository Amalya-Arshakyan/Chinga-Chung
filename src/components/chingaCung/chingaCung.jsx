import { useDispatch, useSelector } from "react-redux";

export const ChingaCung = () => {
    
  const userImgs = useSelector((store) => store.userOpts);
  const compImgs = useSelector((store) => store.compOpts);
  const dispatch = useDispatch();
  const userScore = useSelector((store) => store.userScore);
  const compScore = useSelector((store) => store.compScore);
  const isDrow = useSelector((store) => store.isDrow);
  if (isDrow) {
    alert("Ոչ-ոքի");
  }
  return (
    <div className="main">
        <button onClick={()=>dispatch({type:"reset"})}>Զրոյացնել</button>
      <div className="box">
        <h1>Չինգա-Չունգ</h1>
        <div className="gamePart">
          <div className="yourSel">
            <h3>Դու</h3>
            <p className="score">{userScore}</p>
            <img src={userImgs} alt="" />
          </div>
          <div className="compSel">
            <h3>Համակարգչը</h3>
            <p className="score">{compScore}</p>
            <img src={compImgs} alt="" />
          </div>
        </div>
        <div className="chooseGamePart">
          <h4>Ընտրիր քո տարբերակը</h4>
          <div className="opts">
            <button onClick={() => dispatch({ type: "userRock" })}>Քար</button>
            <button onClick={() => dispatch({ type: "userPaper" })}>
              Թուղթ
            </button>
            <button onClick={() => dispatch({ type: "userScissors" })}>
              Մկրատ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
