// ServerData.tsx
interface ServerData {
    counter: number;
    message: string;
  }
  
  let serverData: ServerData = {
    counter: 0,
    message: "Initial message"
  };

  let usersPlannings = {
    "Mohammed amine reda tadlaoui": {
      2025: {
        4: {
          1: { Shift: "13H - 21H", Location: "On Site", Position:"1" },
          2: { Shift: "11H - 20H", Location: "On Site", Position:"4" },
          3: { Shift: "11H - 20H", Location: "W@H", Position:"0" },
          4: { Shift: "11H - 20H", Location: "W@H", Position:"0" },
  
          7: { Shift: "11H - 20H", Location: "On Site", Position:"5" },
          8: { Shift: "11H - 20H", Location: "On Site", Position:"5" },
          9: { Shift: "11H - 20H", Location: "W@H", Position:"0" },
          10: { Shift: "11H - 20H", Location: "W@H", Position:"0" },
          11: { Shift: "11H - 20H", Location: "On Site", Position:"13" },
        },
      },
    },
    user3: {
      2025: {
        4: {
          1: { Shift: "11H - 20H", Location: "W@H", Position:"0" },
          2: { Shift: "11H - 20H", Location: "On Site", Position:"9" },
          3: { Shift: "11H - 20H", Location: "On Site", Position:"9" },
          4: { Shift: "11H - 20H", Location: "W@H", Position:"0" },
        },
      },
    },
  };
  
  export const getServerUsersPlannings = (): any => usersPlannings;
  
  export const updateServerUsersPlannings = (updates: any): any => {
    usersPlannings = updates;
    console.log("jaaaaaaa");
    return serverData;
  };