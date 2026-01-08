"use client";

import { useState } from "react";
import {
  getServerUsersPlannings,
  updateServerUsersPlannings,
} from "./ServerData";
import "./globals.css";
import LogInPage from "@/app/login/page";

function AppBarContainer() {
  return (
    <div
      style={{
        width: "100vw",
        height: "10vh",
        color: "rgb(1,1,1)",
        background: "rgb(82, 248, 173)",
        fontWeight: "bold",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "10px",
      }}
    >
      Work Planning
    </div>
  );
}

function MonthBarContainer() {
  return (
    <div
      style={{
        width: "90vw",
        height: "5vh",
        color: "rgb(1,1,1)",
        background: "rgb(206, 189, 107)",
        fontWeight: "bold",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        padding: "10px",
        marginTop: "20px",
      }}
    >
      <button className="hover:bg-blue-700 rounded transition-colors duration-300">
        AA{" "}
      </button>
      {Object.values(monthsOpject)[month]}
      <button className="hover:bg-blue-700 rounded transition-colors duration-300">
        AA{" "}
      </button>
    </div>
  );
}

function MainScrollContaoner() {
  return (
    <div
      style={{
        width: "90vw",
        height: "90vh",
        color: "Blue",
        background: "rgb(145, 147, 147)",
        fontWeight: "bold",

        margin: "1px",
        position: "relative",
        overflowY: "scroll",
        overflowX: "scroll",
      }}
    >
      <PlanningContainer></PlanningContainer>
    </div>
  );
}

function PlanningContainer() {
  return (
    <div style={{}}>
      <div
        style={{
          width: "auto",
          height: "auto",
          background: "rgb(106, 128, 128)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "start",
          color: "white",
        }}
      >
        <PlanningAllRows />
      </div>
    </div>
  );
}

let year = 2025;
let month = new Date().getMonth() + 1;
let monthsOpject = {
  1: "January",
  2: "February",
  3: "March",
  4: "April",
  5: "May",
  6: "June",
  7: "July",
  8: "August",
  9: "September",
  10: "Octobre",
  11: "November",
  12: "December",
};

let usersList = {
  "Mohammed amine reda tadlaoui": "QA Analyst",
  "Yassine el yazidi": "Accessibility Designer",
  user3: "QA Analyst",
  user4: "QA Analyst",
  user5: "QA Analyst",
  user6: "QA Analyst",
  user7: "QA Analyst",
  user8: "QA Analyst",
  user9: "QA Analyst",
  user12: "QA Analyst",
  user13: "QA Analyst",
  user14: "QA Analyst",
  user15: "QA Analyst",
  user16: "QA Analyst",
  user17: "QA Analyst",
  user18: "QA Analyst",
  user19: "QA Analyst",
  user20: "QA Analyst",
  user31: "QA Analyst",
  user41: "QA Analyst",
  user51: "QA Analyst",
  user61: "QA Analyst",
  user71: "QA Analyst",
  user81: "QA Analyst",
  user91: "QA Analyst",
};

let usersPlannings1 = {
  "Mohammed amine reda tadlaoui": {
    2025: {
      4: {
        1: { Shift: "11H - 20H", Location: "On Site", Position: "1" },
        2: { Shift: "11H - 20H", Location: "On Site", Position: "4" },
        3: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        4: { Shift: "11H - 20H", Location: "W@H", Position: "0" },

        7: { Shift: "11H - 20H", Location: "On Site", Position: "5" },
        8: { Shift: "11H - 20H", Location: "On Site", Position: "5" },
        9: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        10: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        11: { Shift: "11H - 20H", Location: "On Site", Position: "13" },
      },
    },
  },
  user3: {
    2025: {
      4: {
        1: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        2: { Shift: "11H - 20H", Location: "On Site", Position: "9" },
        3: { Shift: "11H - 20H", Location: "On Site", Position: "9" },
        4: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
      },
    },
  },
};

let usersPlannings2 = {
  "Mohammed amine reda tadlaoui": {
    2025: {
      4: {
        1: { Shift: "9H - 19H", Location: "W@H", Position: "1" },
        2: { Shift: "11H - 20H", Location: "On Site", Position: "4" },
        3: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        4: { Shift: "11H - 20H", Location: "On Site", Position: "0" },

        7: { Shift: "11H - 20H", Location: "On Site", Position: "5" },
        8: { Shift: "11H - 20H", Location: "On Site", Position: "5" },
        9: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        10: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        11: { Shift: "11H - 20H", Location: "On Site", Position: "13" },
      },
    },
  },
  user3: {
    2025: {
      4: {
        1: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
        2: { Shift: "11H - 20H", Location: "On Site", Position: "9" },
        3: { Shift: "11H - 20H", Location: "On Site", Position: "9" },
        4: { Shift: "11H - 20H", Location: "W@H", Position: "0" },
      },
    },
  },
};

