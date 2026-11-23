import { GameData } from "./main";

console.log("Beep Boop");

let viewYear = 1;

const GD:GameData = (window.parent as Window & { gameData:GameData }).gameData;
const yearButtons:HTMLCollectionOf<HTMLButtonElement> = document.getElementsByClassName("cal-year-button") as HTMLCollectionOf<HTMLButtonElement>;
const DayButtons:HTMLCollectionOf<HTMLButtonElement> = document.getElementsByClassName("cal-day-button") as HTMLCollectionOf<HTMLButtonElement>;

function ViewYear(y:number)
{
    viewYear = y;
    UpdateViewCalendar();
}

function UpdateViewCalendar()
{
    for (let but of yearButtons)
    {
        but.classList.remove("active");
    }

    document.getElementById(`cal-year-button-y${viewYear}`)?.classList.add("active");
    GenerateCalendar();
}

function GenerateCalendar()
{
    console.log("Generating calendar");
    const calcont:HTMLElement = document.getElementById("calendar-container")!;
    calcont.innerHTML = '';
    const months = ["Jan","Jan","Feb","Feb",
                    "Mar","Mar","Apr","Apr",
                    "May","May","Jun","Jun",
                    "Jul","Jul","Aug","Aug",
                    "Sep","Sep","Oct","Oct",
                    "Nov","Nov","Dec","Dec"];
    for (let i:number = 0; i < 24; i++)
    {
        const absDay = (24 * (viewYear-1)) + i;
        let el:string = i % 2 == 0 ? "Early" : "Late";
        const div = document.createElement("div");
        div.id = `cal-${el}-${months[i]}`;
        div.classList.add("cal-day-div");
        const btn = document.createElement("button");
        btn.classList.add("cal-day-button");
        btn.onclick = function(){CheckDay(absDay);};
        btn.textContent = `${el} ${months[i]}`;
        console.log(`absDay = ${absDay} | date = ${GD.getDate()}`);
        if (absDay < GD.getDate())
        {
            div.classList.add("past");
        }
        else if (absDay == GD.getDate()) div.classList.add("today");
        div.appendChild(btn);
        calcont!.appendChild(div);
    }
}

function CheckDay(day:number)
{
    console.log(day);
}

(window as any).CalendarViewYear = ViewYear;
GenerateCalendar();

Array.from(document.getElementsByClassName("cal-year-button")).forEach((el:Element) =>
    {
        const i: number = Number(el.id.at(el.id.length - 1));
        el.addEventListener("click", function(){ViewYear(i);});
        console.info(`button with id number [${i}] found and created`);
    }
);

GD.SetUpdateFunction(UpdateViewCalendar);