import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{extend:{colors:{sand:"#F8F1E7",sand2:"#EADBC4",forest:"#5A3E2B",ocean:"#B5753A",ink:"#2A1F18"},
 fontFamily:{serif:["var(--f-serif)","serif"],sans:["var(--f-sans)","sans-serif"]}}},plugins:[]} satisfies Config;