let doNotWorkWeekend: boolean = true;
let switcher = true;
let ShowPlanningPicker = false;
function PlanningAllRows() {
  const daysInMonth = new Date(year, month, 0).getDate();
  const elements = [];
  const namesWidth = "180px";
  const jobsWidth = "140px";
  const [usersPlannings, setUsersPlannings] = useState(
    getServerUsersPlannings()
  );
  const [chang, setChange] = useState(false);

  function updateData() {
    if (switcher) {
      updateServerUsersPlannings(usersPlannings1);
      switcher = !switcher;
    } else {
      updateServerUsersPlannings(usersPlannings2);
      switcher = !switcher;
    }

    setUsersPlannings(getServerUsersPlannings());
    setChange(!chang)
    console.log("ssssssssssss");
  }
  for (let i = -2; i < Object.keys(usersList).length; i++) {
    if (i === -2) {
      elements.push(
        <div
          key={i}
          style={{
            height: "30px",
            //width: "2000px",
            background: "rgb(64, 86, 86)",
            marginBottom: "2px",
          }}
        >
          <DaysNamesRow
            monthNumberOfDays={daysInMonth}
            NamesList={["sdfsdf"]}
            jobsWidth={jobsWidth}
            namesWidth={namesWidth}
          ></DaysNamesRow>
        </div>
      );
    } else if (i === -1) {
      elements.push(
        <div
          key={i}
          style={{
            height: "30px",
            //width: "2000px",
            background: "rgb(64, 86, 86)",
            marginBottom: "2px",
          }}
        >
          <DaysNumbersRow
            monthNumberOfDays={daysInMonth}
            NamesList={[]}
            jobsWidth={jobsWidth}
            namesWidth={namesWidth}
          ></DaysNumbersRow>
        </div>
      );
    } else {
      let myNameIsInPlannings = {};

      if (Object.keys(usersPlannings).includes(Object.keys(usersList)[i])) {
        myNameIsInPlannings =
          usersPlannings[Object.keys(usersList)[i]][year][month];
        dayWorkState++;
        console.log(myNameIsInPlannings);
      }

      elements.push(
        <div
          key={i}
          style={{
            //height: "47px",
            //width: "2000px",
            background: "rgb(64, 86, 86)",
            marginBottom: "2px",
          }}
        >
          <OneUserPlanningRow
            monthNumberOfDays={daysInMonth}
            NamesList={[Object.keys(usersList)[i], Object.values(usersList)[i]]}
            jobsWidth={jobsWidth}
            namesWidth={namesWidth}
            planningOgject={myNameIsInPlannings}
            onButtonClick={updateData}
          ></OneUserPlanningRow>
          
        </div>
      );
    }
  }
  return <>{elements} {chang  ?  <PlanningBooking></PlanningBooking> :<div></div>}</>;
  // return (
  //   <>
  //     <div className="space-y-1">
  //       {usersList.map((item, index) => (
  //         <div key={index} style={{height:"47px", width:"2000px", background:"rgb(64, 86, 86)"}}>
  //           {item}
  //         </div>
  //       ))}
  //     </div>
  //   </>
  // );
}

interface DaysNamesRowProps {
  monthNumberOfDays: number;
  NamesList: string[];
  namesWidth: string;
  jobsWidth: string;
}

interface OneUserPlanningRowProps {
  monthNumberOfDays: number;
  NamesList: string[];
  namesWidth: string;
  jobsWidth: string;
  planningOgject: any;
  onButtonClick: () => void;
}

