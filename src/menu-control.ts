import { GameData } from "./main";

let selectedMenuId:number = 0
const menuButtons:HTMLCollectionOf<HTMLButtonElement> = document.getElementsByClassName("menu-button") as HTMLCollectionOf<HTMLButtonElement>;
const menudiv:HTMLDivElement = document.getElementById("right-menu-div") as HTMLDivElement;
const pages:Array<string> = ["log", "students", "calendar", "summary", "options"];

let pageCache:Map<string, string> = new Map<string, string>();

async function SwitchTab(tabid:number)
{
    selectedMenuId=tabid;
    await UpdateNavbar();
}

(window as any).SwitchTab = SwitchTab;

async function UpdateNavbar()
{
    for (let i:number = 0; i<menuButtons.length;i++)
    {
        menuButtons[i].classList = "menu-button";
    }
    document.getElementById(`menu-option-${selectedMenuId}`)!.classList.add("active");
    
    if (!pageCache.has(pages[selectedMenuId-1]))
    {
        const text:string = await getPage(`./pages/${pages[selectedMenuId-1]}.html`);
        await pageCache.set(pages[selectedMenuId-1], text);
    }
    
    setInnerHTML(menudiv, pageCache.get(pages[selectedMenuId-1])!);
    GameData.getInstance().Update();
}

function setInnerHTML(elm:HTMLElement, html:string) {
    elm.innerHTML = html;
    
    Array.from(elm.querySelectorAll("script"))
        .forEach((oldScriptEl:HTMLScriptElement) => {
            const newScriptEl = document.createElement("script");
        
        Array.from(oldScriptEl.attributes).forEach( attr => {
            newScriptEl.setAttribute(attr.name, attr.value) 
        });
        
        const scriptText = document.createTextNode(oldScriptEl.innerHTML);
        newScriptEl.appendChild(scriptText);
        
        oldScriptEl.parentNode!.replaceChild(newScriptEl, oldScriptEl);
    });
}

const getPage = async (url:string): Promise<string> =>
{
    const response = await fetch(url);
    
    return response.text();
};
