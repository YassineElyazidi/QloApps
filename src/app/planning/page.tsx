"use client";

//import * as XLSX from 'xlsx';
import * as XLSX from "xlsx-js-style";
import logo from '../assets/downloadLogo.png';
import open from '../assets/openFile.png';

import {
  JSXElementConstructor,
  ReactElement,
  ReactNode,
  ReactPortal,
  use,
  useEffect,
  useState,
} from "react";

function Buttons({
  buttonType,
  buttonText,
  rowHeight,
  dayNumber,
  planningObj,
  setupMyPlanning,
  updateContainer,
  userNAME,
  theMonth,
}: buttonInterface) {
  //const viewWidth = window.innerWidth;
  const NamesWidth = "160px";
  const jobWidth = "140px";
  const buttonWidth = "60.5px"; //((viewWidth*0.9 -350 - 80)/30).toString()+"px";// "60.5px"; //

  let button = (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: rowHeight,
        width: buttonWidth,
        background: "green",
        marginRight: "3px",
        fontSize: `${Math.max(8, parseInt(buttonWidth) / 10)}px`,
      }}
    >
      {buttonText}
    </div>
  );

  if (buttonType === "userName") {
    button = (
      <button
        className={`text-xs  ${
          buttonText === ""
            ? "bg-transparent"
            : buttonText === "User Name"
            ? "bg-gray-500"
            : "bg-gray-700 hover:bg-[rgb(70,95,88)]"
        }`}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: rowHeight,
          width: NamesWidth,
          fontSize: `${Math.max(8, parseInt(rowHeight) / 5)}px`,
          marginRight: "2px",
        }}
        onClick={() => {
          if (buttonText !== "User Name") {
            if (Object.keys(usersGadgetList).includes(buttonText)) {
              if (Object.keys(usersGadgetList[buttonText]).length > 0) {
                const vv = Object.keys(usersGadgetList[buttonText]);
                console.log(buttonText + " :: " + vv);
              }
            }
            //setupMyPlanning(5);
            updateContainer(
              <UserInfoView
                updateContainer={(vv) => {
                  updateContainer(vv);
                }}
                userName={buttonText}
              ></UserInfoView>
            );
          }
        }}
      >
        {buttonText}
      </button>
    );
  }

  if (buttonType === "Job") {
    button = (
      <div
        className={`text-xs ${
          buttonText === ""
            ? "bg-transparent"
            : buttonText === "Job Title"
            ? "bg-gray-500"
            : "bg-gray-800"
        }`}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: rowHeight,
          width: jobWidth,
          marginRight: "2px",
          fontSize: `${Math.max(8, parseInt(rowHeight) / 5)}px`,
        }}
      >
        {buttonText}
      </div>
    );
  }

  let workOnSite = "";
  let porision = 0;
  if (buttonType === "WK") {
    button = (
      <div
        className="bg-gray-400 overflow-hidden"
        style={{
          marginRight: "2px",
          fontSize: `${Math.max(8, parseInt(buttonWidth) / 10)}px`,
          height: rowHeight,
          width: buttonWidth,
        }}
      >
        {buttonText}
      </div>
    );
  }

  if (buttonType === "WorkDay") {
    let todayShift = "";

    try {
      todayShift = planningObj[dayNumber]["Shift"];
      workOnSite = planningObj[dayNumber]["Location"];
      porision = planningObj[dayNumber]["Position"];
    } catch (er) {}
    button = (
      <button
        className={`
                ${
                  todayShift === ""
                    ? "bg-red-400 hover:bg-red-300"
                    : todayShift === "Congé"
                    ? "bg-purple-500  hover:bg-fuchsia-800"
                    : todayShift === "Sick"
                    ? "bg-black  hover:bg-gray-600"
                    : workOnSite === "On Site"
                    ? "bg-[rgb(10,204,152)] hover:bg-emerald-700"
                    : "bg-[rgb(49,137,245)] hover:bg-blue-700"
                }
                flex-col
                items-center justify-around
                ${todayShift !== "" ? "text-xs" : "text-sm"}
                transition-colors duration-200
              `}
        style={{
          marginRight: "2px",
          fontSize: `${Math.max(
            6,
            Math.min(parseInt(buttonWidth), parseInt(rowHeight)) / 4
          )}px`,
          height: rowHeight,
          width: buttonWidth,
        }}
        onClick={() => {
          //setupMyPlanning(dayNumber);
          updateContainer(
            <PlanningBookView
              month={theMonth}
              userName={userNAME}
              DayNumber={dayNumber}
              switcher={true}
              setupMyPlanning={(vvv) => {
                console.log("ffffffffffffff :: " + vvv);
                if (!vvv) {
                  updateContainer(<div></div>);
                }
              }}
            ></PlanningBookView>
          );
        }}
      >
        {todayShift === "" ? (
          "X"
        ) : todayShift === "Congé" ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-around",
              alignItems: "center",
              height: rowHeight,
            }}
          >
            <div>{todayShift}</div>
            ✈️
          </div>
        ) : todayShift === "Sick" ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-around",
              alignItems: "center",
              height: rowHeight,
            }}
          >
            <div>{todayShift}</div>
            🤮
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-around",
              alignItems: "center",
              height: rowHeight,
            }}
          >
            <div>{todayShift}</div>
            <div>{porision == 0 ? workOnSite : "P : " + porision}</div>
          </div>
        )}
      </button>
    );
  }

  if (buttonType === "DateInfo") {
    button = (
      <div
        className={`
                bg-[rgb(96,96,99)]
                flex flex-col mr-[2px]
                items-center justify-around
                overflow-hidden
              `}
        style={{
          fontSize: `${Math.max(
            6,
            Math.min(parseInt(buttonWidth), parseInt(rowHeight)) / 2
          )}px`,
          height: rowHeight,
          width: buttonWidth,
          marginRight: "2px",
        }}
      >
        {buttonText}
      </div>
    );
  }

  return button;
}