function DaysNamesRow({
  monthNumberOfDays,
  NamesList,
  namesWidth,
  jobsWidth,
}: DaysNamesRowProps) {
  const daysDiv = [];
  for (var i = -1; i <= monthNumberOfDays; i++) {
    if (i === -1) {
      daysDiv.push(
        <button
          key={i}
          style={{
            height: "30px",
            width: namesWidth,
            //background: "rgb(50, 56, 66)",
            marginBottom: "2px",
            display: "flex",
            flexDirection: "column",
            marginRight: "2px",
            alignItems: "center",
            justifyContent: "space-around",
            fontSize: "0.6rem",
          }}
        ></button>
      );
    } else if (i === 0) {
      daysDiv.push(
        <button
          key={i}
          style={{
            height: "30px",
            width: jobsWidth,
            //background: "rgb(50, 56, 66)",
            marginBottom: "2px",
            display: "flex",
            flexDirection: "column",
            marginRight: "2px",
            alignItems: "center",
            justifyContent: "space-around",
            fontSize: "0.6rem",
          }}
        ></button>
      );
    } else {
      const theDayNameString = new Date(year, month - 1, i).toLocaleDateString(
        "en-US",
        { weekday: "short" }
      );
      const weekEnd =
        theDayNameString === "Sat" || theDayNameString === "Sun" ? true : false;

      daysDiv.push(
        <div
          key={i}
          style={{
            height: "30px",
            width: "60px",
            background: weekEnd ? "rgb(154, 156, 156)" : "rgb(51, 69, 69)",
            marginBottom: "2px",
            display: "flex",
            flexDirection: "row",
            marginRight: "2px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {theDayNameString}
        </div>
      );
    }
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        //margin: "8px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {daysDiv}
    </div>
  );
}

function DaysNumbersRow({
  monthNumberOfDays,
  NamesList,
  namesWidth,
  jobsWidth,
}: DaysNamesRowProps) {
  const daysDiv = [];
  for (var i = -1; i <= monthNumberOfDays; i++) {
    const theDayNameString = new Date(year, month - 1, i).toLocaleDateString(
      "en-US",
      { weekday: "short" }
    );
    const weekEnd =
      theDayNameString === "Sat" || theDayNameString === "Sun" ? true : false;
    if (i === -1) {
      daysDiv.push(
        <button
          key={i}
          style={{
            height: "30px",
            width: namesWidth,
            background: "rgb(50, 56, 66)",
            marginBottom: "2px",
            display: "flex",
            flexDirection: "column",
            marginRight: "2px",
            alignItems: "center",
            justifyContent: "space-around",
            fontSize: "0.6rem",
          }}
        >
          Name
        </button>
      );
    } else if (i === 0) {
      daysDiv.push(
        <button
          key={i}
          style={{
            height: "30px",
            width: jobsWidth,
            background: "rgb(50, 56, 66)",
            marginBottom: "2px",
            display: "flex",
            flexDirection: "column",
            marginRight: "2px",
            alignItems: "center",
            justifyContent: "space-around",
            fontSize: "0.6rem",
          }}
        >
          Job title
        </button>
      );
    } else {
      daysDiv.push(
        <div
          key={i}
          style={{
            height: "30px",
            width: "60px",
            background: weekEnd ? "rgb(154, 156, 156)" : "rgb(51, 69, 69)",
            marginBottom: "2px",
            display: "flex",
            flexDirection: "row",
            marginRight: "2px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {i}
        </div>
      );
    }
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        //margin: "8px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {daysDiv}
    </div>
  );
}
let dayWorkState = 0;

function OneUserPlanningRow({
  monthNumberOfDays,
  NamesList,
  namesWidth,
  jobsWidth,
  planningOgject,
  onButtonClick,
}: OneUserPlanningRowProps) {
  const daysDiv = [];

  for (var i = -1; i <= monthNumberOfDays; i++) {
    const theDayNameString = new Date(year, month - 1, i).toLocaleDateString(
      "en-US",
      { weekday: "short" }
    );
    const weekEnd =
      theDayNameString === "Sat" || theDayNameString === "Sun" ? true : false;
    if (i === -1) {
      daysDiv.push(
        <button //className="hover:bg-blue-700 rounded transition-colors duration-300"
        style={{ width: `${namesWidth}` }}
          className={`
          h-[47px] rgb(51, 69, 69) mb-[2px] flex flex-col mr-[2px] items-center justify-around text-xs
          transition-colors duration-200 hover:bg-gray-500
        `}
          key={i}
          // style={{
          //   height: "47px",
          //   width: namesWidth,
          //   background: "rgb(51, 69, 69)",
          //   marginBottom: "2px",
          //   display: "flex",
          //   flexDirection: "column",
          //   marginRight: "2px",
          //   alignItems: "center",
          //   justifyContent: "space-around",
          //   fontSize: "0.6rem",
          // }}
        >
          {NamesList[0]}
        </button>
      );
    } else if (i === 0) {
      daysDiv.push(
        <button
          key={i}
          style={{
            height: "47px",
            width: jobsWidth,
            background: "rgb(51, 69, 69)",
            marginBottom: "2px",
            display: "flex",
            flexDirection: "column",
            marginRight: "2px",
            alignItems: "center",
            justifyContent: "space-around",
            fontSize: "0.6rem",
          }}
        >
          {NamesList[1]}
        </button>
      );
    } else {
      if (weekEnd && doNotWorkWeekend) {
        daysDiv.push(
          <button
            className="h-[47px] w-[60px] bg-gray-400 mb-[2px] flex flex-col mr-[2px] items-center justify-around text-xs " //transition-colors duration-300 hover:bg-gray-300
            key={i}
            // style={{
            //   height: "47px",
            //   width: "60px",
            //   background: "rgb(154, 156, 156)",
            //   marginBottom: "2px",
            //   display: "flex",
            //   flexDirection: "column",
            //   marginRight: "2px",
            //   alignItems: "center",
            //   justifyContent: "space-around",
            //   fontSize: "0.6rem",
            // }}
          ></button>
        );
      } else {
        const random = Math.random() * 10;
        let todayShift = "";
        let workOnSite = true;
        let positionNumber = 0;
        if (Object.keys(planningOgject).includes(i.toString())) {
          todayShift = planningOgject[i.toString()]["Shift"];
          workOnSite = planningOgject[i.toString()]["Location"] === "On Site";
          positionNumber = planningOgject[i.toString()]["Position"];
        }
        daysDiv.push(
          <button
            className={`
            h-[47px] w-[60px] 
            ${
              todayShift === ""
                ? "bg-[rgb(245,49,49)] hover:bg-red-300"
                : workOnSite
                ? "bg-[rgb(10,204,152)] hover:bg-emerald-700"
                : "bg-[rgb(49,137,245)] hover:bg-blue-700"
            }
            mb-[2px] flex flex-col mr-[2px] 
            items-center justify-around
            ${todayShift !== "" ? "text-xs" : "text-sm"}
            transition-colors duration-200 
          `}
            key={i}
            // style={{
            //   height: "47px",
            //   width: "60px",
            //   background:
            //     todayShift === ""
            //       ? "rgb(245, 49, 49)"
            //       : workOnSite
            //       ? "rgb(10, 204, 152)"
            //       : "rgb(49, 137, 245)",
            //   marginBottom: "2px",
            //   display: "flex",
            //   flexDirection: "column",
            //   marginRight: "2px",
            //   alignItems: "center",
            //   justifyContent: "space-around",
            //   fontSize: todayShift !== "" ? "0.6rem" : "0.8rem",
            // }}
            onClick={() => {
              onButtonClick();
            }}
          >
            {todayShift !== "" ? (
              <>
                <div>{todayShift}</div>
                {workOnSite ? <div>P: {positionNumber}</div> : <div>W@H</div>}
              </>
            ) : (
              <div>X</div>
            )}
          </button>
        );
      }
    }
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        //margin: "8px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {daysDiv}
      
    </div>
  );
}

function PlanningBooking() {
  const [switcher1, setswitcher] = useState(true);
  const element = switcher1 ? (
    <div
      style={{
        position: "fixed",
        height: "100vh",
        width: "100vw",
        background: "white",
        opacity: 0.99,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          height: "85vh",
          width: "70vw",
          background: "rgb(55, 62, 100)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "center",
          padding: "10px",
        }}
      >
        <div
          style={{
            height: "10vh",
            width: "65vw",
            background: "rgb(99, 104, 133)",
          }}
        >
          calendar with radio buttons
        </div>
        <div style={{ display: "flex", flexDirection: "row" }}>
          <div
            style={{
              height: "10vh",
              width: "20vw",
              background: "rgb(99, 104, 133)",
              margin: "10px",
            }}
          >
            Start shift --- End shift
          </div>
          <div
            style={{
              height: "10vh",
              width: "20vw",
              background: "rgb(99, 104, 133)",
              margin: "10px",
              fontSize: "0.9rem",
            }}
          >
            On Site --- W@H
          </div>
        </div>

        <div
          style={{
            height: "45vh",
            width: "65vw",
            background: "rgb(99, 104, 133)",
            margin: "10px",
            fontSize: "0.9rem",
          }}
        >
          Positions grid
        </div>
        <div
          style={{
            height: "10vh",
            width: "20vw",
            background: "rgb(99, 104, 133)",
            margin: "10px",
            fontSize: "0.9rem",
          }}
        >
          Buttons Cansel/Validate
        </div>

        <div style={{ position: "inherit", top: "0", right: "0" }}>
          <button
            onClick={() => {
              setswitcher(false);
            }}
          >
            X
          </button>
        </div>
      </div>
    </div>
  ) : (
    <div>dont</div>
  );
  return <>{element}</>;
}

export default function Home() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <LogInPage></LogInPage>
      
    </div>
  );
}

/**
 * LogInPage
 * 
 * MainContainer 
 *   {
 *     AppBar 
 *     CoreContainer 
 *       {
 *         MonthChangingBar {BackButton MonthName NextButton}
 *         AllPlanningsContainer 
 *           {
 *             PlanningRows {Buttons}
 *           }
 *         PlanningBookView
 *         UserInfoView
 * 
 *       }
 *   } 
 */