function RowOfButtons({
  year,
  month,
  rowHeight,
  myUserName,
  myUserJob,
  rowIndex,
  daysInMonth,
  usersPlannings,
  doNotWorkWeekend,
  setupMyPlanning,
  updateContainer,
}: RowOfButtonsInterface) {
  //<Buttons buttonType="BB" buttonText="Text" userName={usersObject[i]} setupMyPlanning={()=>{}}></Buttons>
  const buttonsRow = [];

  for (var i = -1; i <= daysInMonth; i++) {
    const theDayNameString = new Date(year, month - 1, i).toLocaleDateString(
      "en-US",
      { weekday: "short" }
    );
    const weekEnd =
      theDayNameString === "Sat" || theDayNameString === "Sun" ? true : false;

    if (rowIndex === -2) {
      /// Date names row
      if (i === -1) {
        /// Empty name button******
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="userName"
            buttonText=""
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={() => {}}
          ></Buttons>
        );
      } else if (i === -0) {
        /// Empty Job Button
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="Job"
            buttonText=""
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={() => {}}
          ></Buttons>
        );
      } else {
        const theDayNameString = new Date(
          year,
          month - 1,
          i
        ).toLocaleDateString("en-US", { weekday: "short" });
        /// Date day name
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="DateInfo"
            buttonText={theDayNameString}
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={() => {}}
          ></Buttons>
        );
      }
    } else if (rowIndex === -1) {
      //// Date numbers row
      if (i === -1) {
        /// Empty name button*******
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="userName"
            buttonText="User Name"
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={(vv) => {}}
          ></Buttons>
        );
      } else if (i === -0) {
        /// Empty Job Button
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="Job"
            buttonText="Job Title"
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={() => {}}
          ></Buttons>
        );
      } else {
        /// Date day number
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="DateInfo"
            buttonText={i.toString()}
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={() => {}}
          ></Buttons>
        );
      }
    } else {
      /// One user planning row
      if (i === -1) {
        /// user name button
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="userName"
            buttonText={myUserName}
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={(vv) => {
              updateContainer(vv);
            }}
          ></Buttons>
        );
      } else if (i === -0) {
        /// user Job Button
        buttonsRow.push(
          <Buttons
            key={i}
            rowHeight={rowHeight}
            buttonType="Job"
            buttonText={myUserJob}
            planningObj={{}}
            dayNumber={i}
            theMonth={month}
            userNAME={myUserName}
            setupMyPlanning={() => {}}
            updateContainer={() => {}}
          ></Buttons>
        );
      } else {
        /// User Day planning
        if (weekEnd && doNotWorkWeekend) {
          buttonsRow.push(
            <Buttons
              buttonType="WK"
              rowHeight={rowHeight}
              buttonText=""
              planningObj={{}}
              dayNumber={i}
              theMonth={month}
              userNAME={myUserName}
              setupMyPlanning={() => {}}
              updateContainer={() => {}}
              key={i}
            ></Buttons>
          );
        } else {
          let todayShift = "";
          let workOnSite = true;
          // let pobj = {};
          // if (Object.keys(usersPlannings).includes(myUserName)) {
          //   if(Object.keys(usersPlannings[myUserName]).includes(year.toString())){
          //     if (
          //       Object.keys(usersPlannings[myUserName][year]).includes(
          //         month.toString()
          //       )
          //     ) {
          //       if (
          //         Object.keys(
          //           usersPlannings[myUserName][year][month.toString()]
          //         ).includes(i.toString())
          //       ) {
          //         //console.log("kk kk :: " +i +" : " +Object.keys(usersPlannings[myUserName][year]));
          //         pobj = usersPlannings[myUserName][year][month];
          //       }
          //     }
          //   }

          // }

          buttonsRow.push(
            <Buttons
              buttonType="WorkDay"
              rowHeight={rowHeight}
              buttonText={todayShift}
              planningObj={usersPlannings}
              dayNumber={i}
              theMonth={month}
              userNAME={myUserName}
              setupMyPlanning={(param) => {
                setupMyPlanning(param);
              }}
              updateContainer={(vv) => {
                updateContainer(vv);
              }}
              key={i}
            ></Buttons>
          );
        }
      }
    }
  }
  return (
    <div
      style={{
        height: rowHeight,
        display: "flex",
        flexDirection: "row",
        //margin: "8px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {buttonsRow}
    </div>
  );
}

interface PlanningRows {
  year: number;
  month: number;
  rowHeight: string;
  usersObject: {};
  daysInMonth: number;
  usersPlannings: any;
  doNotWorkWeekend: boolean;
  rowIndex: number;
  setupMyPlanning: (ii: number, user: string) => void;
  updateContainer: (vv: any) => void;
}

interface RowOfButtonsInterface {
  year: number;
  month: number;
  rowHeight: string;
  myUserName: string;
  myUserJob: string;
  daysInMonth: number;
  usersPlannings: any;
  doNotWorkWeekend: boolean;
  rowIndex: number;
  setupMyPlanning: (i: number) => void;
  updateContainer: (vv: any) => void;
}

function PlanningRows({
  year,
  month,
  rowHeight,
  rowIndex,
  usersObject,
  daysInMonth,
  usersPlannings,
  doNotWorkWeekend,
  setupMyPlanning,
  updateContainer,
}: PlanningRows) {
  const rowElement = [];
  const jobsWidth = "10px";
  const namesWidth = "10px";

  function myfunc(ii: number, user: string) {
    setupMyPlanning(ii, user);
    //console.log(":: " +user +"  :: " +ii);
  }

  /// start for -2,
  for (let i = -2; i < Object.keys(usersObject).length; i++) {
    if (i === -2) {
      rowElement.push(
        <div
          key={i}
          style={{
            height: "30px",
            //width: "2000px",
            background: "rgb(64, 86, 86)",
            marginBottom: "2px",
          }}
        >
          <RowOfButtons
            year={year}
            month={month}
            rowHeight="30px"
            rowIndex={i}
            doNotWorkWeekend={doNotWorkWeekend}
            myUserName=""
            myUserJob=""
            daysInMonth={daysInMonth}
            usersPlannings={{}}
            setupMyPlanning={() => {}}
            updateContainer={(vv) => {}}
          ></RowOfButtons>
        </div>
      );
    } else if (i === -1) {
      rowElement.push(
        <div
          key={i}
          style={{
            height: "30px",
            //width: "2000px",
            background: "rgb(64, 86, 86)",
            marginBottom: "2px",
          }}
        >
          <RowOfButtons
            year={year}
            month={month}
            rowHeight="30px"
            rowIndex={i}
            doNotWorkWeekend={doNotWorkWeekend}
            myUserName=""
            myUserJob=""
            daysInMonth={daysInMonth}
            usersPlannings={{}}
            setupMyPlanning={() => {}}
            updateContainer={(vv) => {}}
          ></RowOfButtons>
        </div>
      );
    } else {
      let oneUserPlannings = {};
      let user = Object.keys(usersObject)[i];
      if (Object.keys(usersPlannings).includes(user)) {
        if (Object.keys(usersPlannings[user]).includes(year.toString())) {
          if (
            Object.keys(usersPlannings[user][year]).includes(month.toString())
          ) {
            oneUserPlannings = usersPlannings[user][year][month];
          }
        }
      }

      rowElement.push(
        <div
          key={i}
          style={{
            height: "47px",
            background: "rgb(64, 86, 86)",
            marginBottom: "2px",
          }}
        >
          <RowOfButtons
            year={year}
            month={month}
            rowHeight="47px"
            rowIndex={i}
            doNotWorkWeekend={doNotWorkWeekend}
            myUserName={user}
            myUserJob={(Object.values(usersObject)[i] as string).toString()}
            daysInMonth={daysInMonth}
            usersPlannings={oneUserPlannings} //usersPlannings
            setupMyPlanning={(param) => {
              myfunc(param, user);
            }}
            updateContainer={(vv) => {
              updateContainer(vv);
            }}
          ></RowOfButtons>
        </div>
      );
    }
  }

  return (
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
      {rowElement}
    </div>
  );
}

function UserInfoView({ updateContainer, userName }: UserInfoViewInterface) {
  //const userObject = myTeams["Fes"][userName]
  function findMemberInCity(teams: any, cityName: string, memberName: string) {
    return teams[cityName]?.find(
      (member: { name: string }) => member.name === memberName
    );
  }

  // Usage:
  const member = findMemberInCity(myTeams, "Fes", userName);
  const [doncName, setDocName] = useState("");
  const textSize = window.innerWidth / 80;

  return (
    <div
      style={{
        position: "fixed",
        height: "90%",
        width: "90%",
        background: "white",
        border: "1px solid #000000",
        borderRadius: "5px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "start",
        alignItems: "start",
        padding: "10px",
        fontSize: +textSize + "px",
      }}
    >
      <div
        style={{
          height: "100%",
          width: "60%",
          background: "white",
          border: "1px solid #000000",
          borderRadius: "5px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "start",
          padding: "10px",
          overflowY: "scroll",
        }}
      >
        <div
          className="hover:bg-amber-900"
          style={{
            //background: "white",
            position: "relative",
            border: "1px solid #000000",
            borderRadius: "5px",
            display: "flex",
            flexDirection: "row",
            justifyContent: "start",
            alignItems: "start",
            padding: "10px",
          }}
        >
          <button
            onClick={() => {
              updateContainer(<></>);
            }}
          >
            X
          </button>
        </div>
        <div style={{ marginBottom: "20px" }}>{userName}</div>
        <div>Job title: {member["role"]}</div>
        <div style={{ marginBottom: "20px", marginTop: "20px" }}>
          Owned Devices :
        </div>

        <div style={{ marginLeft: "50px" }}>
          {member?.gadget ? (
            Object.keys(member.gadget).map((gadgetKey) => (
              <div key={gadgetKey}>
                <strong>{gadgetKey}</strong>:
                {member.gadget[gadgetKey].map((item: any, index: any) => (
                  <div key={index} style={{ marginLeft: "20px" }}>
                    {Object.entries(item).map(([key, value]) => (
                      <div
                        key={key}
                        style={{ display: "flex", flexDirection: "row" }}
                      >
                        <div style={{ width: "120px", marginLeft: "80px" }}>
                          {key}:
                        </div>{" "}
                        {value as string}{" "}
                        <button
                          className="hover:bg-green-300 rounded-full"
                          style={{ marginLeft: "10px", width: "20px" }}
                          onClick={() => {
                            setDocName(value as string);
                          }}
                        >
                          <img src={open.src} alt="Logo" style={{ width: '150px', height: 'auto' }} />
                        </button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))
          ) : (
            <div>No gadgets available</div>
          )}
        </div>
      </div>
      <div
        style={{
          height: "100%",
          width: "40%",
          background: "white",
          border: "1px solid #000000",
          borderRadius: "5px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "center",
          padding: "10px",
          marginLeft: "5px",
        }}
      >
        <div>Images</div>
        <div>{doncName}</div>
        <div
          style={{
            height: "100%",
            width: "100%",
            background: "white",
            border: "1px solid #000000",
            borderRadius: "5px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "10px",
            marginLeft: "5px",
            fontSize: "9px",
          }}
        >
          {doncName === ""
            ? "No image"
            : "Image of " + doncName + " discharge document"}
        </div>
      </div>
    </div>
  );
}

function PlanningBookView({
  month,
  userName,
  DayNumber,
  switcher,
  setupMyPlanning,
}: PlanningBookViewInterface) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const buttonsRow = [];
  const [mySelectionObject, setMySelectionObject] = useState<any>({});

  if (Object.keys(mySelectionObject).length < 1) {
    console.log("kkk lllllllllllllllllll");
    for (let j = DayNumber; j <= daysInMonth; j++) {
      setMySelectionObject((vv: any) => {
        const newVV = JSON.parse(JSON.stringify(vv));

        if (!newVV[month]) {
          newVV[month] = {};
        }
        newVV[month][j] = {
          Selected: "No",
          Planning: "NON",
          Location: "On Site",
          Position: "NON",
        };
        return newVV;
      });
    }
  }

  console.log(mySelectionObject);

  function ToggleSwitch({
    isOn,
    handleToggle,
  }: {
    isOn: boolean;
    handleToggle: any;
  }) {
    return (
      <label
        style={{
          position: "relative",
          display: "inline-block",
          width: "50px",
          height: "20px",
        }}
      >
        <input
          type="checkbox"
          checked={isOn}
          onChange={handleToggle}
          style={{
            opacity: 0,
            width: 0,
            height: 0,
          }}
        />
        <span
          style={{
            position: "absolute",
            cursor: "pointer",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: isOn ? "blue" : "rgb(57, 179, 134)",
            transition: ".4s",
            borderRadius: "34px",
          }}
        >
          <span
            style={{
              position: "absolute",
              height: "16px",
              width: "16px",
              left: "2px",
              bottom: "2px",
              backgroundColor: "white",
              transition: ".4s",
              borderRadius: "50%",
              transform: isOn ? "translateX(26px)" : "translateX(0)",
            }}
          />
        </span>
      </label>
    );
  }

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (
      mySelectionObject[month] &&
      typeof mySelectionObject[month] === "object"
    ) {
      Object.keys(mySelectionObject[month]).forEach((day) => {
        if (
          mySelectionObject[month][day] &&
          (mySelectionObject[month][day]["Planning"] === "NON" ||
            mySelectionObject[month][day]["Planning"] === "Group")
        ) {
          const mySelectionObject1 = { ...mySelectionObject };
          mySelectionObject1[month][day]["Planning"] = event.target.value;
          setMySelectionObject(mySelectionObject1);
        }
      });
    }
  };

  const handleListChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
    i: number
  ) => {
    if (
      mySelectionObject[month] &&
      typeof mySelectionObject[month] === "object"
    ) {
      if (mySelectionObject[month][i]) {
        const mySelectionObject1 = { ...mySelectionObject };
        mySelectionObject1[month][i]["Planning"] = event.target.value;
        setMySelectionObject(mySelectionObject1);
        console.log("AAAAAAA :: " + mySelectionObject[month][i]["Planning"]);
      }
    }
  };

  console.log("yaaaaaaaaaassine");

  function getValue(month: number, day: number, key: string): string {
    try {
      const value = mySelectionObject?.[month]?.[day]?.[key] as string;
      //console.log("Retrieved value *******:", day);
      return value ?? "";
    } catch (er) {
      console.log("jaaaaaaaa ER :: ");
      return "";
    }
  }

  function dayColor(i: number): string {
    let color = "";
    //mySelectionObject?.[month]?.[i]?.["Selected"] === "No" ? "transparent" : mySelectionObject?.[month]?.[i]?.["Planning"] === "Congé" ? "purple" : "blue",
    if (mySelectionObject?.[month]?.[i]?.["Selected"] === "No") {
      color = "transparent";
    } else {
      if (mySelectionObject?.[month]?.[i]?.["Planning"] === "Congé") {
        color = "purple";
      } else if (mySelectionObject?.[month]?.[i]?.["Planning"] === "Sick") {
        color = "black";
      } else if (mySelectionObject?.[month]?.[i]?.["Location"] !== "On Site") {
        color = "blue";
      } else {
        color = "green";
      }
    }
    return color;
  }

  for (let i = DayNumber; i <= daysInMonth; i++) {
    const theDayNameString = new Date(year, month - 1, i).toLocaleDateString(
      "en-US",
      { weekday: "short" }
    );
    const weekEnd =
      theDayNameString === "Sat" || theDayNameString === "Sun" ? true : false;

    buttonsRow.push(
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
        key={i}
      >
        <button
          key={i}
          onClick={() => {
            if (!weekEnd) {
              if (mySelectionObject?.[month]?.[i]?.["Selected"] === "No") {
                const mySelectionObject1 = { ...mySelectionObject };
                mySelectionObject1[month][i]["Selected"] = "Selected";
                setMySelectionObject(mySelectionObject1);
              } else {
                const mySelectionObject1 = { ...mySelectionObject };
                mySelectionObject1[month][i]["Selected"] = "No";
                mySelectionObject1[month][i]["Location"] = "On Site";
                mySelectionObject1[month][i]["Planning"] = "Group";
                mySelectionObject1[month][i]["Position"] = "NON";
                setMySelectionObject(mySelectionObject1);
              }
            }
          }}
          className={`
          hover:bg-amber-500
        border rounded-lg
        ${DayNumber === i ? "border-amber-600" : "border-gray-300"}
        `}
          style={{
            margin: "5px",
            padding: "3px",
            height: "90px",
            width: weekEnd ? "50px" : "80px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-around",
            background: weekEnd ? "grey" : dayColor(i),
          }}
        >
          {theDayNameString}
          <div>{i}</div>
          {weekEnd ? (
            <div></div>
          ) : (
            <input
              type="radio"
              value={i}
              checked={mySelectionObject?.[month]?.[i]?.["Selected"] !== "No"}
              onChange={() => {}}
            ></input>
          )}
        </button>
        <div>
          {mySelectionObject?.[month]?.[i]?.["Selected"] !== "No" &&
          !weekEnd ? (
            <select
              id="options2"
              style={{ color: "black", width: "70px", fontSize: "11px" }}
              value={getValue(month, i, "Planning")}
              onChange={(vv) => {
                handleListChange(vv, i);
              }}
            >
              <option value="Group">Group</option>
              <option value="Congé">Congé</option>
              <option value="Sick">Sick</option>
              <option value="09H - 18H">09H - 18H</option>
              <option value="10H - 19H">10H - 19H</option>
              <option value="11H - 20H">11H - 20H</option>
              <option value="12H - 21H">12H - 21H</option>
              <option value="13H - 22H">13H - 22H</option>
              <option value="14H - 23H">14H - 23H</option>
              <option value="15H - 00H">15H - 00H</option>
              <option value="16H - 01H">16H - 01H</option>
            </select>
          ) : (
            <div style={{ color: "transparent" }}>.</div>
          )}
        </div>

        <div>
          {mySelectionObject?.[month]?.[i]?.["Selected"] !== "No" &&
          mySelectionObject?.[month]?.[i]?.["Planning"] !== "Congé" &&
          mySelectionObject?.[month]?.[i]?.["Planning"] !== "Sick" ? (
            <ToggleSwitch
              isOn={mySelectionObject?.[month]?.[i]?.["Location"] !== "On Site"}
              handleToggle={() => {
                if (!weekEnd) {
                  if (
                    mySelectionObject?.[month]?.[i]?.["Location"] === "On Site"
                  ) {
                    const mySelectionObject1 = { ...mySelectionObject };
                    mySelectionObject1[month][i]["Location"] = "AtHome";
                    mySelectionObject1[month][i]["Position"] = "NON";
                    setMySelectionObject(mySelectionObject1);
                  } else {
                    const mySelectionObject1 = { ...mySelectionObject };
                    mySelectionObject1[month][i]["Location"] = "On Site";
                    setMySelectionObject(mySelectionObject1);
                  }
                }
              }}
            />
          ) : (
            <div style={{ color: "transparent" }}>.</div>
          )}
        </div>
        <div>
          {mySelectionObject?.[month]?.[i]?.["Position"] === "NON" ||
          mySelectionObject?.[month]?.[i]?.["Position"] === "NONNON" ||
          mySelectionObject?.[month]?.[i]?.["Location"] === "AtHome" ? (
            <div style={{ color: "transparent" }}>.</div>
          ) : (
            <div style={{ marginTop: "5px" }}>
              P : {mySelectionObject?.[month]?.[i]?.["Position"]}
            </div>
          )}
        </div>
      </div>
    );
  }
  const container = (
    <div style={{ display: "flex", flexDirection: "row", margin: "4px" }}>
      {buttonsRow}
    </div>
  );

  const planningPositions: any = [];
  let daysToBook: number[] = [];
  let freePositions: number[] = [];

  function setListOfPositions() {
    daysToBook = [];
    for (let i = 0; i < Object.keys(mySelectionObject).length; i++) {
      for (let j = DayNumber; j <= daysInMonth; j++) {
        const theDayNameString = new Date(
          year,
          month - 1,
          j
        ).toLocaleDateString("en-US", { weekday: "short" });
        if (
          mySelectionObject?.[month]?.[j]?.["Selected"] !== "No" &&
          mySelectionObject?.[month]?.[j]?.["Location"] === "On Site" &&
          mySelectionObject?.[month]?.[j]?.["Planning"] !== "Sick" &&
          mySelectionObject?.[month]?.[j]?.["Planning"] !== "Congé" &&
          (mySelectionObject?.[month]?.[j]?.["Position"] === "NON" ||
            mySelectionObject?.[month]?.[j]?.["Position"] === "NONNON")
        ) {
          if (mySelectionObject?.[month]?.[j]?.["Position"] === "NON") {
            daysToBook.push(j);
          }
          planningPositions.push(
            //<div key={j}>{j}</div>
            <button
              key={j}
              style={{
                marginRight: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                height: "70px",
                width: "60px",
                background:
                  mySelectionObject?.[month]?.[j]?.["Position"] === "NON" ||
                  mySelectionObject?.[month]?.[j]?.["Position"] === "NONNON"
                    ? "grey"
                    : "green",
                borderStyle: "solid", //"2px solid rgb(234,342,45)",
                borderWidth: "2px",
                borderColor:
                  mySelectionObject?.[month]?.[j]?.["Position"] === "NONNON"
                    ? "transparent"
                    : "green",
              }}
              onClick={() => {
                if (mySelectionObject?.[month]?.[j]?.["Position"] === "NON") {
                  const mySelectionObject1 = { ...mySelectionObject };
                  mySelectionObject1[month][j]["Position"] = "NONNON";
                  setMySelectionObject(mySelectionObject1);
                } else if (
                  mySelectionObject?.[month]?.[j]?.["Position"] === "NONNON"
                ) {
                  const mySelectionObject1 = { ...mySelectionObject };
                  mySelectionObject1[month][j]["Position"] = "NON";
                  setMySelectionObject(mySelectionObject1);
                }
              }}
            >
              <div>{theDayNameString}</div>
              <div>{j}</div>
              <input
                type="radio"
                checked={
                  mySelectionObject?.[month]?.[j]?.["Position"] === "NON"
                }
                onChange={() => {}}
              ></input>
            </button>
          );
        }
      }
    }
  }
  setListOfPositions();

  function getplannedDays(): number[] {
    let myDays: number[] = [];
    for (let i = 0; i < Object.keys(mySelectionObject).length; i++) {
      for (let j = DayNumber; j <= daysInMonth; j++) {
        const theDayNameString = new Date(
          year,
          month - 1,
          j
        ).toLocaleDateString("en-US", { weekday: "short" });
        if (
          mySelectionObject?.[month]?.[j]?.["Selected"] !== "No" //&&
          //mySelectionObject?.[month]?.[j]?.["Location"] === "On Site" &&
          //mySelectionObject?.[month]?.[j]?.["Planning"] !== "Group"
        ) {
          myDays.push(j);
          if (
            mySelectionObject?.[month]?.[j]?.["Planning"] === "NON" ||
            mySelectionObject?.[month]?.[j]?.["Planning"] === "Group" ||
            mySelectionObject?.[month]?.[j]?.["Position"] === "NONNON"
          ) {
            myDays = [];
            break;
          }
        }
      }
    }
    return myDays;
  }
  function reservedPositions() {
    freePositions = [];
    for (let i = 1; i <= Object.keys(platformPositions).length; i++) {
      if (Object.keys(platformPositions).includes(i.toString())) {
        if (!platformPositions[i][month]) {
          platformPositions[i][month] = {};
        }
        const hasMatch = daysToBook.some((item) =>
          Object.keys(platformPositions[i][month]).includes(item.toString())
        );
        if (!hasMatch) {
          freePositions.push(i);
        }
      }
    }
  }

  reservedPositions();

  const allPlatformPosition: any = [];

  function positionsContainer() {
    if (daysToBook.length > 0) {
      for (let i = 1; i <= Object.keys(platformPositions).length; i++) {
        allPlatformPosition.push(
          <button
            key={i}
            style={{
              height: "70px",
              width: "50px",
              margin: "5px",
              background: freePositions.includes(i) ? "green" : "red",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => {
              if (freePositions.includes(i)) {
                const mySelectionObject1 = { ...mySelectionObject };
                for (let k = 0; k < daysToBook.length; k++) {
                  mySelectionObject1[month][daysToBook[k]]["Position"] = i;
                }
                setMySelectionObject(mySelectionObject1);
              }
            }}
          >
            {i}
          </button>
        );
      }
    }
  }

  positionsContainer();

  return (
    <div
      style={{
        width: "90vw",
        height: "90vh",
        background: "rgb(149,194,182)",
        position: "fixed",
        display: "flex",
        alignItems: "center",
        justifyContent: "start",
        color: "white",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: "6%",
          width: "100%",
          background: "rgb(34, 125, 91)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        User : {userName}
      </div>

      <div style={{ display: "flex", flexDirection: "row", width: "100%" }}>
        <div
          className="border "
          style={{
            width: "100px",
            margin: "0px",
            height: "200px",
            background: "transparent",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "15px", marginTop: "20px", height: "50px" }}>
            Day
          </div>
          <div style={{ fontSize: "12px", marginTop: "10px" }}>Planning</div>
          <div style={{ fontSize: "10px", marginTop: "10px" }}>
            On Site / W@H
          </div>
          <div style={{ fontSize: "12px", marginTop: "10px" }}>Position</div>
        </div>
        <div
          //className="border "
          style={{
            height: "200px",
            width: "100%",
            //background:"green",
            //position: "relative",
            overflowY: "auto",
            //overflowX: "scroll",
            display: "flex",
            flexDirection: "row",
          }}
        >
          {container}
        </div>
      </div>

      <div
        style={{
          height: "6vh",
          width: "20vw",
          background: "rgb(99, 104, 133)",
          margin: "10px",
          fontSize: "0.9rem",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        Group Shift :
        <select
          id="options"
          style={{ background: "rgb(99, 104, 133)" }}
          value={getValue(month, 1, "Planning")}
          onChange={(vv) => {
            handleChange(vv);
          }}
        >
          <option value="">--planning--</option>
          <option value="Congé">Congé</option>
          <option value="09H - 18H">09H - 18H</option>
          <option value="10H - 19H">10H - 19H</option>
          <option value="11H - 20H">11H - 20H</option>
          <option value="12H - 21H">12H - 21H</option>
          <option value="13H - 22H">13H - 22H</option>
          <option value="14H - 23H">14H - 23H</option>
          <option value="15H - 00H">15H - 00H</option>
          <option value="16H - 01H">16H - 01H</option>
        </select>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "150px",
          width: "60vw",
          alignItems: "center",
          justifyContent: "center",
          marginTop: "10px",
        }}
      >
        Days that need to book position for
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            height: "100px",
            width: "60vw",
            alignItems: "center",
            justifyContent: "start",
            overflowX: "auto",
          }}
        >
          <div style={{ display: "flex", flexDirection: "row" }}>
            {planningPositions}
          </div>
        </div>
      </div>

      <div
        style={{
          height: "35vh",
          width: "65vw",
          background: "rgb(99, 104, 133)",
          margin: "10px",
          fontSize: "0.9rem",
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gap: "6px",
        }}
      >
        {allPlatformPosition}
      </div>

      <div
        style={{
          height: "10vh",
          width: "20vw",
          //background: "rgb(99, 104, 133)",
          margin: "10px",
          fontSize: "0.9rem",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
        }}
      >
        <button
          key={"close"}
          onClick={() => {
            //setselectedDays([]);
            setupMyPlanning(false);
          }}
          className="ml-10 p-1 hover:bg-amber-950"
          style={{
            width: "80px",
            height: "40px",
            margin: "20px",
            background: "rgb(99, 104, 133)",
          }}
        >
          Close
        </button>

        <button
          key={"validate"}
          className="ml-10 p-1 hover:bg-amber-950"
          style={{
            width: "80px",
            height: "40px",
            margin: "20px",
            background: "rgb(99, 104, 133)",
          }}
          onClick={() => {
            try {
              if (daysToBook.length < 1 && getplannedDays().length > 0) {
                const exportPlanning = structuredClone(mySelectionObject);
                for (let m = 0; m < Object.keys(exportPlanning).length; m++) {
                  if (exportPlanning[Object.keys(exportPlanning)[m]]) {
                    for (let d = DayNumber; d <= daysInMonth; d++) {
                      if (getplannedDays().includes(d)) {
                        delete exportPlanning[Object.keys(exportPlanning)[m]][
                          d
                        ]["Selected"];
                        /// Update positions
                        if (
                          exportPlanning[Object.keys(exportPlanning)[m]][d][
                            "Position"
                          ] !== "NON" &&
                          exportPlanning[Object.keys(exportPlanning)[m]][d][
                            "Position"
                          ] !== "NONNON"
                        ) {
                          if (
                            !platformPositions[
                              exportPlanning[Object.keys(exportPlanning)[m]][d][
                                "Position"
                              ]
                            ][month][d]
                          ) {
                            platformPositions[
                              exportPlanning[Object.keys(exportPlanning)[m]][d][
                                "Position"
                              ]
                            ][month][d] = {};
                          }
                          platformPositions[
                            exportPlanning[Object.keys(exportPlanning)[m]][d][
                              "Position"
                            ]
                          ][month][d] = {
                            User: userName,
                            Shift:
                              exportPlanning[Object.keys(exportPlanning)[m]][d][
                                "Planning"
                              ],
                          };
                        }
                        /// Update UsersPlannings
                        if (!usersPlannings[userName]) {
                          usersPlannings[userName] = {};
                        }
                        if (!usersPlannings[userName][year]) {
                          usersPlannings[userName][year] = {};
                        }
                        if (!usersPlannings[userName][year][month]) {
                          usersPlannings[userName][year][month] = {};
                        }
                        if (!usersPlannings[userName][year][month][d]) {
                          usersPlannings[userName][year][month][d] = {};
                        }
                        usersPlannings[userName][year][month][d] = {
                          Shift:
                            exportPlanning[Object.keys(exportPlanning)[m]][d][
                              "Planning"
                            ],
                          Location:
                            exportPlanning[Object.keys(exportPlanning)[m]][d][
                              "Location"
                            ],
                          Position:
                            exportPlanning[Object.keys(exportPlanning)[m]][d][
                              "Location"
                            ] === "On Site"
                              ? exportPlanning[Object.keys(exportPlanning)[m]][
                                  d
                                ]["Position"]
                              : "W@H",
                          transport: true,
                        }; //exportPlanning[Object.keys(exportPlanning)[m]][d];
                        setupMyPlanning(false);
                      } else {
                        delete exportPlanning[Object.keys(exportPlanning)[m]][
                          d
                        ];
                      }
                    }
                  }
                }
                console.log(mySelectionObject);
                console.log(exportPlanning);
                console.log(platformPositions);
              } else {
                console.log("need to complet work **********");
              }
            } catch (er) {
              console.log("erooooooor **********" + er);
            }
          }}
        >
          Validate
        </button>
      </div>
    </div>
  );
}

function AllPlanningsContainer({
  year,
  month,
  usersObject,
  daysInMonth,
  usersPlannings,
  doNotWorkWeekend,
  rowIndex,
  setupMyPlanning,
  updateContainer,
}: PlanningRows) {
  return (
    <div
      style={{
        width: "90vw",
        height: "90vh",
        color: "Blue",
        background: "rgb(145, 147, 147)",
        fontWeight: "bold",

        display: "flex",
        flexDirection: "column",
        justifyContent: "start",

        margin: "1px",
        position: "relative",
        overflowY: "scroll",
        overflowX: "scroll",
      }}
    >
      <>
        <PlanningRows
          year={year}
          month={month}
          rowHeight=""
          usersObject={usersObject}
          daysInMonth={daysInMonth}
          rowIndex={0}
          usersPlannings={usersPlannings}
          doNotWorkWeekend={doNotWorkWeekend}
          setupMyPlanning={(ii, user) => {
            setupMyPlanning(ii, user);
          }}
          updateContainer={(vv) => {
            updateContainer(vv);
          }}
        ></PlanningRows>
      </>
    </div>
  );
}


function DownloadComponent({
  month,
  year,
  updateContainer,
}: {
  month: number;
  year: number;
  updateContainer: (vv: any) => void;
}) {
  
  const [myMonths, setMyMonths] = useState<number[]>([30,30,1,1]);
  const [startEndDays, setStartEndDays] = useState<string[]>(["0", "0"]);


  const date1 = new Date(year, myMonths[2], Number(startEndDays[0]));
  const date2 = new Date(year, myMonths[3], Number(startEndDays[1]));

  const v1 = year.toString()+"-"+myMonths[2].toString()+"-"+startEndDays[0];
  const v2 = year.toString()+"-"+myMonths[3].toString()+"-"+startEndDays[1];

  const msPerDay = 1000 * 60 * 60 * 24;
  const diffInMs = date2.getTime() - date1.getTime();
  const diffInDays = Math.floor(diffInMs / msPerDay);

  console.log("The Daaaay :: 11111  ::  "+v1 +" :: " +v2 +"  ::: " +date2);
  console.log("The Daaaay :: ********************* :: " + diffInDays);
  const vv = (
    <div
      style={{
        position: "fixed",
        height: "90%",
        width: "90%",
        background: "white",
      }}
    >
      <button
        style={{
          height: "20px",
          width: "20px",
          background: "purple",
          marginRight: "30px",
          color: "white",
        }}
        onClick={() => {
          updateContainer(<></>);
        }}
      >
        X
      </button>{" "}
      Download Planning : {diffInDays} days
      <div>-----------------------------------------------</div>
      <div
        style={{
          height: "80px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        <span style={{ marginLeft: "20px", marginRight: "20px" }}>From : </span>
        <select
          onChange={(vv) => {
            let vvv = myMonths;
            const daysInMonth = new Date(
              year,
              Number(vv.target.value),
              0
            ).getDate();
            vvv[0] = new Date(year, Number(vv.target.value), 0).getDate();
            vvv[2] = Number(vv.target.value);
            setMyMonths([vvv[0], myMonths[1], vvv[2], myMonths[3]]);
            //console.log("bbbbbbb 0 :: " +daysInMonth +" ::  " +vv.target.value);
          }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {new Date(year, i + 1, 0).toLocaleString("default", {
                month: "long",
              })}
            </option>
          ))}
        </select>

        <select
          style={{ marginLeft: "20px", marginRight: "20px" }}
          onChange={(v) => {
            const vv = startEndDays;
            vv[0] = v.target.value;
            setStartEndDays([vv[0],startEndDays[1]]);
          }}
        >
          {Array.from({ length: myMonths[0] || 0 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>

        <span style={{ marginLeft: "20px", marginRight: "20px" }}> To : </span>
        <select
          onChange={(vv) => {
            let vvv = myMonths;
            const daysInMonth = new Date(
              year,
              Number(vv.target.value),
              0
            ).getDate();
            vvv[1] = new Date(year, Number(vv.target.value), 0).getDate();
            vvv[3] = Number(vv.target.value);
            setMyMonths([myMonths[0], vvv[1],myMonths[2], vvv[3]]);
            //console.log("hhhh 1 :: " +daysInMonth);
          }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {new Date(year, i + 1, 0).toLocaleString("default", {
                month: "long",
              })}
            </option>
          ))}
        </select>

        <select
          style={{ marginLeft: "20px", marginRight: "20px" }}
          onChange={(v) => {
            const vv = startEndDays;
            vv[1] = v.target.value;
            setStartEndDays([vv[0], vv[1]]);
          }}
        >
          {Array.from({ length: myMonths[1] || 0 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
      </div>
      <div
        style={{
          height: "40px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <button
          className="border hover:bg-amber-200"
          onClick={() => {
            downloadExelfile();
          }}
        >
          Download
        </button>
      </div>
    </div>
  );
  //updateContainer(vv);
  return vv;
}

function MonthChangingBar({
  month,
  year,
  setMonth,
  filterNames,
  updateContainer,
}: usersObjectAndMonth) {
  const [searchQuery, setSearchQuery] = useState("");
  //const router = useRouter();

  const handleSearch = (e: string) => {
    filterNames(e);
  };

  return (
    <div
      style={{
        width: "90vw",
        height: "5vh",
        color: "white",
        background: "rgb(60, 74, 116)",
        fontWeight: "bold",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
      }}
    >
      <button
        className="ml-10 p-1 hover:bg-green-300 rounded-full"
        onClick={() => {
          updateContainer(
            <DownloadComponent
              month={month}
              year={year}
              updateContainer={updateContainer}
            ></DownloadComponent>
          );
        }}
      >
        <img src={logo.src} alt="Logo" style={{ width: '4vh', height: '4vh' }} />
      </button>

      <div
        style={{
          width: "60vw",
          height: "5vh",
          color: "white",
          background: "rgb(60, 74, 116)",
          fontWeight: "bold",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          padding: "10px",
        }}
      >
        <div>
          <button
            className="mr-10 p-1 hover:bg-amber-950"
            onClick={() => {
              setMonth(-1);
            }}
          >
            {"<<"}
          </button>
        </div>
        {month} / {year}
        <div>
          <button
            className="ml-10 p-1 hover:bg-amber-950"
            onClick={() => {
              setMonth(1);
            }}
          >
            {">>"}
          </button>
        </div>
      </div>

      <div
        style={{
          height: "4.6vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            handleSearch(e.target.value);
          }}
          placeholder="Search..."
          //className="w-40 min-h-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          className="border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          style={{
            height: "90%",
            width: "98%",
            fontSize: "12px",
          }}
        />
      </div>
    </div>
  );
}

const year = 2025;

const theMonth = 4;
const city = "Fes";

function CoreContainer() {
  const planningObject = {};
  const [localUsersList, setlocalUsersList] = useState(usersList as any);
  const [switcher, setSwitcher] = useState(false);

  const [theYear, settheYear] = useState(year);
  const [month, setMount] = useState(theMonth);
  const [theUser, settheUser] = useState("");
  const [clickedDay, setclickedDay] = useState(0);
  const [container, setcontainer] = useState(<></>);

  const daysInMonth = new Date(theYear, month, 0).getDate();

  function showPlanningBooker(ii: number, user: string, changer: boolean) {
    settheUser(user);
    setclickedDay(ii);
    setSwitcher(changer);
  }

  function updateSetContainer(newContent: any) {
    setcontainer(newContent);
  }
  function searchFunction(vv: string) {
    if (vv !== "") {
      const filtered = Object.fromEntries(
        Object.entries(usersList).filter(([key]) =>
          key.toLowerCase().includes(vv.toLowerCase())
        )
      );
      setlocalUsersList(filtered);
    } else {
      setlocalUsersList(usersList as any);
    }
  }

  function setMonth1(vv: number) {
    if (vv > 0) {
      if (month < 12) {
        setMount(month + vv);
      } else {
        settheYear(theYear + 1);
        setMount(1);
      }
    } else {
      if (month > 1) {
        setMount(month + vv);
      } else {
        settheYear(theYear - 1);
        setMount(12);
      }
    }
  }

  try {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
  } catch (er) {}

  return (
    <div
      style={{
        width: "100vw",
        height: "92vh",
        color: "rgb(1,1,1)",
        //background: "rgb(1, 1, 1)",
        fontWeight: "bold",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "10px",
      }}
    >
      <MonthChangingBar
        month={month}
        year={theYear}
        setMonth={(vv) => {
          setMonth1(vv);
        }}
        filterNames={(vv) => {
          searchFunction(vv);
        }}
        updateContainer={(vv) => {
          updateSetContainer(vv);
        }}
      ></MonthChangingBar>
      <AllPlanningsContainer
        year={theYear}
        month={month}
        rowHeight=""
        usersObject={localUsersList}
        daysInMonth={daysInMonth}
        usersPlannings={usersPlannings}
        doNotWorkWeekend={true}
        rowIndex={0}
        setupMyPlanning={(ii, user) => {
          showPlanningBooker(ii, user, true);
        }}
        updateContainer={(vv) => {
          updateSetContainer(vv);
        }}
      ></AllPlanningsContainer>
      {container}
    </div>
  );
}

function AppBar() {
  return (
    <div
      style={{
        width: "100vw",
        height: "8vh",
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

interface UserInfoViewInterface {
  userName: string;
  updateContainer: (vv: any) => void;
}

interface usersObjectAndMonth {
  month: number;
  year: number;
  setMonth: (vv: number) => void;
  filterNames: (vv: string) => void;
  updateContainer: (vv: any) => void;
}

interface PlanningBookViewInterface {
  month: number;
  userName: any;
  DayNumber: number;
  switcher: boolean;
  setupMyPlanning: (param: boolean) => void;
}

interface buttonInterface {
  buttonType: string;
  buttonText: string;
  rowHeight: string;
  dayNumber: number;
  planningObj: any;
  theMonth: number;
  userNAME: string;
  setupMyPlanning: (param: number) => void;
  updateContainer: (vv: any) => void;
}

function downloadExelfile() {
  // Convert users object into a flat array
  const data = Object.entries(usersPlannings).map(
    ([userName, planningObject]: [string, any]) => {
      //const yy = planningObject as any;
      const days = planningObject[year][theMonth];
      const row: any = { Name: userName };

      Object.entries(days).forEach(([day, shiftData]: [string, any]) => {
        //const ss = shiftData as any;
        row[` ${day}`] = shiftData["Shift"];
      });

      return row;
    }
  );

  // Create a worksheet
  const worksheet = XLSX.utils.json_to_sheet(data);

  // Wider "User" column
  worksheet["!cols"] = [{ wch: 30 }];

  // Define border style
  const borderStyle = {
    top: { style: "thin", color: { rgb: "000000" } },
    bottom: { style: "thin", color: { rgb: "000000" } },
    left: { style: "thin", color: { rgb: "000000" } },
    right: { style: "thin", color: { rgb: "000000" } },
  };

  /// Style header cells
  const range = XLSX.utils.decode_range(worksheet["!ref"] || "");

  for (let C = range.s.c; C <= range.e.c; ++C) {
    const cell_address = XLSX.utils.encode_cell({ c: C, r: 0 }); // Row 0 = header
    const cell = worksheet[cell_address];

    if (cell) {
      cell.s = {
        fill: {
          patternType: "solid",
          fgColor: { rgb: "adaaa9" },
        },
        font: {
          bold: true,
          //color: { rgb: "ffffff" },
        },
        border: borderStyle,
        alignment: {
          horizontal: "center",
          vertical: "center",
        },
      };
    }
  }

  /////

  // Create a workbook and add the worksheet
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  const fileNme = "Planning-Cnexia-Tech-" + year + "-" + theMonth + ".xlsx";
  // Write the workbook and trigger download
  XLSX.writeFile(workbook, fileNme);
}

let users1 = {
  user1: {
    2025: {
      4: {
        1: { Shift: "12" },
        2: { Shift: "13" },
        3: { Shift: "12" },
        4: { Shift: "15" },
      },
    },
  },
  user2: {
    2025: {
      4: {
        1: { Shift: "12" },
        2: { Shift: "13" },
        3: { Shift: "12" },
        4: { Shift: "15" },
      },
    },
  },
  user3: {
    2025: {
      4: {
        1: { Shift: "12" },
        2: { Shift: "13" },
        3: { Shift: "12" },
        4: { Shift: "15" },
      },
    },
  },
};

let usersPlannings: any = {
  "Oumayma Labzour": {
    2025: {
      4: {
        1: {
          Shift: "1H - 20H",
          Location: "On Site",
          Position: "1",
          transport: false,
        },
        2: {
          Shift: "2H - 20H",
          Location: "On Site",
          Position: "4",
          transport: false,
        },
        3: {
          Shift: "3H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        4: {
          Shift: "4H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },

        7: {
          Shift: "7H - 20H",
          Location: "On Site",
          Position: "5",
          transport: false,
        },
        8: {
          Shift: "8H - 20H",
          Location: "On Site",
          Position: "5",
          transport: false,
        },
        9: {
          Shift: "9H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        10: {
          Shift: "10H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        11: {
          Shift: "11H - 20H",
          Location: "On Site",
          Position: "13",
          transport: false,
        },
      },

      5: {
        1: {
          Shift: "1H - 20H",
          Location: "On Site",
          Position: "1",
          transport: false,
        },
        2: {
          Shift: "2H - 20H",
          Location: "On Site",
          Position: "4",
          transport: false,
        },
        5: {
          Shift: "3H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        6: {
          Shift: "4H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },

        7: {
          Shift: "7H - 20H",
          Location: "On Site",
          Position: "5",
          transport: false,
        },
        8: {
          Shift: "8H - 20H",
          Location: "On Site",
          Position: "5",
          transport: false,
        },
        9: {
          Shift: "9H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        10: {
          Shift: "10H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        11: {
          Shift: "11H - 20H",
          Location: "On Site",
          Position: "13",
          transport: false,
        },
      },
    },
  },
  "Yassine el yazidi": {
    2025: {
      4: {
        1: {
          Shift: "11H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        2: {
          Shift: "12H - 20H",
          Location: "On Site",
          Position: "9",
          transport: false,
        },
        3: {
          Shift: "13H - 20H",
          Location: "On Site",
          Position: "9",
          transport: false,
        },
        4: {
          Shift: "14H - 20H",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        7: {
          Shift: "Congé",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        8: {
          Shift: "Congé",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        9: {
          Shift: "Congé",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        10: {
          Shift: "Sick",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
        11: {
          Shift: "Sick",
          Location: "W@H",
          Position: "0",
          transport: false,
        },
      },
    },
  },
};

let usersList = {
  "Oumayma Labzour": "Accessibility Designer",
  "Mohamed Darif": "Accessibility Designer",
  "Yassine el yazidi": "Accessibility Designer",
  "Doha Ouendiya": "CA",
  "Fatima Zahra Ouayach": "CA",
  "Abdessamad Bouichi": "DBC",
  "Mohammed Bounou": "DBC",
  "Oussama Moussadik": "DBC",
  "Abdelhadi Bouchelta": "Digital QA",
  "Mohamed soussi Nachit": "QA Tester",
  "Abdelhamid Baouafi": "Business support",
  "Hamza Abiyad": "Digital QA",
  "Hala El Moussati": "Digital QA",
  "Ilham El guezzar": "Digital QA",
  "Hamza Bounaim": "QA Tester",
  "Lamiae Kricen": "Digital QA",
  "Fatine Darif": "Digital QA",
  "El hassania zehar": "Digital QA",
  "Boutayna El Youbi": "Digital QA",
  "Marouane Amakrane": "Digital QA",
  "Khaoula Mounadil": "Digital QA",
  "Ayman boubekri": "Digital QA",
  "Fatimazahrae chakir": "Digital QA",
  "Ismail bellamqaddam": "Digital QA",
  "Kohen Oumaima": "Digital QA",
  "Baatti Wassim": "Business support",
  "Ouachy Amine": "Digital QA",
  "Adam sidqi": "Digital QA",
  "Benali Khaoula": "Digital QA",
  "Sara Merroune": "Digital QA",
  "Adnani Hiba": "Digital QA",
  "Ahrine Hatim": "Digital QA",
  "Berrada Ayoub": "Digital QA",
  "Elmaghriby maryem": "Digital QA",
  "Grissette Amina": "Digital QA",
  "Messouab Oumaima": "Digital QA",
  "Soukaina Ahaji": "SME",
  "Rim Ouhmidou": "SME",
  "Yassine Goumidi": "VOC",
  "Youssef Aouam": "VOC",
  "Guidakh Hamza": "Digital QA",
  "Hajar Saoudi": "QA Analyst",
  "Zineb Bouyzem": "VOC - VA",
  "Soumaia Aouam": "QA Analyst",
  "Zineb Bari": "VOC - VA",
  "Ilyass Bouchama": "QA Analyst",
  "Mohammed Elouarti": "VOC - VA",
  "Aya Marjane": "Digital QA",
  "Mohamed amine laadnani": "Digital QA",
  "Ibrahim SAGHIR": "QA Tester",
  "Marouane Taleb": "QA Tester",
  "Khawla lahmiani": "Business support",
  "Oussama El amrani": "VOC",
  "Reda Bouziane": "Digital QA",
  "Sara El hamdouni": "Digital QA",
  "Ikram Lakhal": "Digital QA",
  "Hajar sellak": "Business support",
  "Khalid abou Abderrahmane": "Business support",
  "Anfal Doukkar": "QA Tester",
  "Mohammed Ali Elamrani": "QA Tester",
  "Amine Ech Chtyouy": "VOC",
  "Moad Jabrouk": "QA Analyst",
  "Youssef El Arabi": "QA Analyst",
  "Aicha Elouazzani Chahdi": "QA Tester",
};

let usersGadgetList: any = {
  "Mohammed amine reda tadlaoui": {},
  "Yassine el yazidi": {
    Laptop: [{ Brand: "Dell aspire intel" }],
    Smartphones: [{ Brand: "Samsung a23" }, { Brand: "Iohone 12" }],
    Monitors: [
      { Brand: "Dell 19p" },
      { Brand: "Dell 19p" },
      { Brand: "Dell 19p" },
    ],
    Adapters: [{ Brand: "ATT" }],
  },
  user3: {},
  user4: {},
  user5: {},
  user6: {},
  user7: {},
  user8: {},
  user9: {},
  user12: {},
  user13: {},
  user14: {},
  user15: {},
  user16: {},
  user17: {},
  user18: {},
  user19: {},
  user20: {},
  user31: {},
  user41: {},
  user51: {},
  user61: {},
  user71: {},
  user81: {},
  user91: {},
};

const myTeams = {
  Fes: [
    {
      name: "Oumayma Labzour",
      role: "Accessibility Designer",
      gadget: {
        Laptop: [{ Dell: "aspire intel" }],
        Smartphones: [
          { Android: "Samsung a23" },
          { IOS: "Iphone 13 Pro Max" },
          { IOS: "Iphone 16 Pro Max" },
        ],
        Monitors: [
          { HP: "HP 19p" },
          { Dell: "Dell 19p" },
          { Dell: "Dell 19p" },
        ],
        Adapters: [{ HP: "ATT" }],
      },
    },
    {
      name: "Mohamed Darif",
      role: "Accessibility Designer",
    },
    {
      name: "Yassine el yazidi",
      role: "Accessibility Designer",
    },
    {
      name: "Doha Ouendiya",
      role: "CA",
    },
    {
      name: "Fatima Zahra Ouayach",
      role: "CA",
    },
    {
      name: "Abdessamad Bouichi",
      role: "DBC",
    },
    {
      name: "Mohammed Bounou",
      role: "DBC",
    },
    {
      name: "Oussama Moussadik",
      role: "DBC",
    },
    {
      name: "Abdelhadi Bouchelta",
      role: "Digital QA",
    },
    {
      name: "Mohamed soussi Nachit",
      role: "QA Tester",
    },
    {
      name: "Abdelhamid Baouafi",
      role: "Business support",
    },
    {
      name: "Hamza Abiyad",
      role: "Digital QA",
    },
    {
      name: "Hala El Moussati",
      role: "Digital QA",
    },
    {
      name: "Ilham El guezzar",
      role: "Digital QA",
    },
    {
      name: "Hamza Bounaim",
      role: "QA Tester",
    },
    {
      name: "Lamiae Kricen",
      role: "Digital QA",
    },
    {
      name: "Fatine Darif",
      role: "Digital QA",
    },
    {
      name: "El hassania zehar",
      role: "Digital QA",
    },
    {
      name: "Boutayna El Youbi",
      role: "Digital QA",
    },
    {
      name: "Marouane Amakrane",
      role: "Digital QA",
    },
    {
      name: "Khaoula Mounadil",
      role: "Digital QA",
    },
    {
      name: "Ayman boubekri",
      role: "Digital QA",
    },
    {
      name: "Fatimazahrae chakir",
      role: "Digital QA",
    },
    {
      name: "Ismail bellamqaddam",
      role: "Digital QA",
    },
    {
      name: "Kohen Oumaima",
      role: "Digital QA",
    },
    {
      name: "Baatti Wassim",
      role: "Business support",
    },
    {
      name: "Ouachy Amine",
      role: "Digital QA",
    },
    {
      name: "Adam sidqi",
      role: "Digital QA",
    },
    {
      name: "Benali Khaoula",
      role: "Digital QA",
    },
    {
      name: "Sara Merroune",
      role: "Digital QA",
    },
    {
      name: "Adnani Hiba",
      role: "Digital QA",
    },
    {
      name: "Ahrine Hatim",
      role: "Digital QA",
    },
    {
      name: "Berrada Ayoub",
      role: "Digital QA",
    },
    {
      name: "Elmaghriby maryem",
      role: "Digital QA",
    },
    {
      name: "Grissette Amina",
      role: "Digital QA",
    },
    {
      name: "Messouab Oumaima",
      role: "Digital QA",
    },
    {
      name: "Soukaina Ahaji",
      role: "SME",
    },
    {
      name: "Rim Ouhmidou",
      role: "SME",
    },
    {
      name: "Yassine Goumidi",
      role: "VOC",
    },
    {
      name: "Youssef Aouam",
      role: "VOC",
    },
    {
      name: "Guidakh Hamza",
      role: "Digital QA",
    },
    {
      name: "Hajar Saoudi",
      role: "QA Analyst",
    },
    {
      name: "Zineb Bouyzem",
      role: "VOC - VA",
    },
    {
      name: "Soumaia Aouam",
      role: "QA Analyst",
    },
    {
      name: "Zineb Bari",
      role: "VOC - VA",
    },
    {
      name: "Ilyass Bouchama",
      role: "QA Analyst",
    },
    {
      name: "Mohammed Elouarti",
      role: "VOC - VA",
    },
    {
      name: "Aya Marjane",
      role: "Digital QA",
    },
    {
      name: "Mohamed amine laadnani",
      role: "Digital QA",
    },
    {
      name: "Ibrahim SAGHIR",
      role: "QA Tester",
    },
    {
      name: "Marouane Taleb",
      role: "QA Tester",
    },
    {
      name: "Khawla lahmiani",
      role: "Business support",
    },
    {
      name: "Oussama El amrani",
      role: "VOC",
    },
    {
      name: "Reda Bouziane",
      role: "Digital QA",
    },
    {
      name: "Sara El hamdouni",
      role: "Digital QA",
    },
    {
      name: "Ikram Lakhal",
      role: "Digital QA",
    },
    {
      name: "Hajar sellak",
      role: "Business support",
    },
    {
      name: "Khalid abou Abderrahmane",
      role: "Business support",
    },
    {
      name: "Anfal Doukkar",
      role: "QA Tester",
    },
    {
      name: "Mohammed Ali Elamrani",
      role: "QA Tester",
    },
    {
      name: "Amine Ech Chtyouy",
      role: "VOC",
    },
    {
      name: "Moad Jabrouk",
      role: "QA Analyst",
    },
    {
      name: "Youssef El Arabi",
      role: "QA Analyst",
    },
    {
      name: "Aicha Elouazzani Chahdi",
      role: "QA Tester",
    },
  ],
};

const platformPositions: any = {
  //Position/month/day.user.shift
  1: {
    4: {
      1: { User: "Yassine", Shift: "12H - 21H" },
      2: { User: "Yassine", Shift: "11H - 20H" },
      15: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  2: {
    4: {
      1: { User: "Yassine", Shift: "12H - 21H" },
      2: { User: "Yassine", Shift: "11H - 20H" },
      15: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  3: {
    4: {
      1: { User: "Yassine", Shift: "12H - 21H" },
      8: { User: "Yassine", Shift: "11H - 20H" },
      12: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  4: {
    4: {
      5: { User: "Yassine", Shift: "12H - 21H" },
      4: { User: "Yassine", Shift: "11H - 20H" },
      6: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  5: {
    4: {
      4: { User: "Yassine", Shift: "12H - 21H" },
      2: { User: "Yassine", Shift: "11H - 20H" },
      8: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  6: {
    4: {
      7: { User: "Yassine", Shift: "12H - 21H" },
      9: { User: "Yassine", Shift: "11H - 20H" },
      19: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  7: {
    4: {
      1: { User: "Yassine", Shift: "12H - 21H" },
      2: { User: "Yassine", Shift: "11H - 20H" },
      3: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  8: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  9: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  10: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  11: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  12: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  13: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  14: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  15: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  16: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  17: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  18: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  19: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
  20: {
    4: {
      3: { User: "Yassine", Shift: "12H - 21H" },
      13: { User: "Yassine", Shift: "11H - 20H" },
      7: { User: "Yassine", Shift: "13H - 22H" },
    },
  },
};

export default function MainContainer() {
  return (
    <>
      <AppBar></AppBar>
      <CoreContainer></CoreContainer>
    </>
  );
}

/**
 * MainContainer
 *   {
 *     AppBar
 *     CoreContainer || props : planningObject, month
 *       {
 *         MonthChangingBar {BackButton MonthName NextButton}
 *         AllPlanningsContainer
 *           {
 *             PlanningRows
 *               {
 *                 RowOfButtons {Buttons}
 *               }
 *           }
 *         PlanningBookView
 *         UserInfoView
 *
 *       }
 *   }
 */
